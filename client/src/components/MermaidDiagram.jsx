import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

// Initialize mermaid once
mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  themeVariables: {
    primaryColor: '#3B82F6',
    primaryTextColor: '#F1F5F9',
    primaryBorderColor: '#1E40AF',
    lineColor: '#F97316',
    secondaryColor: '#1E293B',
    tertiaryColor: '#0F172A',
  },
  flowchart: {
    curve: 'basis',
  },
});

const MermaidDiagram = ({ code }) => {
  const elementRef = useRef(null);
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!code) return;

    const renderDiagram = async () => {
      try {
        // Generate unique ID for this diagram
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;

        // Render the diagram
        const { svg } = await mermaid.render(id, code);
        setSvg(svg);
        setError(null);
      } catch (err) {
        console.error('Mermaid rendering error:', err);
        setError('Failed to render diagram');
      }
    };

    renderDiagram();
  }, [code]);

  if (!code) return null;

  if (error) {
    return (
      <div className="my-4 p-4 bg-red-900/20 border border-red-500 rounded-lg text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="my-4 p-6 bg-gradient-to-br from-dark-light to-dark rounded-xl border border-gray-700 overflow-auto">
      <div
        ref={elementRef}
        dangerouslySetInnerHTML={{ __html: svg }}
        className="flex justify-center items-center"
      />
    </div>
  );
};

export default MermaidDiagram;
