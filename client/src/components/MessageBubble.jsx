import React from 'react';
import { User, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import MermaidDiagram from './MermaidDiagram';

const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary via-purple-500 to-accent flex items-center justify-center shadow-lg">
          <Bot size={20} className="text-white" />
        </div>
      )}

      <div className={`max-w-[75%] ${isUser ? 'order-first' : ''}`}>
        <div
          className={`rounded-2xl px-5 py-4 shadow-lg ${
            isUser
              ? 'bg-gradient-to-br from-primary to-blue-600 text-white ml-auto'
              : 'bg-gradient-to-br from-gray-800 to-gray-900 text-gray-100 border border-gray-700'
          }`}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap break-words">{message.content}</div>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  // Custom styling for markdown elements
                  h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mb-3 text-primary" {...props} />,
                  h2: ({ node, ...props }) => <h2 className="text-xl font-bold mb-2 text-accent" {...props} />,
                  h3: ({ node, ...props }) => <h3 className="text-lg font-semibold mb-2 text-gray-200" {...props} />,
                  p: ({ node, ...props }) => <p className="mb-3 leading-relaxed" {...props} />,
                  ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-3 space-y-1" {...props} />,
                  ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-3 space-y-1" {...props} />,
                  li: ({ node, ...props }) => <li className="text-gray-100" {...props} />,
                  strong: ({ node, ...props }) => <strong className="font-bold text-white" {...props} />,
                  em: ({ node, ...props }) => <em className="italic text-gray-300" {...props} />,
                  code: ({ node, inline, ...props }) =>
                    inline ? (
                      <code className="bg-gray-700 px-1.5 py-0.5 rounded text-accent font-mono text-sm" {...props} />
                    ) : (
                      <code className="block bg-gray-950 p-3 rounded-lg my-2 overflow-x-auto text-sm font-mono" {...props} />
                    ),
                  blockquote: ({ node, ...props }) => (
                    <blockquote className="border-l-4 border-primary pl-4 italic text-gray-300 my-2" {...props} />
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {message.mermaidCode && (
          <MermaidDiagram code={message.mermaidCode} />
        )}

        {message.metadata && (
          <div className="text-xs text-gray-500 mt-2 px-2 flex items-center gap-2">
            <span className="px-2 py-1 bg-gray-800 rounded-full">{message.metadata.model}</span>
            {message.metadata.tokens && (
              <span className="px-2 py-1 bg-gray-800 rounded-full">{message.metadata.tokens} tokens</span>
            )}
          </div>
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-accent via-orange-500 to-primary flex items-center justify-center shadow-lg">
          <User size={20} className="text-white" />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
