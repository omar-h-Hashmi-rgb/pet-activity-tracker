import React, { useEffect, useState } from 'react';
import { useWalkReminder } from '../../hooks/useLocalTime';
import './NotificationPrompt.css';

const NotificationPrompt = ({ walkCount = 0, petName = 'Your pet' }) => {
  const { showReminder, dismissReminder } = useWalkReminder(walkCount);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (showReminder) {
      setIsVisible(true);
    }
  }, [showReminder]);

  const handleDismiss = () => {
    setIsVisible(false);
    dismissReminder();
  };

  const handleRemindLater = () => {
    setIsVisible(false);
    // Set reminder to show again in 30 minutes
    setTimeout(() => {
      if (new Date().getHours() >= 18) {
        setIsVisible(true);
      }
    }, 30 * 60 * 1000);
  };

  if (!isVisible) return null;

  return (
    <div className="notification-overlay">
      <div className="notification-prompt">
        <div className="notification-icon">
          🚶‍♂️
        </div>
        
        <div className="notification-content">
          <h3>Exercise Reminder</h3>
          <p>
            <strong>{petName}</strong> still needs exercise today! 
            It's past 6 PM and no walks have been logged.
          </p>
          <div className="notification-tips">
            <p><strong>Quick exercise ideas:</strong></p>
            <ul>
              <li>15-30 minute neighborhood walk</li>
              <li>Backyard playtime</li>
              <li>Indoor fetch or tug-of-war</li>
            </ul>
          </div>
        </div>

        <div className="notification-actions">
          <button 
            className="remind-later-btn"
            onClick={handleRemindLater}
          >
            Remind me in 30 min
          </button>
          <button 
            className="dismiss-btn"
            onClick={handleDismiss}
          >
            Got it!
          </button>
        </div>

        <button 
          className="close-notification"
          onClick={handleDismiss}
          aria-label="Close notification"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default NotificationPrompt;