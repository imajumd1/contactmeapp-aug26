# EmailJS Setup Guide

## 🚨 **Current Issue**
The contact form is currently only simulating email sending. To receive real emails at `saniya17.college@gmail.com`, you need to set up EmailJS.

## 📧 **What is EmailJS?**
EmailJS is a service that allows you to send emails directly from your frontend without needing a backend server.

## 🔧 **Step-by-Step Setup**

### **Step 1: Create EmailJS Account**
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### **Step 2: Add Email Service**
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider:
   - **Gmail** (recommended for testing)
   - **Outlook**
   - **Yahoo**
   - **Custom SMTP**
4. Follow the authentication steps for your chosen provider
5. **Save the Service ID** (you'll need this)

### **Step 3: Create Email Template**
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Design your email template with these variables:
   ```
   {{to_email}} - Recipient email address
   {{from_email}} - Sender email address
   {{subject}} - Email subject
   {{user_email}} - User's email from form
   {{user_phone}} - User's phone from form
   {{user_message}} - User's message from form
   {{email_type}} - Either 'admin' or 'user'
   ```
4. **Save the Template ID** (you'll need this)

### **Step 4: Get Your Public Key**
1. Go to "Account" → "API Keys"
2. Copy your **Public Key**

### **Step 5: Update Configuration**
1. Open `src/config/emailjs.config.js`
2. Replace the placeholder values:
   ```javascript
   export const EMAILJS_CONFIG = {
     SERVICE_ID: 'service_xxxxxxx', // Your actual service ID
     TEMPLATE_ID: 'template_xxxxxxx', // Your actual template ID
     PUBLIC_KEY: 'xxxxxxxxxxxxxxxxxxxx', // Your actual public key
     FROM_EMAIL: 'imajumd1@gmail.com',
     ADMIN_EMAIL: 'imajumd1@gmail.com'
   };
   ```

## 📝 **Email Template Examples**

### **Admin Email Template**
```
Subject: New Contact Form Submission

New Contact Form Submission

From: {{user_email}}
Phone: {{user_phone}}
Message: {{user_message}}

Submitted at: [Current timestamp]
```

### **User Confirmation Template**
```
Subject: Thank you for contacting us

Hello,

Thank you for your message. Someone from Contact Team will reach out to you within 24 hrs.

Your message: "{{user_message}}"

Thank you,
Tech Team of Inara

---

Dear User,

We have received your message. You will be contacted within 24 hrs.

Have a good day,
IT Team
```

## 🧪 **Testing**

### **Before Setup**
- Form submission only logs to console
- No real emails are sent
- You won't receive emails at `saniya17.college@gmail.com`

### **After Setup**
- Form submission sends real emails
- Admin receives email at `imajumd1@gmail.com`
- User receives confirmation at their email address
- You'll get the email at `saniya17.college@gmail.com`

## 🔍 **Troubleshooting**

### **Common Issues**
1. **"Service ID not found"**
   - Check your service ID in EmailJS dashboard
   - Ensure the service is active

2. **"Template ID not found"**
   - Verify template ID in EmailJS dashboard
   - Check template variables match your code

3. **"Public key invalid"**
   - Copy the correct public key from API Keys section
   - Ensure you're using the public key, not private key

4. **"Authentication failed"**
   - Re-authenticate your email service
   - Check email provider settings

### **Testing Steps**
1. Submit the form with your email: `saniya17.college@gmail.com`
2. Check browser console for EmailJS logs
3. Check your email for confirmation
4. Check `imajumd1@gmail.com` for admin notification

## 🚀 **Alternative: Quick Test with Mailto**

If you want to test immediately without EmailJS setup:

1. The form will fall back to `mailto:` links
2. This opens your default email client
3. Pre-fills the email content
4. You can manually send the emails

## 📞 **Support**

- **EmailJS Documentation**: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- **EmailJS Community**: [https://community.emailjs.com/](https://community.emailjs.com/)
- **Free Tier**: 200 emails/month (sufficient for testing)

## ✅ **Expected Result**

After setup, when you submit the form with `saniya17.college@gmail.com`:
- ✅ You'll receive confirmation email at `saniya17.college@gmail.com`
- ✅ Admin will receive notification at `imajumd1@gmail.com`
- ✅ Both emails will be sent from `imajumd1@gmail.com`
- ✅ Emails will contain the exact messages you specified
