'use client';
import React, { useEffect, useRef, useState } from 'react';

export default function MermaidDiagram({ chart }: { chart: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (chart) {
      import('mermaid').then((mermaidLib) => {
        const mermaid = mermaidLib.default;
        mermaid.initialize({
          startOnLoad: false,
          theme: 'dark',
          themeVariables: {
            primaryColor: '#0B1121',
            primaryTextColor: '#fff',
            primaryBorderColor: '#38bdf8',
            lineColor: '#60a5fa',
            secondaryColor: '#1e293b',
            tertiaryColor: '#0f172a'
          },
          flowchart: {
            curve: 'basis' // Smooth organic lines
          },
          securityLevel: 'loose',
          fontFamily: 'inherit'
        });
        
        // Inject global CSS for flowing animations if not already present
        if (!document.getElementById('mermaid-animations')) {
          const style = document.createElement('style');
          style.id = 'mermaid-animations';
          style.innerHTML = `
            @keyframes flow {
              from { stroke-dashoffset: 24; }
              to { stroke-dashoffset: 0; }
            }
            .mermaid-container .edgePath path {
              stroke-dasharray: 8 4;
              animation: flow 1s linear infinite;
              stroke-width: 2px !important;
              opacity: 0.8;
            }
            .mermaid-container .node rect, 
            .mermaid-container .node circle, 
            .mermaid-container .node polygon,
            .mermaid-container .node path {
              transition: all 0.3s ease;
            }
            .mermaid-container .node:hover rect, 
            .mermaid-container .node:hover circle, 
            .mermaid-container .node:hover polygon,
            .mermaid-container .node:hover path {
              transform: scale(1.02);
              filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.4));
              cursor: pointer;
            }
          `;
          document.head.appendChild(style);
        }

        const renderChart = async () => {
          try {
            const id = `mermaid-svg-${Math.random().toString(36).substr(2, 9)}`;
            const { svg } = await mermaid.render(id, chart);
            if (isMounted) {
              setSvgContent(svg);
              setError(false);
            }
          } catch (e) {
            console.error("Mermaid error", e);
            if (isMounted) setError(true);
          }
        };
        renderChart();
      });
    }
    return () => { isMounted = false; };
  }, [chart]);

  if (error) {
    return <div style={{ color: '#ef4444', padding: '1rem', border: '1px solid #ef4444', borderRadius: '8px' }}>Error rendering architecture diagram.</div>;
  }

  if (!svgContent) {
    return (
      <span 
        className="mermaid-container" 
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '2rem',
          background: 'rgba(3, 7, 18, 0.5)',
          border: '1px solid var(--mkt-glass-border)',
          borderRadius: '16px',
          margin: '2rem 0',
          overflowX: 'auto',
          minHeight: '200px',
          whiteSpace: 'normal'
        }}
      >
        <span style={{ color: '#94a3b8' }}>Rendering architecture...</span>
      </span>
    );
  }

  return (
    <span 
      className="mermaid-container" 
      ref={containerRef}
      dangerouslySetInnerHTML={{ __html: svgContent }} 
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        background: 'rgba(3, 7, 18, 0.5)',
        border: '1px solid var(--mkt-glass-border)',
        borderRadius: '16px',
        margin: '2rem 0',
        overflowX: 'auto',
        minHeight: '200px',
        whiteSpace: 'normal'
      }}
    />
  );
}
