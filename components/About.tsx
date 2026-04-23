'use client';

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: '#000', overflow: 'hidden' }}>
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '2rem', display: 'block' }}>Since 2026</span>
          <h2 style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', lineHeight: 0.9, fontWeight: 900, textTransform: 'uppercase', marginBottom: '3rem' }}>
            Powering <br />
            <span style={{ color: 'var(--accent)' }}>Pakistan</span> with <br />
            <span style={{ color: 'var(--accent-orange)' }}>Precision.</span>
          </h2>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.2 }}
           style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '3rem' }}
        >
          <p className="text-muted" style={{ fontSize: '1.25rem', lineHeight: 1.6, fontWeight: 500 }}>
            Powering Pakistan with reliable solar solutions, we are proud to be leading importers in the industry. Known for offering some of the best prices in the market, our products are engineered with precision to ensure maximum efficiency and durability. We are committed to delivering high-quality solar systems backed by guaranteed workmanship, helping homes and businesses transition to clean, dependable energy with confidence.
          </p>
          
          <div className="flex gap-12 mt-12">
            <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--accent)' }}>100+</div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.2em', opacity: 0.4 }}>Mega Watts Placed</span>
            </div>
            <div>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--accent-orange)' }}>5k+</div>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.2em', opacity: 0.4 }}>Satisfied Clients</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
