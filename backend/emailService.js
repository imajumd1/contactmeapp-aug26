// Backend Email Service Example
// This file shows how to implement actual email sending functionality
// You can use services like SendGrid, AWS SES, Nodemailer, etc.

const nodemailer = require('nodemailer');
require('dotenv').config();

// Email configuration
const EMAIL_CONFIG = {
  FROM: process.env.FROM_EMAIL || 'imajumd1@gmail.com',
  ADMIN_TO: process.env.ADMIN_EMAIL || 'imajumd1@gmail.com',
  SUBJECTS: {
    ADMIN: 'New Contact Form Submission',
    USER: 'Thank you for contacting us'
  }
};

// Create transporter (example with Gmail)
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

// Email templates
const getUserEmailTemplate = (userEmail, message) => `
Dear User,

We have received your message. You will be contacted within 24 hrs.

Have a good day,
IT Team
`;

const getAdminEmailTemplate = (formData) => `
New Contact Form Submission

From: ${formData.email}
Phone: ${formData.phone || 'Not provided'}
Message: ${formData.message}

Submitted at: ${new Date().toLocaleString()}
`;

// Send emails function
const sendEmails = async (formData) => {
  try {
    const transporter = createTransporter();
    
    // Send email to admin
    const adminEmail = {
      from: EMAIL_CONFIG.FROM,
      to: EMAIL_CONFIG.ADMIN_TO,
      subject: EMAIL_CONFIG.SUBJECTS.ADMIN,
      text: getAdminEmailTemplate(formData),
      html: getAdminEmailTemplate(formData).replace(/\n/g, '<br>'),
      attachments: formData.attachments || []
    };
    
    // Send email to user (without attachments for privacy)
    const userEmail = {
      from: EMAIL_CONFIG.FROM,
      to: formData.email,
      subject: EMAIL_CONFIG.SUBJECTS.USER,
      text: getUserEmailTemplate(formData.email, formData.message),
      html: getUserEmailTemplate(formData.email, formData.message).replace(/\n/g, '<br>')
    };
    
    // Send both emails
    const adminResult = await transporter.sendMail(adminEmail);
    const userResult = await transporter.sendMail(userEmail);
    
    console.log('Admin email sent:', adminResult.messageId);
    console.log('User email sent:', userResult.messageId);
    
    return {
      success: true,
      adminEmailSent: true,
      userEmailSent: true,
      adminMessageId: adminResult.messageId,
      userMessageId: userResult.messageId
    };
    
  } catch (error) {
    console.error('Error sending emails:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Alternative: SendGrid implementation
const sendWithSendGrid = async (formData) => {
  try {
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    
    const adminEmail = {
      to: EMAIL_CONFIG.ADMIN_TO,
      from: EMAIL_CONFIG.FROM,
      subject: EMAIL_CONFIG.SUBJECTS.ADMIN,
      text: getAdminEmailTemplate(formData),
      html: getAdminEmailTemplate(formData).replace(/\n/g, '<br>')
    };
    
    const userEmail = {
      to: formData.email,
      from: EMAIL_CONFIG.FROM,
      subject: EMAIL_CONFIG.SUBJECTS.USER,
      text: getUserEmailTemplate(formData.email, formData.message),
      html: getUserEmailTemplate(formData.email, formData.message).replace(/\n/g, '<br>')
    };
    
    await sgMail.send([adminEmail, userEmail]);
    
    return {
      success: true,
      adminEmailSent: true,
      userEmailSent: true
    };
    
  } catch (error) {
    console.error('Error sending emails with SendGrid:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Alternative: AWS SES implementation
const sendWithAWSSES = async (formData) => {
  try {
    const AWS = require('aws-sdk');
    const ses = new AWS.SES({
      region: process.env.AWS_REGION || 'us-east-1',
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    });
    
    const adminEmail = {
      Source: EMAIL_CONFIG.FROM,
      Destination: { ToAddresses: [EMAIL_CONFIG.ADMIN_TO] },
      Message: {
        Subject: { Data: EMAIL_CONFIG.SUBJECTS.ADMIN },
        Body: {
          Text: { Data: getAdminEmailTemplate(formData) },
          Html: { Data: getAdminEmailTemplate(formData).replace(/\n/g, '<br>') }
        }
      }
    };
    
    const userEmail = {
      Source: EMAIL_CONFIG.FROM,
      Destination: { ToAddresses: [formData.email] },
      Message: {
        Subject: { Data: EMAIL_CONFIG.SUBJECTS.USER },
        Body: {
          Text: { Data: getUserEmailTemplate(formData.email, formData.message) },
          Html: { Data: getUserEmailTemplate(formData.email, formData.message).replace(/\n/g, '<br>') }
        }
      }
    };
    
    await ses.sendEmail(adminEmail).promise();
    await ses.sendEmail(userEmail).promise();
    
    return {
      success: true,
      adminEmailSent: true,
      userEmailSent: true
    };
    
  } catch (error) {
    console.error('Error sending emails with AWS SES:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

module.exports = {
  sendEmails,
  sendWithSendGrid,
  sendWithAWSSES,
  EMAIL_CONFIG
};


