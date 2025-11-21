import { useState } from 'react';
import { chatService } from '../services/api';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [model, setModel] = useState('gpt-5-nano');

  const sendMessage = async (userMessage, action = 'chat') => {
    if (!userMessage.trim() && action === 'chat') return;

    setError(null);
    setLoading(true);

    // Add user message to UI
    const newUserMessage = {
      role: 'user',
      content: userMessage,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newUserMessage]);

    try {
      // Send to backend
      const response = await chatService.sendMessage(
        userMessage,
        messages,
        model,
        action
      );

      // Add AI response to UI
      const aiMessage = {
        role: 'assistant',
        content: response.response,
        mermaidCode: response.mermaidCode,
        timestamp: new Date().toISOString(),
        metadata: response.metadata,
      };

      // Add first message (workflow plan with diagram)
      setMessages((prev) => [...prev, aiMessage]);

      // If there's an explanation response, add it as a second message
      if (response.explanationResponse) {
        const explanationMessage = {
          role: 'assistant',
          content: response.explanationResponse,
          timestamp: new Date().toISOString(),
          metadata: { ...response.metadata, isExplanation: true },
        };

        // Add explanation message after a short delay for better UX
        setTimeout(() => {
          setMessages((prev) => [...prev, explanationMessage]);
        }, 800);
      }
    } catch (err) {
      setError(err.message);
      // Remove the user message if request failed
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const clearConversation = () => {
    setMessages([]);
    setError(null);
  };

  return {
    messages,
    loading,
    error,
    model,
    setModel,
    sendMessage,
    clearConversation,
  };
};
