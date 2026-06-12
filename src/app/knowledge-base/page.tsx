import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Server, Database, Code, BookOpen, Activity, Network } from 'lucide-react';
import TopNav from '@/components/marketing/TopNav';
import '@/app/marketing.css';

const CATEGORIES = [
  {
    id: 'architecture',
    title: 'Architecture & Infrastructure',
    icon: <Server size={20} color="#60a5fa" />,
    docs: ['01-business-overview', '03-core-architecture', '04-satellite-microservices', '05-data-architecture', '09-devops-deployment']
  },
  {
    id: 'integration',
    title: 'Integration & APIs',
    icon: <Code size={20} color="#34d399" />,
    docs: ['07-api-reference', '02-user-guide-dashboard']
  },
  {
    id: 'security',
    title: 'Security & Privacy',
    icon: <ShieldCheck size={20} color="#f87171" />,
    docs: ['08-security-compliance']
  }
];

const DOC_METADATA: Record<string, { title: string, desc: string, icon: any, image: string }> = {
  '01-business-overview': { 
    title: 'Business Overview', 
    desc: 'Slash cost-per-call from $25 to <$0.50 and resolve denied claims within 1 hour.', 
    icon: <BookOpen size={20} color="#60a5fa" />,
    image: '/trust-center/tc_overview_1781259716234.png'
  },
  '03-core-architecture': { 
    title: 'Core Architecture', 
    desc: 'The intelligent orchestration engine routing 80% of claims without human touch.', 
    icon: <Server size={20} color="#60a5fa" />,
    image: '/trust-center/tc_architecture_1781259729068.png'
  },
  '04-satellite-microservices': { 
    title: 'Satellite Microservices', 
    desc: 'Plug-and-play modules for automated EDI healing and QA call auditing.', 
    icon: <Network size={20} color="#60a5fa" />,
    image: '/trust-center/tc_microservices_1781259745010.png'
  },
  '05-data-architecture': { 
    title: 'Data Architecture', 
    desc: 'Self-learning memory core that permanently remembers payer-specific denial rules.', 
    icon: <Database size={20} color="#60a5fa" />,
    image: '/trust-center/tc_data_1781259759424.png'
  },
  '09-devops-deployment': { 
    title: 'DevOps & Deployment', 
    desc: 'Lightning-fast, resilient enterprise deployment pipelines achieving 99.9% uptime.', 
    icon: <Activity size={20} color="#60a5fa" />,
    image: '/trust-center/tc_devops_1781259771758.png'
  },
  '07-api-reference': { 
    title: 'API Reference', 
    desc: 'Seamlessly integrate into any existing EHR system without expensive IT overhauls.', 
    icon: <Code size={20} color="#34d399" />,
    image: '/trust-center/tc_api_1781259784807.png'
  },
  '02-user-guide-dashboard': { 
    title: 'Manager Dashboard', 
    desc: 'Total human-in-the-loop oversight and control over autonomous AI agents.', 
    icon: <BookOpen size={20} color="#34d399" />,
    image: '/trust-center/tc_dashboard_1781259796492.png'
  },
  '08-security-compliance': { 
    title: 'Security & Compliance', 
    desc: 'Absolute zero-trust architecture, strict HIPAA compliance, and PHI data masking.', 
    icon: <ShieldCheck size={20} color="#f87171" />,
    image: '/trust-center/tc_security_1781259809984.png'
  }
};

export default async function KnowledgeBasePage() {
  const docsDir = path.join(process.cwd(), 'src/content/docs');
  
  let files: string[] = [];
  try {
    files = fs.readdirSync(docsDir).filter(file => file.endsWith('.md'));
  } catch (err) {
    console.error("Error reading docs directory", err);
  }

  // Ensure all files exist before rendering
  const availableDocs = new Set(files.map(f => f.replace('.md', '')));

  return (
    <main className="marketing-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopNav />
      <section style={{ paddingTop: '80px', paddingBottom: '80px', flex: 1 }}>
        <div className="mkt-container">
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            
            {/* Hero Image Section */}
            <div style={{
              width: '100%',
              height: '300px',
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              marginBottom: '4rem',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
            }}>
              <Image 
                src="/trust_hero.png"
                alt="Zero Trust Architecture"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(to right, rgba(3,7,18,0.9) 0%, rgba(3,7,18,0.2) 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '3rem'
              }}>
                <span style={{ 
                  display: 'inline-block',
                  padding: '6px 16px', 
                  borderRadius: '20px', 
                  background: 'rgba(59, 130, 246, 0.15)',
                  color: '#60a5fa',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  width: 'fit-content'
                }}>
                  Trust Center
                </span>
                <h1 className="mkt-h1" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
                  Architecture & Security
                </h1>
                <p className="mkt-p" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', maxWidth: '600px' }}>
                  Explore the technical foundation, API contracts, and strict HIPAA compliance protocols behind our air-gapped Enterprise RCM platform.
                </p>
              </div>
            </div>

            {/* Categorized Document Grids */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
              {CATEGORIES.map(category => (
                <div key={category.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--mkt-glass-border)', paddingBottom: '0.75rem' }}>
                    {category.icon}
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: '#fff' }}>{category.title}</h2>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {category.docs.filter(slug => availableDocs.has(slug)).map(slug => {
                      const meta = DOC_METADATA[slug] || { title: slug, desc: 'Read documentation.', icon: <BookOpen size={24} color="#60a5fa" />, image: '' };
                      return (
                        <Link 
                          key={slug} 
                          href={`/knowledge-base/${slug}`}
                          className="tc-card"
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            background: 'var(--mkt-glass-bg)',
                            border: '1px solid var(--mkt-glass-border)',
                            borderRadius: '16px',
                            textDecoration: 'none',
                            color: 'white',
                            overflow: 'hidden',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            position: 'relative'
                          }}
                        >
                          <style>{`
                            .tc-card:hover {
                              transform: translateY(-5px);
                              border-color: rgba(59, 130, 246, 0.4);
                              box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                            }
                            .tc-card:hover .tc-img {
                              transform: scale(1.05);
                            }
                          `}</style>
                          {meta.image && (
                            <div style={{ width: '100%', height: '180px', position: 'relative', overflow: 'hidden' }}>
                              <Image 
                                src={meta.image} 
                                alt={meta.title} 
                                fill 
                                style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                                className="tc-img"
                              />
                              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,7,18,1), transparent)' }}></div>
                            </div>
                          )}
                          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: meta.image ? '-40px' : '0', position: 'relative', zIndex: 10 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div style={{ 
                                padding: '0.6rem', 
                                background: '#0B1121', 
                                borderRadius: '12px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                              }}>
                                {meta.icon}
                              </div>
                              <h3 style={{ fontSize: '1.15rem', fontWeight: 600, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>{meta.title}</h3>
                            </div>
                            <p style={{ color: 'var(--mkt-text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                              {meta.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--mkt-glass-border)', textAlign: 'center' }}>
        <p style={{ color: 'var(--mkt-text-muted)' }}>
          © 2026 AR Automator Enterprise. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
