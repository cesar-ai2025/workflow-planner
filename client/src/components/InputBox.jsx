import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';

const InputBox = ({ onSend, loading, model }) => {
  const [input, setInput] = useState('');
  const [dots, setDots] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  // Animated dots for loading state
  useEffect(() => {
    if (!loading) {
      setDots('');
      return;
    }

    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === '...') return '';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onSend(input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const buttonColor = model === 'gpt-5-nano'
    ? 'bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary'
    : 'bg-gradient-to-r from-accent to-orange-600 hover:from-orange-600 hover:to-accent';

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-dark-light to-gray-900 rounded-2xl shadow-2xl border border-gray-700 focus-within:border-primary focus-within:shadow-primary/20 transition-all">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe the workflow you want to automate..."
          className="w-full bg-transparent text-gray-100 placeholder-gray-500 px-6 py-4 resize-none outline-none min-h-[100px] max-h-[300px]"
          disabled={loading}
          rows={3}
        />

        <div className="flex items-center justify-between px-4 pb-4">
          <div className="text-sm text-gray-500">
            {loading ? (
              <span className="flex items-center gap-2 text-accent animate-pulse">
                <Sparkles size={16} className="animate-spin" />
                AI Workflow Builder is thinking{dots}
              </span>
            ) : (
              input.length > 0 && `${input.length} characters`
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className={`${buttonColor} disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none`}
          >
            {loading ? (
              <>
                <Sparkles className="animate-pulse" size={18} />
                Processing
              </>
            ) : (
              <>
                <Send size={18} />
                Send
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default InputBox;
