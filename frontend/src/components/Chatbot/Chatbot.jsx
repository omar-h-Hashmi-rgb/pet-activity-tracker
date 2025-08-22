import React, { useState, useEffect, useRef } from 'react';
import { chatAPI } from '../../services/api';
import './Chatbot.css';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      loadChatHistory();
      // Focus input when chat opens
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const loadChatHistory = async () => {
    try {
      const data = await chatAPI.getChatHistory();
      setMessages(data.messages || []);
    } catch (err) {
      console.error('Failed to load chat history:', err);
      // Don't show error for chat history loading failure
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    const userMessage = {
      role: 'user',
      content: trimmedInput,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError('');

    try {
      const response = await chatAPI.sendMessage(trimmedInput);
      
      const assistantMessage = {
        role: 'assistant',
        content: response.response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      setError(err.message);
      
      // Add error message to chat
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
        isError: true
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = async () => {
    try {
      await chatAPI.clearChatHistory();
      setMessages([]);
      setError('');
    } catch (err) {
      setError('Failed to clear chat history');
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSuggestedQuestion = (question) => {
    setInput(question);
    inputRef.current?.focus();
  };

  const suggestedQuestions = [
    "How much exercise does my dog need?",
    "What's a healthy meal schedule?",
    "When should I give medication?",
    "Tips for a healthy pet routine?"
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <button 
        className={`chat-toggle ${isOpen ? 'open' : ''}`}
        onClick={toggleChat}
        aria-label="Toggle pet care chat"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
        <div className="chatbot-header">
          <div className="chatbot-title">
            <span className="bot-avatar">🐾</span>
            Pet Care Assistant
          </div>
          <div className="chatbot-actions">
            <button 
              className="clear-button"
              onClick={clearChat}
              title="Clear chat history"
            >
              🗑️
            </button>
            <button 
              className="close-button"
              onClick={toggleChat}
              title="Close chat"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="chatbot-messages">
          {messages.length === 0 && (
            <div className="welcome-message">
              <div className="bot-avatar">🐾</div>
              <div className="message-content">
                <p>Hi! I'm your pet care assistant. I can help you with:</p>
                <ul>
                  <li>Exercise and activity recommendations</li>
                  <li>Feeding schedules and nutrition tips</li>
                  <li>Medication reminders and health advice</li>
                  <li>General pet care questions</li>
                </ul>
                <p>Ask me anything about your pet's care!</p>
                
                <div className="suggested-questions">
                  <p><strong>Try asking:</strong></p>
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      className="suggested-question"
                      onClick={() => handleSuggestedQuestion(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.role} ${message.isError ? 'error' : ''}`}
            >
              <div className="message-avatar">
                {message.role === 'user' ? '👤' : '🐾'}
              </div>
              <div className="message-content">
                <div className="message-text">
                  {message.content}
                </div>
                <div className="message-time">
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message assistant loading">
              <div className="message-avatar">🐾</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {error && (
          <div className="chat-error">
            {error}
          </div>
        )}

        <form className="chatbot-input-form" onSubmit={sendMessage}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your pet's care..."
            className="chatbot-input"
            disabled={isLoading}
            maxLength={500}
          />
          <button
            type="submit"
            className="send-button"
            disabled={!input.trim() || isLoading}
          >
            {isLoading ? '⏳' : '➤'}
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;