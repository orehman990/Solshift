'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const QuotationForm = () => {
  return (
    <section id="quote" className="section" style={{ backgroundColor: '#000' }}>
      <div className="container">
        <div className="glass-card" style={{ padding: '5rem' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '2rem', display: 'block' }}>Get Started</span>
              <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1, marginBottom: '2rem' }}>
                START YOUR <br />
                <span className="text-gradient">SOLAR SHIFT.</span>
              </h2>
              <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: 1.6 }}>
                Fill the brief below for a tailored energy roadmap. Our architects will contact you within 24 hours.
              </p>
            </div>

            <form className="flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.1em' }}>Full Name</label>
                  <input type="text" placeholder="John Doe" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.25rem', borderRadius: '12px', color: 'white', outline: 'none' }} />
                </div>
                <div className="flex flex-col gap-2">
                  <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.1em' }}>Email Address</label>
                  <input type="email" placeholder="john@example.com" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.25rem', borderRadius: '12px', color: 'white', outline: 'none' }} />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.1em' }}>Project Type</label>
                <select style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.25rem', borderRadius: '12px', color: 'white', outline: 'none' }}>
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Industrial</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.1em' }}>Message</label>
                <textarea rows={4} placeholder="Tell us about your roof space..." style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.25rem', borderRadius: '12px', color: 'white', outline: 'none', resize: 'none' }}></textarea>
              </div>

              <button className="premium-button" style={{ width: '100%', justifyContent: 'center' }}>
                Secure Consultation <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuotationForm;
