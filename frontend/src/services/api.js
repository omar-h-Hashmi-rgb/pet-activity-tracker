import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Activity API calls
export const activityAPI = {
  // Log a new activity
  logActivity: async (activityData) => {
    try {
      const response = await api.post('/activities', activityData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to log activity');
    }
  },

  // Get today's summary
  getTodaysSummary: async (petName = '') => {
    try {
      const params = petName ? { petName } : {};
      const response = await api.get('/activities/summary', { params });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to get summary');
    }
  },

  // Get all activities
  getActivities: async (petName = '', limit = 50) => {
    try {
      const params = { limit };
      if (petName) params.petName = petName;
      const response = await api.get('/activities', { params });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to get activities');
    }
  }
};

// Chat API calls
export const chatAPI = {
  // Send a message
  sendMessage: async (message, sessionId = 'default') => {
    try {
      const response = await api.post('/chat', { message, sessionId });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to send message');
    }
  },

  // Get chat history
  getChatHistory: async (sessionId = 'default') => {
    try {
      const response = await api.get('/chat/history', { 
        params: { sessionId } 
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to get chat history');
    }
  },

  // Clear chat history
  clearChatHistory: async (sessionId = 'default') => {
    try {
      const response = await api.delete('/chat/history', { 
        data: { sessionId } 
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Failed to clear chat history');
    }
  }
};

export default api;