const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { sendEmails } = require('./emailService');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG and PNG files are allowed!'), false);
    }
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Contact form backend is running',
    timestamp: new Date().toISOString()
  });
});

// Contact form submission endpoint with file upload support
app.post('/api/contact', upload.any(), async (req, res) => {
  try {
    const { email, phone, message } = req.body;
    const files = req.files || [];
    
    // Validate required fields
    if (!email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Email and message are required fields'
      });
    }
    console.log('📧 Processing contact form submission:', {
      email,
      phone: phone || 'Not provided',
      messageLength: message.length,
      filesCount: files.length
    });
    
    // Prepare form data for email service
    const formData = {
      email,
      phone: phone || '',
      message,
      submittedAt: new Date().toISOString(),
      attachments: files.map(file => ({
        filename: file.originalname,
        path: file.path,
        contentType: file.mimetype
      }))
    };
    
    // Send emails
    const emailResult = await sendEmails(formData);
    
    if (emailResult.success) {
      console.log('✅ Emails sent successfully');
      
      // Clean up uploaded files after sending emails
      files.forEach(file => {
        fs.unlink(file.path, (err) => {
          if (err) console.error('Error deleting file:', err);
        });
      });
      
      res.json({
        success: true,
        message: 'Thank you for your message! We will get back to you soon.',
        emailsSent: {
          admin: emailResult.adminEmailSent,
          user: emailResult.userEmailSent
        },
        filesUploaded: files.length
      });
    } else {
      console.error('❌ Email sending failed:', emailResult.error);
      
      // Clean up uploaded files on error
      files.forEach(file => {
        fs.unlink(file.path, (err) => {
          if (err) console.error('Error deleting file:', err);
        });
      });
      
      res.status(500).json({
        success: false,
        error: 'Failed to send emails. Please try again later.',
        details: emailResult.error
      });
    }
    
  } catch (error) {
    console.error('❌ Server error:', error);
    
    // Clean up uploaded files on error
    if (req.files) {
      req.files.forEach(file => {
        fs.unlink(file.path, (err) => {
          if (err) console.error('Error deleting file:', err);
        });
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Internal server error. Please try again later.'
    });
  }
});

// Test email endpoint (for development)
app.post('/api/test-email', async (req, res) => {
  try {
    const testData = {
      email: 'test@example.com',
      phone: '+1234567890',
      message: 'This is a test message from the contact form API',
      name: 'Test User'
    };
    
    console.log('🧪 Testing email functionality...');
    const result = await sendEmails(testData);
    
    res.json({
      success: result.success,
      message: result.success ? 'Test emails sent successfully!' : 'Test failed',
      result
    });
    
  } catch (error) {
    console.error('❌ Test email error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Contact form backend server running on http://localhost:${PORT}`);
  console.log(`📧 Email service configured with: ${process.env.EMAIL_USER}`);
  console.log(`🔗 API endpoints:`);
  console.log(`   GET  /health - Health check`);
  console.log(`   POST /api/contact - Submit contact form`);
  console.log(`   POST /api/test-email - Test email functionality`);
});

module.exports = app;
