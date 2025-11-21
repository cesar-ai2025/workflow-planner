import React from 'react';
import { Cpu } from 'lucide-react';

const ModelSelector = ({ model, setModel }) => {
  return (
    <div className="flex items-center justify-center gap-4 py-4">
      <div className="flex items-center gap-2">
        <Cpu className="text-gray-400" size={20} />
        <span className="text-gray-300 font-medium">Model:</span>
      </div>
      <div className="flex bg-dark-light rounded-lg p-1">
        <button
          onClick={() => setModel('gpt-5-nano')}
          className={`px-4 py-2 rounded-md font-medium transition-all ${
            model === 'gpt-5-nano'
              ? 'bg-primary text-white shadow-lg'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          GPT-5 Nano
        </button>
        <button
          onClick={() => setModel('gemini-3')}
          className={`px-4 py-2 rounded-md font-medium transition-all ${
            model === 'gemini-3'
              ? 'bg-accent text-white shadow-lg'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Gemini 3
        </button>
      </div>
    </div>
  );
};

export default ModelSelector;
