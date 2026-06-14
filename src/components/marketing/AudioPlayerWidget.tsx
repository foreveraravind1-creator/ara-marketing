'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

interface AudioPlayerWidgetProps {
  audioSrc?: string;
}

const transcriptLines = [
  { time: 0, text: "System: Authenticating with UHC Provider Portal..." },
  { time: 1500, speaker: "AI", text: "Hello, I am calling from AR Automator regarding a denied claim for patient John Doe." },
  { time: 3500, speaker: "Carrier", text: "Please enter the provider NPI number." },
  { time: 5000, speaker: "AI", text: "[DTMF Tones] 1-2-3-4-5-6-7-8-9-0" },
  { time: 6500, speaker: "Carrier", text: "Thank you. I see the claim was denied for missing modifier 25." },
  { time: 8500, speaker: "AI", text: "That is incorrect. The medical records transmitted on October 12th clearly establish significant, separately identifiable evaluation." },
  { time: 11500, speaker: "Carrier", text: "Reviewing... Ah, I see it now. I will reprocess this claim for payment." },
  { time: 14000, text: "System: Claim status updated to REPROCESSED. Expected recovery: $245.00." }
];

export default function AudioPlayerWidget({ audioSrc }: AudioPlayerWidgetProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState<number>(-1);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Simulated playback time for the mockup
  const [playbackTime, setPlaybackTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      if (audioRef.current && audioSrc) {
        audioRef.current.play().catch(e => console.log("Audio play error", e));
      }
      
      const startTime = Date.now() - playbackTime;
      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        setPlaybackTime(elapsed);
        
        // Find the active transcript line
        const currentLineIndex = [...transcriptLines].reverse().findIndex(line => elapsed >= line.time);
        if (currentLineIndex !== -1) {
          setActiveLine(transcriptLines.length - 1 - currentLineIndex);
        }
        
        // Reset if we reach the end of the simulation (16s)
        if (elapsed > 16000 && !audioSrc) {
          setIsPlaying(false);
          setPlaybackTime(0);
          setActiveLine(-1);
        }
      }, 100);
    } else {
      if (audioRef.current && audioSrc) {
        audioRef.current.pause();
      }
    }
    
    return () => clearInterval(interval);
  }, [isPlaying, playbackTime, audioSrc]);

  const togglePlay = () => {
    if (playbackTime > 16000 && !audioSrc) {
      setPlaybackTime(0);
      setActiveLine(-1);
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="mkt-glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '500px', margin: '0 auto', background: 'rgba(15, 23, 42, 0.7)' }}>
      {audioSrc && <audio ref={audioRef} src={audioSrc} onEnded={() => setIsPlaying(false)} />}
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--mkt-glass-border)', paddingBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={togglePlay}
            style={{
              width: '48px', height: '48px', borderRadius: '50%',
              background: 'var(--mkt-primary)', border: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', cursor: 'pointer',
              boxShadow: isPlaying ? '0 0 20px rgba(59, 130, 246, 0.6)' : '0 0 10px rgba(59, 130, 246, 0.3)',
              transition: 'all 0.3s ease'
            }}
          >
            {isPlaying ? <Pause fill="white" size={20} /> : <Play fill="white" size={20} style={{ marginLeft: '4px' }} />}
          </button>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--mkt-accent)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '0.2rem' }}>
              Gold Standard Call
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff' }}>
              UHC Denial Resolution
            </div>
          </div>
        </div>
        <Volume2 color="var(--mkt-text-muted)" size={20} />
      </div>

      {/* Animated Waveform */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', height: '40px', justifyContent: 'center' }}>
        {[...Array(24)].map((_, i) => (
          <div 
            key={i} 
            className={`wave-bar ${isPlaying ? 'playing' : ''}`}
            style={{
              width: '4px',
              backgroundColor: isPlaying ? 'var(--mkt-primary)' : 'rgba(255,255,255,0.2)',
              borderRadius: '2px',
              animationDelay: isPlaying ? `${Math.random() * 0.5}s` : '0s',
              height: isPlaying ? '100%' : '10px',
              transition: 'height 0.3s ease, background-color 0.3s ease'
            }}
          />
        ))}
      </div>

      {/* Live Transcript Box */}
      <div style={{ 
        background: 'rgba(0,0,0,0.4)', 
        borderRadius: '12px', 
        padding: '1rem', 
        height: '140px', 
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        border: '1px solid rgba(255,255,255,0.05)'
      }}>
        {activeLine === -1 && (
          <div style={{ color: 'var(--mkt-text-muted)', fontSize: '0.9rem', fontStyle: 'italic', textAlign: 'center', marginTop: 'auto', marginBottom: 'auto' }}>
            Click Play to intercept a live AI negotiation...
          </div>
        )}
        
        {transcriptLines.map((line, idx) => (
          idx <= activeLine && (
            <div key={idx} style={{ 
              fontSize: '0.9rem', 
              animation: 'fadeUp 0.3s ease-out forwards',
              opacity: 0,
              transform: 'translateY(10px)'
            }}>
              {line.speaker ? (
                <span>
                  <strong style={{ color: line.speaker === 'AI' ? '#38bdf8' : '#a78bfa' }}>
                    {line.speaker}:
                  </strong> <span style={{ color: '#e2e8f0' }}>{line.text}</span>
                </span>
              ) : (
                <span style={{ color: '#10b981', fontFamily: 'monospace' }}>{line.text}</span>
              )}
            </div>
          )
        ))}
      </div>
    </div>
  );
}
