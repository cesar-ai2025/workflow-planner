import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader } from 'lucide-react';

const InputBox = ({ onSend, loading, model }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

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

  const buttonColor = model === 'gpt-5-nano' ? 'bg-primary hover:bg-primary-dark' : 'bg-accent hover:bg-accent-dark';

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
      <div className="bg-dark-light rounded-2xl shadow-2xl border border-gray-700 focus-within:border-primary transition-all">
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
            {input.length > 0 && `${input.length} characters`}
          </div>

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className={`${buttonColor} disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-all flex items-center gap-2 shadow-lg`}
          >
            {loading ? (
              <>
                <Loader className="animate-spin" size={18} />
                Thinking...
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
