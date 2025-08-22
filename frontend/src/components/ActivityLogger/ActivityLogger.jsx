import React, { useState } from 'react';
import { activityAPI } from '../../services/api';
import { formatDateForInput } from '../../utils/dateUtils';
import './ActivityLogger.css';

const ActivityLogger = ({ onActivityLogged }) => {
  const [formData, setFormData] = useState({
    petName: '',
    activityType: 'walk',
    duration: '',
    quantity: '',
    dateTime: formatDateForInput()
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const activityTypes = [
    { value: 'walk', label: 'Walk', unit: 'minutes' },
    { value: 'meal', label: 'Meal', unit: 'cups' },
    { value: 'medication', label: 'Medication', unit: 'pills' }
  ];

  const validateForm = () => {
    const newErrors = {};

    // Pet name validation
    if (!formData.petName.trim()) {
      newErrors.petName = 'Pet name is required';
    }

    // Date validation
    const selectedDate = new Date(formData.dateTime);
    const now = new Date();
    if (selectedDate > now) {
      newErrors.dateTime = 'Cannot log activities for future dates';
    }

    // Activity-specific validation
    if (formData.activityType === 'walk') {
      if (!formData.duration || formData.duration <= 0) {
        newErrors.duration = 'Walk duration must be greater than 0';
      }
    } else {
      if (!formData.quantity || formData.quantity <= 0) {
        newErrors.quantity = 'Quantity must be greater than 0';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage('');

    try {
      const activityData = {
        petName: formData.petName.trim(),
        activityType: formData.activityType,
        dateTime: formData.dateTime
      };

      if (formData.activityType === 'walk') {
        activityData.duration = parseFloat(formData.duration);
      } else {
        activityData.quantity = parseFloat(formData.quantity);
      }

      await activityAPI.logActivity(activityData);
      
      setSuccessMessage('Activity logged successfully! 🎉');
      
      // Reset form
      setFormData({
        petName: formData.petName, // Keep pet name for convenience
        activityType: 'walk',
        duration: '',
        quantity: '',
        dateTime: formatDateForInput()
      });
      
      // Notify parent component
      if (onActivityLogged) {
        onActivityLogged();
      }

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
      
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear specific error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const selectedActivityType = activityTypes.find(
    type => type.value === formData.activityType
  );

  return (
    <div className="activity-logger">
      <h2>Log Pet Activity</h2>
      
      {successMessage && (
        <div className="success-message">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="activity-form">
        <div className="form-group">
          <label htmlFor="petName">Pet Name</label>
          <input
            type="text"
            id="petName"
            name="petName"
            value={formData.petName}
            onChange={handleInputChange}
            className={errors.petName ? 'error' : ''}
            placeholder="Enter your pet's name"
            maxLength={50}
          />
          {errors.petName && (
            <span className="error-text">{errors.petName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="activityType">Activity Type</label>
          <select
            id="activityType"
            name="activityType"
            value={formData.activityType}
            onChange={handleInputChange}
            className="activity-select"
          >
            {activityTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {formData.activityType === 'walk' ? (
          <div className="form-group">
            <label htmlFor="duration">
              Duration ({selectedActivityType?.unit})
            </label>
            <input
              type="number"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
              className={errors.duration ? 'error' : ''}
              placeholder="0"
              min="1"
              max="1440"
              step="1"
            />
            {errors.duration && (
              <span className="error-text">{errors.duration}</span>
            )}
          </div>
        ) : (
          <div className="form-group">
            <label htmlFor="quantity">
              Quantity ({selectedActivityType?.unit})
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
              className={errors.quantity ? 'error' : ''}
              placeholder="0"
              min="0.1"
              max="100"
              step="0.1"
            />
            {errors.quantity && (
              <span className="error-text">{errors.quantity}</span>
            )}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="dateTime">Date & Time</label>
          <input
            type="datetime-local"
            id="dateTime"
            name="dateTime"
            value={formData.dateTime}
            onChange={handleInputChange}
            className={errors.dateTime ? 'error' : ''}
            max={formatDateForInput()}
          />
          {errors.dateTime && (
            <span className="error-text">{errors.dateTime}</span>
          )}
        </div>

        {errors.submit && (
          <div className="error-message">
            {errors.submit}
          </div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Logging...' : 'Log Activity'}
        </button>
      </form>
    </div>
  );
};

export default ActivityLogger;