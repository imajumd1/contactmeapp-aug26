# Backend Email Service

This directory contains the backend email service implementation for the contact form.

## Features

- **Admin Notification**: Sends form submission details to imajumd1@gmail.com
- **User Confirmation**: Sends confirmation email to the sender
- **Multiple Email Providers**: Support for Nodemailer, SendGrid, and AWS SES
- **Configurable**: Easy to set up with environment variables

## Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory:

```bash
# Email Service Configuration

# Gmail Configuration (if using Nodemailer with Gmail)
EMAIL_USER=imajumd1@gmail.com
EMAIL_PASSWORD=your-app-password

# SendGrid Configuration (if using SendGrid)
SENDGRID_API_KEY=your-sendgrid-api-key

# AWS SES Configuration (if using AWS SES)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key

# Email Configuration
FROM_EMAIL=imajumd1@gmail.com
ADMIN_EMAIL=imajumd1@gmail.com
```

### 3. Choose Email Provider

#### Option A: Gmail (Nodemailer)
- Use Gmail with App Password
- Enable 2-factor authentication
- Generate App Password for the application

#### Option B: SendGrid
- Sign up for SendGrid account
- Get API key
- Verify sender domain (inara.health)

#### Option C: AWS SES
- Set up AWS account
- Configure SES in your region
- Verify sender email address

## Usage

### Frontend Integration

The frontend calls the email service through the `sendEmails` function:

```javascript
import { sendEmails } from '../services/emailService';

const result = await sendEmails(formData);
if (result.success) {
  // Emails sent successfully
  console.log('Admin email sent:', result.adminEmailSent);
  console.log('User email sent:', result.userEmailSent);
}
```

### Backend API

To use this as a backend API, create an Express.js server:

```javascript
const express = require('express');
const { sendEmails } = require('./emailService');

const app = express();
app.use(express.json());

app.post('/api/contact', async (req, res) => {
  try {
    const result = await sendEmails(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3001, () => {
  console.log('Email service running on port 3001');
});
```

## Email Templates

### Admin Email
- **To**: imajumd1@gmail.com
- **Subject**: "New Contact Form Submission"
- **Content**: Complete form data including email, phone, message, and timestamp

### User Email
- **To**: Sender's email address
- **Subject**: "Thank you for contacting us"
- **Content**: Two-part confirmation message:
  1. "Hello, Thank you for your message. Someone from Contact Team will reach out to you within 24 hrs. Thank you, Tech Team of Inara."
  2. "Dear User, We have received your message. You will be contacted within 24 hrs. Have a good day, IT Team"

## Security Considerations

1. **Environment Variables**: Never commit API keys or passwords to version control
2. **Email Verification**: Verify sender domain to prevent spoofing
3. **Rate Limiting**: Implement rate limiting to prevent abuse
4. **Input Validation**: Validate all form inputs on the backend
5. **HTTPS**: Use HTTPS in production for secure communication

## Troubleshooting

### Common Issues

1. **Gmail Authentication Failed**
   - Check if 2FA is enabled
   - Use App Password instead of regular password
   - Ensure "Less secure app access" is disabled

2. **SendGrid Errors**
   - Verify API key is correct
   - Check sender domain verification
   - Ensure API key has send permissions

3. **AWS SES Issues**
   - Verify sender email in SES console
   - Check AWS credentials and permissions
   - Ensure SES is out of sandbox mode

### Testing

Test the email service:

```javascript
const testData = {
  email: 'test@example.com',
  phone: '+1234567890',
  message: 'Test message'
};

sendEmails(testData)
  .then(result => console.log('Result:', result))
  .catch(error => console.error('Error:', error));
```

## Production Deployment

1. **Environment**: Set production environment variables
2. **Monitoring**: Add logging and error tracking
3. **Scaling**: Consider using message queues for high volume
4. **Backup**: Implement fallback email providers
5. **Compliance**: Ensure GDPR and email compliance

## Support

For technical support, contact the Tech Team of Inara.


