'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 100, padding: '1.5rem 5%' }}
    >
      <div className="glass-card" style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1400px', margin: '0 auto' }}>
        <div className="flex items-center" style={{ flex: 1 }}>
            <Link href="/" className="flex items-center gap-2">
            <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'linear-gradient(45deg, var(--accent), var(--accent-orange))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={16} color="#000" fill="#000" />
            </div>
            <span style={{ fontWeight: 900, fontSize: '1.25rem', letterSpacing: '-0.04em' }}>SOLSHIFT</span>
            </Link>
        </div>
        
        <div className="flex items-center gap-12" style={{ flex: 2, justifyContent: 'center' }}>
          <Link href="/#products" style={{ fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.2em' }}>Products</Link>
          <Link href="/#solutions" style={{ fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.2em' }}>Solutions</Link>
          <Link href="/#about" style={{ fontSize: '0.625rem', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.2em' }}>About</Link>
        </div>
        
        <div className="flex items-center" style={{ flex: 1, justifyContent: 'flex-end' }}>
            <Link href="/#quote" className="premium-button" style={{ padding: '0.75rem 1.5rem', fontSize: '0.625rem' }}>
            Request Quote
            </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
