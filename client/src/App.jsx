import React from 'react';
import ChatInterface from './components/ChatInterface';
import ModelSelector from './components/ModelSelector';
import { useChat } from './hooks/useChat';
import { AlertCircle } from 'lucide-react';

function App() {
  const { messages, loading, error, model, setModel, sendMessage } = useChat();

  return (
    <div className="min-h-screen bg-dark text-gray-100">
      <div className="h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-700 bg-dark-light">
          <div className="max-w-7xl mx-auto px-4">
            <ModelSelector model={model} setModel={setModel} />
          </div>
        </header>

        {/* Error Display */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 mx-4 mt-4 rounded-lg flex items-center gap-2">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Chat Area */}
        <main className="flex-1 overflow-hidden">
          <ChatInterface
            messages={messages}
            loading={loading}
            onSend={sendMessage}
            model={model}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
