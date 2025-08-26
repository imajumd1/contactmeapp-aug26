import React, { useState } from 'react';
import Notification from './Notification';
import RichTextEditor from './RichTextEditor';
import FileUpload from './FileUpload';
import { sendWorkingEmails, sendEmailViaMailto, testEmailJSConfig } from '../services/workingEmailService';
import { logEmailDetails } from '../services/emailService';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    message: ''
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [showNotification, setShowNotification] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Email validation (required)
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Message validation (required)
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      try {
        // Log email details for development
        logEmailDetails(formData);
        
        // Test EmailJS configuration
        testEmailJSConfig();
        
        // Try to send emails via EmailJS first
        let emailResult = await sendWorkingEmails(formData);
        
        // If EmailJS fails, fall back to mailto method
        if (!emailResult.success) {
          console.log('EmailJS failed, trying mailto fallback...');
          emailResult = sendEmailViaMailto(formData);
        }
        
        if (emailResult.success) {
          // Show success notification
          setShowNotification(true);
          
          // Reset form
          setFormData({
            email: '',
            phone: '',
            message: ''
          });
          setFiles([]);
          
          // Hide notification after 5 seconds
          setTimeout(() => {
            setShowNotification(false);
          }, 5000);
          
          console.log('Email sent successfully:', emailResult);
        } else {
          console.error('Failed to send emails:', emailResult.error);
          // You could show an error notification here
        }
      } catch (error) {
        console.error('Error in form submission:', error);
        // You could show an error notification here
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="contact-form-container">
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="Enter your email address"
            required
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number (Optional)</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message *</label>
          <RichTextEditor
            value={formData.message}
            onChange={(content) => setFormData(prev => ({ ...prev, message: content }))}
            error={errors.message}
          />
          {errors.message && <span className="error-message">{errors.message}</span>}
        </div>

        <div className="form-group">
          <label>Attachments (Optional)</label>
          <FileUpload
            files={files}
            onChange={setFiles}
            error={errors.files}
          />
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>

      {showNotification && (
        <Notification 
          message="Thank you for your message. Someone will contact you in 24 hrs"
          onClose={() => setShowNotification(false)}
        />
      )}
    </div>
  );
};

export default ContactForm;
