import { useState, useEffect } from 'react';

export const useLocalTime = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  return currentTime;
};

export const useWalkReminder = (walkCount) => {
  const currentTime = useLocalTime();
  const [showReminder, setShowReminder] = useState(false);

  useEffect(() => {
    const currentHour = currentTime.getHours();
    const needsReminder = currentHour >= 18 && walkCount === 0;
    
    // Show reminder only once per session after 6 PM
    if (needsReminder && !sessionStorage.getItem('walkReminderShown')) {
      setShowReminder(true);
      sessionStorage.setItem('walkReminderShown', 'true');
    }

    // Reset reminder flag at midnight
    if (currentHour === 0) {
      sessionStorage.removeItem('walkReminderShown');
    }
  }, [currentTime, walkCount]);

  const dismissReminder = () => {
    setShowReminder(false);
  };

  return { showReminder, dismissReminder };
};