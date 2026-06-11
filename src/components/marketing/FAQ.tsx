"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "How do you prevent the AI from hallucinating during a live call with a payer?",
    answer: "We utilize a dual-layer approach. The QA Call Auditor statically validates all NPIs and Tax IDs before a call is ever placed. It audits the proposed calling script against the claim history, ensuring absolute factual accuracy and HIPAA compliance before handing off to the Voice agent."
  },
  {
    question: "Does it work with our existing EHR?",
    answer: "Yes. Our Ingestion modules are designed to connect seamlessly from major EHRs and clearinghouses without requiring complex, multi-month IT integration projects."
  },
  {
    question: "Are patient details sent to external AI providers?",
    answer: "No. The system operates using localized LLM models for internal note parsing, ensuring sensitive PHI never leaves our secure, HIPAA-compliant environment."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" style={{ padding: '8rem 0' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="mkt-animate-up">
          <h2 className="mkt-h2">Frequently Asked Questions</h2>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="mkt-glass-panel mkt-animate-up"
              style={{ padding: '0', transition: 'all 0.3s ease', animationDelay: `${index * 100}ms` }}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                style={{ 
                  width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                  padding: '1.5rem 2rem', background: 'transparent', border: 'none', 
                  color: '#fff', fontSize: '1.1rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left' 
                }}
              >
                {faq.question}
                {openIndex === index ? <ChevronUp size={24} color="var(--mkt-primary)" /> : <ChevronDown size={24} color="var(--mkt-text-muted)" />}
              </button>
              <div 
                style={{ 
                  maxHeight: openIndex === index ? '500px' : '0', 
                  overflow: 'hidden', 
                  transition: 'max-height 0.3s ease',
                  padding: openIndex === index ? '0 2rem 1.5rem 2rem' : '0 2rem',
                  color: 'var(--mkt-text-muted)',
                  lineHeight: 1.6
                }}
              >
                <p style={{ margin: 0 }}>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
