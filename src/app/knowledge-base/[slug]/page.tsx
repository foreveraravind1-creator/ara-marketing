import React from 'react';
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import TopNav from '@/components/marketing/TopNav';
import MermaidDiagram from '@/components/marketing/MermaidDiagram';
import BenefitCards from '@/components/marketing/BenefitCards';
import '@/app/marketing.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function KnowledgeBaseDoc({ params }: Props) {
  const { slug } = await params;
  
  const docsDir = path.join(process.cwd(), 'src/content/docs');
  const filePath = path.join(docsDir, `${slug}.md`);

  let content = '';
  try {
    if (!fs.existsSync(filePath)) {
      notFound();
    }
    content = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    console.error("Error reading doc", err);
    notFound();
  }

  const title = slug
    .replace(/^\d+-/, '')
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <main className="marketing-page" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopNav />
      
      <section style={{ paddingTop: '120px', paddingBottom: '80px', flex: 1 }}>
        <div className="mkt-container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ marginBottom: '2rem' }}>
              <Link 
                href="/knowledge-base"
                style={{ 
                  color: 'var(--mkt-accent)', 
                  textDecoration: 'none', 
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                ← Back to Knowledge Base
              </Link>
            </div>
            
            <article className="kb-article-container">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({node, ...props}) => <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }} {...props} />,
                  h2: ({node, ...props}) => <h2 style={{ fontSize: '1.6rem', fontWeight: 600, color: '#fff', marginTop: '2rem', marginBottom: '1rem' }} {...props} />,
                  h3: ({node, ...props}) => <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#e2e8f0', marginTop: '1.5rem', marginBottom: '0.75rem' }} {...props} />,
                  p: ({node, ...props}) => <p style={{ marginBottom: '1.2rem' }} {...props} />,
                  ul: ({node, ...props}) => <ul style={{ marginBottom: '1.2rem', paddingLeft: '1.5rem', listStyleType: 'disc' }} {...props} />,
                  ol: ({node, ...props}) => <ol style={{ marginBottom: '1.2rem', paddingLeft: '1.5rem', listStyleType: 'decimal' }} {...props} />,
                  li: ({node, ...props}) => <li style={{ marginBottom: '0.5rem' }} {...props} />,
                  img: ({node, ...props}) => <img style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--mkt-glass-border)', marginTop: '1rem' }} {...props} />,
                  code: ({node, inline, className, children, ...props}: any) => {
                    const match = /language-(\w+)/.exec(className || '');
                    if (!inline && match && match[1] === 'mermaid') {
                      return <MermaidDiagram chart={String(children).replace(/\n$/, '')} />;
                    }
                    if (!inline && match && match[1] === 'benefits') {
                      return <BenefitCards />;
                    }
                    return inline 
                      ? <code style={{ background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.9em', color: '#60a5fa' }} {...props}>{children}</code>
                      : <code className={className} {...props}>{children}</code>;
                  },
                  pre: ({node, ...props}) => <pre style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '8px', overflowX: 'auto', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.05)' }} {...props} />,
                  blockquote: ({node, ...props}) => <blockquote style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1rem', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', marginBottom: '1.5rem' }} {...props} />,
                  a: ({node, ...props}) => <a style={{ color: '#60a5fa', textDecoration: 'underline' }} {...props} />
                }}
              >
                {content}
              </ReactMarkdown>
            </article>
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

// Generate static params for all docs to optimize build and routing
export async function generateStaticParams() {
  const docsDir = path.join(process.cwd(), 'src/content/docs');
  let files: string[] = [];
  try {
    if (fs.existsSync(docsDir)) {
      files = fs.readdirSync(docsDir).filter(file => file.endsWith('.md'));
    }
  } catch (err) {
    console.error("Error reading docs for static params", err);
  }

  return files.map(filename => ({
    slug: filename.replace('.md', ''),
  }));
}
