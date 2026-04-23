'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Battery, LineChart } from 'lucide-react';

export default function CommercialSolution() {
  return (
    <main>
      <Navbar />
      
      <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', backgroundColor: '#080808' }}>
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ 
            backgroundImage: 'url(/grid-bg.png)', 
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'screen'
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ff7e00] rounded-full blur-[250px] opacity-[0.05] pointer-events-none" />
        
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span style={{ color: 'var(--accent-orange)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '2rem', display: 'block', textAlign: 'center' }}>Operational Excellence</span>
            <h1 style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', lineHeight: 0.85, fontWeight: 900, textAlign: 'center', textTransform: 'uppercase' }}>
              POWERING <br />
              <span className="text-gradient">COMMERCE.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--glass-border)' }}>
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="flex flex-col gap-10">
                <h2 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>REDUCE OPEX <br /> THROUGH ENERGY.</h2>
                <p className="text-muted" style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
                    Commercial solar is no longer a "green" initiative—it's a financial necessity. We help businesses lock in their energy costs for the next three decades.
                </p>
                
                <div className="flex flex-col gap-8">
                    <div className="glass-card flex gap-6" style={{ padding: '2rem' }}>
                        <div style={{ width: '3rem', height: '3rem', flexShrink: 0, borderRadius: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Battery size={20} style={{ color: 'var(--accent-orange)' }} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '0.875rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Peak Shaving</h4>
                            <p className="text-muted" style={{ fontSize: '0.75rem', lineHeight: 1.6 }}>Automatically discharge batteries during expensive peak-demand hours.</p>
                        </div>
                    </div>
                    <div className="glass-card flex gap-6" style={{ padding: '2rem' }}>
                        <div style={{ width: '3rem', height: '3rem', flexShrink: 0, borderRadius: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <LineChart size={20} style={{ color: 'var(--accent-orange)' }} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '0.875rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Tax Depreciation</h4>
                            <p className="text-muted" style={{ fontSize: '0.75rem', lineHeight: 1.6 }}>Leverage accelerated depreciation and government subsidies (like PM Surya Ghar).</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: 0, overflow: 'hidden', aspectRatio: '4/3', maxHeight: '500px' }}>
                <img 
                    src="/sol-commercial.png" 
                    alt="Commercial Solar"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
                />
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
