// Email Service for Contact Form
// This service handles sending emails to admin and user

const EMAIL_CONFIG = {
  FROM: 'imajumd1@gmail.com',
  ADMIN_TO: 'imajumd1@gmail.com',
  SUBJECTS: {
    ADMIN: 'New Contact Form Submission',
    USER: 'Thank you for contacting us'
  }
};

const USER_EMAIL_TEMPLATE = (userEmail, message) => `
Hello,

Thank you for your message. Someone from Contact Team will reach out to you within 24 hrs.

Your message: "${message}"

Thank you,
Tech Team of Inara

---

Dear User,

We have received your message. You will be contacted within 24 hrs.

Have a good day,
IT Team
`;

const ADMIN_EMAIL_TEMPLATE = (formData) => `
New Contact Form Submission

From: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Message: ${formData.message}

Submitted at: ${new Date().toLocaleString()}
`;

export const sendEmails = async (formData) => {
  try {
    console.log('Sending emails via backend API...');
    
    // Create FormData for backend API
    const submitData = new FormData();
    submitData.append('email', formData.email);
    submitData.append('phone', formData.phone || '');
    submitData.append('message', formData.message);
    
    // Add files if any
    if (formData.files && formData.files.length > 0) {
      formData.files.forEach((file, index) => {
        submitData.append(`file${index}`, file);
      });
    }
    
    // Call backend API
    const response = await fetch('http://localhost:3001/api/contact', {
      method: 'POST',
      body: submitData
    });
    
    const result = await response.json();
    
    if (result.success) {
      console.log('✅ Backend API response:', result);
      return {
        success: true,
        adminEmailSent: result.emailsSent.admin,
        userEmailSent: result.emailsSent.user,
        message: result.message
      };
    } else {
      console.error('❌ Backend API error:', result.error);
      return {
        success: false,
        error: result.error
      };
    }
    
  } catch (error) {
    console.error('❌ Network error calling backend:', error);
    return {
      success: false,
      error: `Network error: ${error.message}`
    };
  }
};

// For development/testing purposes
export const logEmailDetails = (formData) => {
  console.log('=== Email Details ===');
  console.log('Admin Email to:', EMAIL_CONFIG.ADMIN_TO);
  console.log('User Email to:', formData.email);
  console.log('From:', EMAIL_CONFIG.FROM);
  console.log('Form Data:', formData);
  console.log('===================');
};

