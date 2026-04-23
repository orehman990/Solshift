'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

export default function IndustrialSolution() {
  return (
    <main>
      <Navbar />
      
      <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', backgroundColor: '#000' }}>
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ 
            backgroundImage: 'url(/grid-bg.png)', 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'screen'
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white rounded-full blur-[300px] opacity-[0.03] pointer-events-none" />
        
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span style={{ color: 'white', opacity: 0.6, fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '2rem', display: 'block', textAlign: 'center' }}>Megawatt Scale Infrastructure</span>
            <h1 style={{ fontSize: 'clamp(3.5rem, 10vw, 10rem)', lineHeight: 0.8, fontWeight: 900, textAlign: 'center', textTransform: 'uppercase' }}>
              GRID <br />
              INDEPENDENCE.
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--glass-border)' }}>
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
             <div className="glass-card md:order-2" style={{ padding: 0, overflow: 'hidden', aspectRatio: '16/9', maxHeight: '500px' }}>
                <img 
                    src="/sol-industrial.png" 
                    alt="Industrial Solar"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
                />
            </div>

            <div className="flex flex-col gap-10 md:order-1">
                <h2 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>INDUSTRIAL SCALE <br /> REDEFINED.</h2>
                <p className="text-muted" style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
                    Our multi-megawatt solutions are engineered for heavy industry. From steel plants to data centers, we provide the steady, high-current flow required for continuous production cycles.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glass-card flex flex-col gap-2" style={{ padding: '2rem' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900 }}>50<span style={{ fontSize: '1.25rem', color: 'var(--muted)' }}>MW+</span></div>
                        <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--muted)' }}>Scalability Range</span>
                    </div>
                    <div className="glass-card flex flex-col gap-2" style={{ padding: '2rem' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: 900 }}>99<span style={{ fontSize: '1.25rem', color: 'var(--muted)' }}>.9%</span></div>
                        <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--muted)' }}>Uptime Promise</span>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4" style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent)' }} />
                        Open Access Monitoring
                    </div>
                    <div className="flex items-center gap-4" style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent)' }} />
                        Battery Energy Storage BESS
                    </div>
                    <div className="flex items-center gap-4" style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent)' }} />
                        Custom Captive Plant Design
                    </div>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
