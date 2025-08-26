# Design Documentation: Contact Me Web Application

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Contact Me App                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                     App.js                          │   │
│  │  ┌─────────────────────────────────────────────┐   │   │
│  │  │                 Header                       │   │   │
│  │  │  ┌─────────────────────────────────────┐   │   │   │
│  │  │  │           Contact Form               │   │   │   │
│  │  │  │  ┌─────────────────────────────┐   │   │   │   │
│  │  │  │  │      Form Fields            │   │   │   │   │
│  │  │  │  │  • Email (required)        │   │   │   │   │
│  │  │  │  │  • Phone (optional)        │   │   │   │   │
│  │  │  │  │  • Message (required)      │   │   │   │   │
│  │  │  │  │  • Send Button             │   │   │   │   │
│  │  │  │  └─────────────────────────────┘   │   │   │   │
│  │  │  └─────────────────────────────────────┘   │   │   │
│  │  └─────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                Notification                         │   │
│  │  ┌─────────────────────────────────────────────┐   │   │
│  │  │           Success Popup                      │   │   │
│  │  │  ✓ Thank you for your message...            │   │   │
│  │  │     Someone will contact you in 24 hrs      │   │   │
│  │  └─────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App (Root Component)
├── Header
│   ├── Title: "Contact Me"
│   └── Subtitle: "Send me a message..."
│
├── ContactForm
│   ├── Email Input (required)
│   ├── Phone Input (optional)
│   ├── Message Textarea (required)
│   ├── Send Button
│   └── Error Messages
│
└── Notification (conditional)
    ├── Success Icon
    ├── Message Text
    └── Close Button
```

## Data Flow Diagram

```
┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│   User      │    │   Form       │    │  Success   │
│  Input      │───▶│ Validation   │───▶│ Notification│
└─────────────┘    └──────────────┘    └─────────────┘
       │                   │                   │
       ▼                   ▼                   ▼
┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│ Form State  │    │ Error State  │    │ Form Reset  │
│ (email,     │    │ (validation  │    │ (clear all  │
│  phone,     │    │  messages)   │    │  fields)    │
│  message)   │    │              │    │             │
└─────────────┘    └──────────────┘    └─────────────┘
       │                   │                   │
       ▼                   ▼                   ▼
┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│ Email       │    │ Email        │    │ Email      │
│ Service     │    │ to Admin     │    │ to User    │
│ (ishita@    │    │ (imajumd1@   │    │ (sender's  │
│  inara.     │    │  gmail.com)  │    │  email)    │
│  health)    │    │              │    │            │
└─────────────┘    └──────────────┘    └─────────────┘
```

## User Interface Layout

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    [Gradient Background]                    │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │   Contact Me    │                     │
│                    │                 │                     │
│                    │ Send me a       │                     │
│                    │ message and I'll│                     │
│                    │ get back to you │                     │
│                    │ within 24 hours │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │   Contact Form  │                     │
│                    │                 │                     │
│                    │ Email *         │                     │
│                    │ ┌─────────────┐ │                     │
│                    │ │             │ │                     │
│                    │ └─────────────┘ │                     │
│                    │                 │                     │
│                    │ Phone (Optional)│                     │
│                    │ ┌─────────────┐ │                     │
│                    │ │             │ │                     │
│                    │ └─────────────┘ │                     │
│                    │                 │                     │
│                    │ Message *       │                     │
│                    │ ┌─────────────┐ │                     │
│                    │ │             │ │                     │
│                    │ │             │ │                     │
│                    │ │             │ │                     │
│                    │ └─────────────┘ │                     │
│                    │                 │                     │
│                    │ [Send Message]  │                     │
│                    └─────────────────┘                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Form Validation Flow

```
┌─────────────┐
│ User Clicks │
│   Send      │
└─────┬───────┘
      │
      ▼
┌─────────────┐
│ Validate    │
│ Form Data   │
└─────┬───────┘
      │
      ▼
┌─────────────┐    ┌─────────────┐
│ Valid?      │───▶│   Show      │
└─────┬───────┘    │  Errors     │
      │ Yes        └─────────────┘
      ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ Send Emails │───▶│ Show Success│───▶│ Reset Form  │
│ (Admin +    │    │ Notification│    │             │
│  User)      │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘
      │                   │                   │
      ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ Email to    │    │ Hide Notif  │    │ Form Ready │
│ Admin:      │    │ After 5s    │    │ for Next   │
│ imajumd1@   │    │             │    │ Submission │
│ gmail.com   │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘
      │
      ▼
┌─────────────┐
│ Email to    │
│ User:       │
│ Sender's    │
│ Email with  │
│ Confirmation│
└─────────────┘
```

## Responsive Design Breakpoints

```
Desktop (≥768px)          Tablet (≥480px)          Mobile (<480px)
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│                 │      │                 │      │                 │
│  Container:     │      │  Container:     │      │  Container:     │
│  max-width:     │      │  max-width:     │      │  max-width:     │
│  500px         │      │  500px          │      │  100%           │
│  padding: 40px │      │  padding: 30px  │      │  padding: 25px  │
│                 │      │                 │      │                 │
│  Title: 2.5rem │      │  Title: 2rem    │      │  Title: 1.8rem  │
│  Form gap: 24px│      │  Form gap: 20px │      │  Form gap: 16px │
└─────────────────┘      └─────────────────┘      └─────────────────┘
```

## CSS Architecture

```
App.css
├── Reset & Base Styles
│   ├── * { margin: 0; padding: 0; }
│   ├── body { font-family, background }
│   └── .App { layout, centering }
│
├── Layout Components
│   ├── .container { card, shadow, animation }
│   ├── .header { title, subtitle styling }
│   └── .contact-form-container { form wrapper }
│
├── Form Elements
│   ├── .form-group { label, input styling }
│   ├── .submit-btn { button, hover effects }
│   └── .error-message { validation styling }
│
├── Notification System
│   ├── .notification-overlay { backdrop }
│   ├── .notification { popup styling }
│   └── .notification-icon { success checkmark }
│
└── Responsive Design
    ├── @media (max-width: 768px) { tablet }
    └── @media (max-width: 480px) { mobile }
```

## Animation Timeline

```
Form Load:         0ms ──┐
                        │
Slide Up Animation: 600ms │
                        │
User Interaction:   Any  │
                        │
Form Submit:        Any  │
                        │
Notification:       Any  │
                        │
Fade In:           300ms │
                        │
Slide In:          400ms │
                        │
Auto Hide:         5000ms│
                        │
Fade Out:          300ms └─┐
                           │
Total Cycle:       6000ms  │
                           │
Form Reset:        Immediate
```

## State Management

```
┌─────────────────────────────────────────────────────────────┐
│                    Component State                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ContactForm State:                                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ formData: {                                         │   │
│  │   email: string,                                    │   │
│  │   phone: string,                                    │   │
│  │   message: string                                   │   │
│  │ }                                                   │   │
│  │                                                     │   │
│  │ errors: {                                           │   │
│  │   email: string,                                    │   │
│  │   message: string                                   │   │
│  │ }                                                   │   │
│  │                                                     │   │
│  │ showNotification: boolean                           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  State Updates:                                           │
│  • handleChange: Updates formData, clears errors         │
│  • validateForm: Sets errors based on validation rules   │
│  • handleSubmit: Sends emails, shows notification        │
│  • sendEmails: Handles email service integration         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Error Handling Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                    Error Handling                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Validation Errors:                                       │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • Email: Required, valid format                     │   │
│  │ • Message: Required                                 │   │
│  │ • Phone: Optional (no validation)                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  User Experience:                                         │
│  • Real-time error clearing on input                     │
│  │ • Visual error indicators (red borders)                 │
│  │ • Clear error messages below each field                 │
│  │ • Form submission blocked until valid                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Accessibility Features

```
┌─────────────────────────────────────────────────────────────┐
│                    Accessibility                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Semantic HTML:                                           │
│  • Proper form labels with 'for' attributes              │
│  • Required field indicators (*)                         │
│  • Appropriate input types (email, tel, textarea)        │
│                                                             │
│  Keyboard Navigation:                                     │
│  • Tab order follows logical form flow                    │
│  • Enter key submits form                                │
│  • Escape key closes notification                         │
│                                                             │
│  Visual Design:                                           │
│  • High contrast colors                                   │
│  • Clear focus indicators                                 │
│  • Readable typography                                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Email Service Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Email Service                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Email Configuration:                                     │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ From: imajumd1@gmail.com                           │   │
│  │ Admin: imajumd1@gmail.com                          │   │
│  │ User: Sender's email (formData.email)              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Email Flow:                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 1. Admin Notification                               │   │
│  │    Subject: "New Contact Form Submission"           │   │
│  │    Body: User's message + contact details           │   │
│  │                                                     │   │
│  │ 2. User Confirmation                                │   │
│  │    Subject: "Thank you for contacting us"           │   │
│  │    Body: Confirmation message                       │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Email Content:                                           │
│  • Admin Email: Complete form data for processing       │
│  • User Email: Two-part confirmation message:            │
│    1. "Hello, Thank you for your message. Someone       │
│       from Contact Team will reach out to you within    │
│       24 hrs. Thank you, Tech Team of Inara."           │
│    2. "Dear User, We have received your message.        │
│       You will be contacted within 24 hrs. Have a       │
│       good day, IT Team"                                │
│  • All emails sent from: imajumd1@gmail.com             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
