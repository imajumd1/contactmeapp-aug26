import React, { useEffect } from 'react';

const Notification = ({ message, onClose }) => {
  useEffect(() => {
    // Auto-hide notification after 5 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="notification-overlay">
      <div className="notification">
        <div className="notification-content">
          <div className="notification-icon">✓</div>
          <p className="notification-message">{message}</p>
          <button className="notification-close" onClick={onClose}>
            ×
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notification;

