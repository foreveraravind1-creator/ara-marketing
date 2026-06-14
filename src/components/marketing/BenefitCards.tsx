'use client';
import React from 'react';
import { PiggyBank, Timer, BrainCircuit } from 'lucide-react';

export default function BenefitCards() {
  const cards = [
    {
      title: 'Lower Cost',
      description: 'Slashes the cost per follow-up from $25 to under $0.50 per API execution.',
      icon: <PiggyBank size={32} color="#4ade80" />,
      color: 'rgba(74, 222, 128, 0.1)',
      border: 'rgba(74, 222, 128, 0.3)'
    },
    {
      title: 'Faster Resolution',
      description: 'Resolves complex denial issues within 1 hour of being posted to the EHR.',
      icon: <Timer size={32} color="#38bdf8" />,
      color: 'rgba(56, 189, 248, 0.1)',
      border: 'rgba(56, 189, 248, 0.3)'
    },
    {
      title: 'Self-Learning',
      description: 'Learns from past mistakes instantly to guarantee continuous accuracy improvements.',
      icon: <BrainCircuit size={32} color="#c084fc" />,
      color: 'rgba(192, 132, 252, 0.1)',
      border: 'rgba(192, 132, 252, 0.3)'
    }
  ];

  return (
    <span style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '1.5rem', 
      margin: '2rem 0' 
    }}>
      {cards.map((card, idx) => (
        <span key={idx} style={{
          background: card.color,
          border: `1px solid ${card.border}`,
          borderRadius: '16px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          transition: 'transform 0.2s ease, filter 0.2s ease',
          cursor: 'default',
          whiteSpace: 'normal'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.filter = `drop-shadow(0 4px 12px ${card.color})`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.filter = 'none';
        }}
        >
          <span style={{ marginBottom: '1rem', padding: '0.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
            {card.icon}
          </span>
          <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', color: '#fff', fontWeight: 600 }}>{card.title}</h4>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
            {card.description}
          </p>
        </span>
      ))}
    </span>
  );
}
