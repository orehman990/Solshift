'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ResidentialSolution() {
  return (
    <main>
      <Navbar />
      
      {/* Hero Section */}
      <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', backgroundColor: '#050505' }}>
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ 
            backgroundImage: 'url(/grid-bg.png)', 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'screen'
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent)] rounded-full blur-[250px] opacity-[0.05] pointer-events-none" />
        
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '2rem', display: 'block', textAlign: 'center' }}>Home Automation & Solar</span>
            <h1 style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', lineHeight: 0.85, fontWeight: 900, textAlign: 'center', marginBottom: '3rem' }}>
              LIVING <br />
              <span className="text-gradient">OFF-GRID</span> <br />
              LUXURY.
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section" style={{ borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden', aspectRatio: '4/3', maxHeight: '500px' }}>
                <img 
                    src="/sol-residential.png" 
                    alt="Residential Solar"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
                />
            </div>
            
            <div className="flex flex-col gap-10">
                <h2 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>THE RESIDENTIAL <br /> ECOSYSTEM.</h2>
                <p className="text-muted" style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
                    Our residential solutions are designed for the high-end modern home. We don't just install panels; we design energy ecosystems that integrate with your smart home architecture.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-4">
                        <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Zap size={16} style={{ color: 'var(--accent)' }} />
                        </div>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 800 }}>Silent Backup</h4>
                        <p className="text-muted" style={{ fontSize: '0.75rem', lineHeight: 1.6 }}>Instant swap-over with zero flicker for your home office and servers.</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <ShieldCheck size={16} style={{ color: 'var(--accent)' }} />
                        </div>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 800 }}>25YR Guarantee</h4>
                        <p className="text-muted" style={{ fontSize: '0.75rem', lineHeight: 1.6 }}>Precision engineering ensures 25 years of peak performance.</p>
                    </div>
                </div>

                <a href="/#quote" className="premium-button" style={{ alignSelf: 'flex-start' }}>
                    Consult an Architect <ArrowRight size={16} />
                </a>
            </div>
        </div>
      </section>

      {/* Value Proposition/Statistics */}
      <section className="section" style={{ backgroundColor: '#080808' }}>
        <div className="container flex flex-col items-center">
            <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '4rem', color: 'rgba(255,255,255,0.2)' }}>The Return</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center" style={{ width: '100%' }}>
                <div className="flex flex-col gap-4">
                    <span style={{ fontSize: '4rem', fontWeight: 900, letterSpacing: '-0.04em' }}>0.00</span>
                    <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--accent)' }}>Grid Reliance</span>
                </div>
                <div className="flex flex-col gap-4">
                    <span style={{ fontSize: '4rem', fontWeight: 900, letterSpacing: '-0.04em' }}>4.2<span style={{ fontSize: '1.5rem', color: 'var(--muted)' }}>yrs</span></span>
                    <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--accent-orange)' }}>Avg. Payback Ratio</span>
                </div>
                <div className="flex flex-col gap-4">
                    <span style={{ fontSize: '4rem', fontWeight: 900, letterSpacing: '-0.04em' }}>+18<span style={{ fontSize: '1.5rem', color: 'var(--muted)' }}>%</span></span>
                    <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--accent)' }}>Property Appreciation</span>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
