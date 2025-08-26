require('dotenv').config();
const { sendEmails } = require('./emailService');

const testData = {
  email: '123@yahoo.com', // This simulates a real user's email
  phone: '+1234567890',
  message: 'This is a test message from the contact form'
};

console.log('🧪 Testing email configuration...');
console.log('📧 Environment variables loaded:');
console.log({
  EMAIL_USER: process.env.EMAIL_USER || 'Not set',
  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY ? '✅ Set' : '❌ Not set',
  AWS_REGION: process.env.AWS_REGION || 'Not set',
  FROM_EMAIL: process.env.FROM_EMAIL || 'Not set',
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'Not set'
});

console.log('\n📤 Attempting to send test emails...');

sendEmails(testData)
  .then(result => {
    console.log('\n✅ Email test successful!');
    console.log('Result:', result);
    
    if (result.adminEmailSent) {
      console.log('📨 Admin email sent to:', process.env.ADMIN_EMAIL);
    }
    
    if (result.userEmailSent) {
      console.log('📨 User confirmation email sent to:', testData.email);
      console.log('   (This simulates the actual sender\'s email address)');
    }
    
    console.log('\n🎉 Email service is working correctly!');
  })
  .catch(error => {
    console.error('\n❌ Email test failed:');
    console.error('Error:', error.message);
    
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Check your .env file configuration');
    console.log('2. Verify email provider credentials');
    console.log('3. Ensure all required environment variables are set');
    console.log('4. Check the backend/README.md for setup instructions');
  });


