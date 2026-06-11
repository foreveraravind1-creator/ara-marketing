"use client";

import React, { useState } from 'react';

const metrics = [
  {
    value: '85%',
    title: 'Gross Margin on Recovery',
    overview: 'By replacing expensive human labor with high-concurrency AI node farms, operational margins dramatically expand.',
    calculation: 'Formula: (Recovered Revenue - (Voice API + LLM Token Costs)) / Recovered Revenue',
    fact: 'Human billing agencies typically charge 5-9% of net collections plus human base salaries. AR Automator costs mere cents per call. For an average $150 claim denial, a 3-minute successful autonomous call costs ~$0.30 via Vapi + LLM inference, resulting in an >85% gross margin threshold.'
  },
  {
    value: '40x',
    title: 'FTE Leverage',
    overview: 'A single AR Automator instance executes the call volume of 40 full-time human billing specialists simultaneously.',
    calculation: 'Formula: (AI Concurrent Call Volume) / (Human Average Daily Output)',
    fact: 'A standard human A/R specialist physically executes about 40-50 payer calls in an 8-hour shift, mostly sitting on hold. AR Automator’s batch processing architecture initiates hundreds of concurrent outbound calls simultaneously, compressing 40 days of human labor into a single hour of execution.'
  },
  {
    value: '< 3ms',
    title: 'Decision Latency',
    overview: 'Real-time clinical and coding cross-referencing outpaces human cognitive limits during live payer negotiations.',
    calculation: 'Formula: Execution time of the `DecisionRiskEngine` and Database Validation',
    fact: 'While voice generation naturally takes ~500ms, the core "brain" of the product (the Decision Risk Engine) processes incoming payer logic, validates constraints against localized SQLite/ChromaDB instances, and outputs conversational strategy in under 3 milliseconds locally.'
  }
];

export default function FinancialImpact() {
  const [activeMetric, setActiveMetric] = useState<number | null>(null);

  return (
    <section style={{ padding: '6rem 0', background: 'rgba(59, 130, 246, 0.03)', position: 'relative' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="mkt-h2">Tangible EBITDA Expansion</h2>
          <p className="mkt-p" style={{ margin: '0 auto' }}>
            We transform healthcare administration from a sunk cost center into a profit-maximizing engine via autonomous scalability. Click any metric for calculation methodologies.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {metrics.map((metric, index) => (
            <div 
              key={index} 
              className="mkt-glass-panel mkt-animate-up" 
              style={{ 
                textAlign: 'center', 
                padding: '2.5rem', 
                cursor: 'pointer',
                animationDelay: `${index * 100}ms`
              }}
              onClick={() => setActiveMetric(index)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--mkt-glass-border)';
              }}
            >
              <div style={{ 
                fontSize: '3.5rem', 
                fontWeight: 800, 
                color: index === 0 ? '#4ade80' : index === 1 ? 'var(--mkt-accent)' : 'var(--mkt-secondary)', 
                marginBottom: '0.5rem',
                lineHeight: 1
              }}>
                {metric.value}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 600, margin: '1rem 0', color: '#fff' }}>
                {metric.title}
              </div>
              <p style={{ color: 'var(--mkt-text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                {metric.overview}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {activeMetric !== null && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(3, 7, 18, 0.8)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            animation: 'fadeUp 0.3s ease forwards'
          }}
          onClick={() => setActiveMetric(null)}
        >
          <div 
            className="mkt-glass-panel"
            style={{ 
               maxWidth: '650px', 
               cursor: 'default', 
               background: 'rgba(15, 23, 42, 0.95)',
               boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', margin: '0 0 0.5rem 0' }}>
                  {metrics[activeMetric].value} {metrics[activeMetric].title}
                </h3>
                <div style={{ 
                  color: 'var(--mkt-accent)', 
                  fontWeight: 600, 
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  background: 'rgba(6, 182, 212, 0.1)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  display: 'inline-block'
                }}>
                  {metrics[activeMetric].calculation}
                </div>
              </div>
              <button 
                onClick={() => setActiveMetric(null)}
                style={{ 
                   background: 'transparent', 
                   border: 'none', 
                   color: 'var(--mkt-text-muted)', 
                   fontSize: '2rem', 
                   cursor: 'pointer',
                   lineHeight: 1,
                   padding: 0
                }}
              >
                ×
              </button>
            </div>
            
            <div style={{ 
              background: 'rgba(255,255,255,0.03)', 
              padding: '1.5rem', 
              borderRadius: '12px',
              borderLeft: '4px solid var(--mkt-primary)'
            }}>
              <h4 style={{ color: '#fff', margin: '0 0 0.5rem 0', fontSize: '1rem' }}>Architectural Data Fact</h4>
              <p style={{ color: 'var(--mkt-text-muted)', lineHeight: 1.7, fontSize: '1.1rem', margin: 0 }}>
                {metrics[activeMetric].fact}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
