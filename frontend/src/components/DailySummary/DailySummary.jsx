import React, { useState, useEffect } from 'react';
import { activityAPI } from '../../services/api';
import ProgressRing from '../DataVisualization/ProgressRing';
import { formatDateForDisplay } from '../../utils/dateUtils';
import './DailySummary.css';

const DailySummary = ({ refreshTrigger }) => {
  const [summary, setSummary] = useState({
    totalWalkTime: 0,
    totalMeals: 0,
    totalMedications: 0,
    walkCount: 0,
    activities: [],
    needsWalkReminder: false
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Goals for visualization
  const goals = {
    walkTime: 60, // 60 minutes per day
    meals: 3,     // 3 meals per day
    medications: 1 // 1 medication per day
  };

  const fetchSummary = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await activityAPI.getTodaysSummary();
      setSummary(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="daily-summary loading">
        <div className="loading-spinner"></div>
        <p>Loading today's summary...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="daily-summary error">
        <h2>Today's Summary</h2>
        <div className="error-message">
          {error}
        </div>
        <button onClick={fetchSummary} className="retry-button">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="daily-summary">
      <h2>Today's Summary</h2>
      
      {summary.needsWalkReminder && (
        <div className="walk-reminder">
          🚶‍♂️ Don't forget - your pet still needs exercise today!
        </div>
      )}

      <div className="summary-grid">
        <ProgressRing
          value={summary.totalWalkTime}
          maxValue={goals.walkTime}
          label="Walk Minutes"
          color="#10B981"
        />
        
        <ProgressRing
          value={summary.totalMeals}
          maxValue={goals.meals}
          label="Meals"
          color="#F59E0B"
        />
        
        <ProgressRing
          value={summary.totalMedications}
          maxValue={goals.medications}
          label="Medications"
          color="#EF4444"
        />
      </div>

      <div className="summary-stats">
        <div className="stat-item">
          <div className="stat-number">{summary.walkCount}</div>
          <div className="stat-label">Walks Today</div>
        </div>
        
        <div className="stat-item">
          <div className="stat-number">
            {summary.totalWalkTime > 0 ? 
              `${(summary.totalWalkTime / summary.walkCount || 0).toFixed(1)}` : 
              '0'
            }
          </div>
          <div className="stat-label">Avg Walk (min)</div>
        </div>
      </div>

      {summary.activities.length > 0 && (
        <div className="recent-activities">
          <h3>Recent Activities</h3>
          <div className="activities-list">
            {summary.activities.slice(0, 5).map((activity) => (
              <div key={activity._id} className="activity-item">
                <div className="activity-icon">
                  {activity.activityType === 'walk' && '🚶‍♂️'}
                  {activity.activityType === 'meal' && '🍽️'}
                  {activity.activityType === 'medication' && '💊'}
                </div>
                
                <div className="activity-details">
                  <div className="activity-type">
                    {activity.activityType.charAt(0).toUpperCase() + 
                     activity.activityType.slice(1)}
                  </div>
                  <div className="activity-info">
                    {activity.duration && `${activity.duration} min`}
                    {activity.quantity && `${activity.quantity} ${activity.unit}`}
                    {' • '}
                    {formatDateForDisplay(activity.dateTime)}
                  </div>
                </div>
                
                <div className="activity-pet">
                  {activity.petName}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {summary.activities.length === 0 && (
        <div className="no-activities">
          <div className="no-activities-icon">📝</div>
          <p>No activities logged today</p>
          <p className="no-activities-subtitle">
            Start by logging your pet's first activity!
          </p>
        </div>
      )}
    </div>
  );
};

export default DailySummary;