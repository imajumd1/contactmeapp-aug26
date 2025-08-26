import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../config/emailjs.config.js';

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

export const sendWorkingEmails = async (formData) => {
  try {
    console.log('Sending real emails via EmailJS...');
    console.log('Form data:', formData);
    
    // Send email to admin
    const adminEmailResult = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      {
        to_email: EMAILJS_CONFIG.ADMIN_EMAIL,
        from_email: EMAILJS_CONFIG.FROM_EMAIL,
        subject: 'New Contact Form Submission',
        user_email: formData.email,
        user_phone: formData.phone || 'Not provided',
        user_message: formData.message,
        email_type: 'admin'
      }
    );
    
    console.log('Admin email sent successfully:', adminEmailResult);
    
    // Send confirmation email to user
    const userEmailResult = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      {
        to_email: formData.email,
        from_email: EMAILJS_CONFIG.FROM_EMAIL,
        subject: 'Thank you for contacting us',
        user_email: formData.email,
        user_message: formData.message,
        email_type: 'user'
      }
    );
    
    console.log('User confirmation email sent successfully:', userEmailResult);
    
    return {
      success: true,
      adminEmailSent: true,
      userEmailSent: true,
      adminMessageId: adminEmailResult.text,
      userMessageId: userEmailResult.text
    };
    
  } catch (error) {
    console.error('Error sending emails via EmailJS:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Alternative: Simple email service using mailto links (fallback)
export const sendEmailViaMailto = (formData) => {
  try {
    // Create mailto link for admin
    const adminSubject = encodeURIComponent('New Contact Form Submission');
    const adminBody = encodeURIComponent(`
New Contact Form Submission

From: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Message: ${formData.message}

Submitted at: ${new Date().toLocaleString()}
    `);
    
    const adminMailto = `mailto:${EMAILJS_CONFIG.ADMIN_EMAIL}?subject=${adminSubject}&body=${adminBody}`;
    
    // Create mailto link for user
    const userSubject = encodeURIComponent('Thank you for contacting us');
    const userBody = encodeURIComponent(`
Hello,

Thank you for your message. Someone from Contact Team will reach out to you within 24 hrs.

Your message: "${formData.message}"

Thank you,
Tech Team of Inara

---

Dear User,

We have received your message. You will be contacted within 24 hrs.

Have a good day,
IT Team
    `);
    
    const userMailto = `mailto:${formData.email}?subject=${userSubject}&body=${userBody}`;
    
    // Open mailto links (this will open user's default email client)
    window.open(adminMailto, '_blank');
    window.open(userMailto, '_blank');
    
    return {
      success: true,
      adminEmailSent: true,
      userEmailSent: true,
      method: 'mailto'
    };
    
  } catch (error) {
    console.error('Error creating mailto links:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Test function to verify EmailJS configuration
export const testEmailJSConfig = () => {
  console.log('=== EmailJS Configuration Test ===');
  console.log('Service ID:', EMAILJS_CONFIG.SERVICE_ID);
  console.log('Template ID:', EMAILJS_CONFIG.TEMPLATE_ID);
  console.log('Public Key:', EMAILJS_CONFIG.PUBLIC_KEY ? 'Set' : 'Not set');
  console.log('From Email:', EMAILJS_CONFIG.FROM_EMAIL);
  console.log('Admin Email:', EMAILJS_CONFIG.ADMIN_EMAIL);
  
  if (EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID') {
    console.log('⚠️  WARNING: Please configure EmailJS with your actual service IDs');
    console.log('📧 Setup instructions:');
    console.log('1. Go to https://www.emailjs.com/');
    console.log('2. Create account and add email service');
    console.log('3. Create email template');
    console.log('4. Update src/config/emailjs.config.js with your IDs');
  } else {
    console.log('✅ EmailJS configuration looks good!');
  }
  console.log('=====================================');
};
