import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import InputBox from './InputBox';
import { Sparkles } from 'lucide-react';

const suggestedPrompts = [
  "Lead nurture and capture for real estate",
  "Invoice processing pipeline",
  "Daily AI news digest",
  "RAG knowledge assistant",
  "Email summarization with AI",
  "Multi-agent research workflow"
];

const ChatInterface = ({ messages, loading, onSend, model }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handlePromptClick = (prompt) => {
    onSend(prompt);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
              <div className="mb-10">
                <div className="w-24 h-24 bg-gradient-to-br from-primary via-purple-500 to-accent rounded-full flex items-center justify-center mb-6 mx-auto shadow-2xl animate-pulse">
                  <Sparkles size={48} className="text-white" />
                </div>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent mb-4">
                  What would you like to automate?
                </h1>
                <p className="text-gray-400 text-xl">
                  Describe your workflow and I'll help you plan it out
                </p>
              </div>

              {/* Suggested Prompts */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePromptClick(prompt)}
                    className="px-5 py-4 bg-gradient-to-br from-dark-light to-gray-900 hover:from-gray-800 hover:to-dark-light text-gray-300 hover:text-white rounded-xl transition-all duration-300 border border-gray-700 hover:border-accent hover:shadow-lg hover:shadow-accent/20 text-sm font-medium transform hover:scale-105"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              {messages.map((message, idx) => (
                <MessageBubble key={idx} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-700 bg-gradient-to-b from-dark to-dark-light px-4 py-6 shadow-2xl">
        <InputBox onSend={onSend} loading={loading} model={model} />
      </div>
    </div>
  );
};

export default ChatInterface;
