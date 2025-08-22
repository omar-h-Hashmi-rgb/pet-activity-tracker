import React, { useState, useEffect } from 'react';
import ActivityLogger from './components/ActivityLogger/ActivityLogger';
import DailySummary from './components/DailySummary/DailySummary';
import Chatbot from './components/Chatbot/Chatbot';
import NotificationPrompt from './components/NotificationPrompt/NotificationPrompt';
import { activityAPI } from './services/api';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [summary, setSummary] = useState({
    walkCount: 0,
    needsWalkReminder: false
  });
  const [currentPet, setCurrentPet] = useState('');

  // Fetch summary data for notifications
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await activityAPI.getTodaysSummary();
        setSummary(data);
        
        // Get the most recent pet name from activities
        if (data.activities && data.activities.length > 0) {
          setCurrentPet(data.activities[0].petName);
        }
      } catch (error) {
        console.error('Failed to fetch summary:', error);
      }
    };

    fetchSummary();
  }, [refreshTrigger]);

  const handleActivityLogged = () => {
    // Trigger refresh of summary when new activity is logged
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>
            <span className="header-icon">🐾</span>
            Pet Activity Tracker
          </h1>
          <p className="header-subtitle">
            Keep your furry friend healthy and happy
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="app-grid">
          <section className="activity-section">
            <ActivityLogger onActivityLogged={handleActivityLogged} />
          </section>
          
          <section className="summary-section">
            <DailySummary refreshTrigger={refreshTrigger} />
          </section>
        </div>
      </main>

      {/* Floating components */}
      <Chatbot />
      
      {/* Show notification if walk reminder is needed */}
      <NotificationPrompt 
        walkCount={summary.walkCount}
        petName={currentPet || 'Your pet'}
      />

      <footer className="app-footer">
        <p>
          Made with ❤️ for pet lovers • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;