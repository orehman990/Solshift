'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Reveal animation
    gsap.from('.char', {
        y: 100,
        opacity: 0,
        duration: 2,
        stagger: 0.05,
        ease: 'power4.out',
        delay: 0.5
    });
  }, []);

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block">{char === ' ' ? '\u00A0' : char}</span>
    ));
  };

  return (
    <section ref={containerRef} className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '2rem', display: 'block' }}>
            The Architecture of Light
          </span>
        </motion.div>
        
        <h1 
          className="font-black"
          style={{ 
            fontSize: 'clamp(4rem, 15vw, 12rem)', 
            lineHeight: 0.8, 
            marginBottom: '4rem',
            overflow: 'hidden'
          }}
        >
          <div style={{ overflow: 'hidden' }}>{splitText('POWER')}</div>
          <div style={{ overflow: 'hidden' }} className="text-gradient">{splitText('EVERY')}</div>
          <div style={{ overflow: 'hidden' }}>{splitText('SHIFT.')}</div>
        </h1>
        
        <div className="flex flex-col gap-8" style={{ maxWidth: '600px' }}>
          <p className="text-muted" style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
            Engineered for high-efficiency, SolShift brings top-tier solar modules and lithium storage solutions to your home. Join the sustainable luxury movement.
          </p>
          
          <div className="flex gap-6">
            <a href="#quote" className="premium-button">
              Activate <ArrowRight size={16} />
            </a>
            <a href="#products" className="glass-card" style={{ padding: '1.25rem 2.5rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              Solutions
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative Large Background Text (Kokopako) */}
      <div 
        style={{ 
            position: 'absolute', 
            bottom: '-10%', 
            right: '-5%', 
            fontSize: '30vw', 
            fontWeight: 900, 
            opacity: 0.02, 
            pointerEvents: 'none',
            zIndex: -1,
            lineHeight: 1
        }}
      >
        SOLAR
      </div>
    </section>
  );
};

export default Hero;
