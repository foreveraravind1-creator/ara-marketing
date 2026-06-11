"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from '@/components/ui/Table';

const mockClaims = [
  { id: 'CLM-88219', patient: 'J. Doe', payer: 'UHC', status: 'Processing', guardian: 'VERIFIED' },
  { id: 'CLM-88218', patient: 'M. Smith', payer: 'Aetna', status: 'Paid', guardian: 'VERIFIED' },
  { id: 'CLM-88217', patient: 'A. Johnson', payer: 'Cigna', status: 'Denied', guardian: 'VERIFIED' },
  { id: 'CLM-88216', patient: 'R. Davis', payer: 'BCBS', status: 'Error', guardian: 'FLAGGED' },
  { id: 'CLM-88215', patient: 'S. Wilson', payer: 'Medicare', status: 'Paid', guardian: 'VERIFIED' },
];

const mockFeed = [
  { time: '2 mins ago', action: 'Routed via IVR', target: 'Aetna - Appeals Dept', type: 'success' },
  { time: '14 mins ago', action: 'Intercepted Hallucination', target: 'Tax ID Mismatch', type: 'danger' },
  { time: '1 hr ago', action: 'Reconciled 835', target: 'UHC Batch #992', type: 'success' },
  { time: '2 hrs ago', action: 'Drafted Appeal', target: 'CLM-88217', type: 'warning' },
];

export default function MockUIPreview() {
  return (
    <section id="demo" style={{ padding: '8rem 0', position: 'relative' }}>
      <div className="mkt-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="mkt-animate-up">
          <h2 className="mkt-h2">See The Platform in Action</h2>
          <p className="mkt-p" style={{ margin: '0 auto' }}>
            Real-time autonomous tracking, uncompromising data integrity.
          </p>
        </div>

        <div className="mkt-glass-panel mkt-animate-up delay-200" style={{ padding: '3rem 2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
              
              {/* Callout 1 */}
              <div className="mkt-animate-up delay-300" style={{ position: 'absolute', top: '-15px', left: '-15px', background: 'linear-gradient(135deg, #3b82f6, #0ea5e9)', color: '#fff', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, boxShadow: '0 4px 12px rgba(0,0,0,0.5)', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#fff' }}>✓</span> Automated Financial Write-Backs
              </div>

              {/* Callout 2 */}
              <div className="mkt-animate-up delay-300" style={{ position: 'absolute', top: '-15px', right: '-15px', background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, boxShadow: '0 4px 12px rgba(0,0,0,0.5)', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#fff' }}>✓</span> Deep EHR Integration
              </div>

              <Card delay="0s" className="glass-card" style={{ background: 'rgba(3, 7, 18, 0.5)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <CardHeader>
                  <CardTitle>Active Claims</CardTitle>
                  <button className="mkt-btn mkt-btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>New Batch</button>
                </CardHeader>
                <CardContent style={{ padding: 0 }}>
                  <Table loading={false} empty={false} columnsCount={5} ariaLabel="Mock Claims">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Claim ID</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Payer</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Guardian</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockClaims.map((claim, idx) => (
                        <TableRow key={idx}>
                          <TableCell style={{ fontWeight: 600 }}>{claim.id}</TableCell>
                          <TableCell>{claim.patient}</TableCell>
                          <TableCell><Badge variant="neutral">{claim.payer}</Badge></TableCell>
                          <TableCell>
                            <Badge 
                              variant={claim.status === 'Paid' ? 'success' : claim.status === 'Denied' || claim.status === 'Error' ? 'danger' : 'warning'} 
                              showDot 
                              pulseDot={claim.status === 'Processing'}
                            >
                              {claim.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={claim.guardian === 'VERIFIED' ? 'success' : 'danger'} showDot>
                              {claim.guardian}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
              
              {/* Callout 3 */}
              <div className="mkt-animate-up delay-300" style={{ position: 'absolute', top: '-15px', right: '-15px', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)', color: '#fff', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, boxShadow: '0 4px 12px rgba(0,0,0,0.5)', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#fff' }}>✓</span> 100% Autonomous Voice Negotiations
              </div>

              {/* Callout 4 */}
              <div className="mkt-animate-up delay-300" style={{ position: 'absolute', bottom: '-15px', left: '-15px', background: 'linear-gradient(135deg, #f59e0b, #ea580c)', color: '#fff', padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, boxShadow: '0 4px 12px rgba(0,0,0,0.5)', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#fff' }}>✓</span> Deterministic Hallucination Hard-Gates
              </div>

              <div className="glass-card" style={{ background: 'rgba(3, 7, 18, 0.5)', border: '1px solid rgba(255, 255, 255, 0.05)', height: '100%', padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ffffff', marginBottom: '1.5rem' }}>Audit Feed</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {mockFeed.map((log, i) => (
                    <div key={i} style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
                      <div style={{ minWidth: '60px', fontSize: '0.7rem', color: 'var(--mkt-text-muted)', paddingTop: '0.2rem' }}>{log.time}</div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '0.875rem', margin: '0 0 0.4rem 0', color: '#e2e8f0' }}>
                          <span style={{ fontWeight: 600, color: 'var(--mkt-primary)' }}>{log.action}</span> {log.target}
                        </p>
                        <div className={`status-badge status-${log.type}`}>
                          {log.type.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
