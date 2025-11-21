import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const chatService = {
  sendMessage: async (message, conversationHistory, model, action = 'chat') => {
    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        message,
        conversationHistory,
        model,
        action,
      });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw new Error(
        error.response?.data?.error || 'Failed to communicate with the server'
      );
    }
  },
};
