'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Phone, Mail } from 'lucide-react';
import { InstagramIcon, TwitterIcon, LinkedInIcon } from './Icons';

const Footer = () => {
  return (
    <footer className="section" style={{ paddingBottom: '3rem', backgroundColor: '#000' }}>
        <div className="container">
            {/* Footer Top */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20" style={{ marginBottom: '8rem' }}>
                <div>
                    <h2 style={{ fontSize: '3.5rem', fontWeight: 900, lineHeight: 1, marginBottom: '2.5rem' }}>LET'S BUILD <br /> A CLEANER <br /> HORIZON.</h2>
                    <div className="flex gap-6">
                        <a href="#" className="glass-card" style={{ padding: '1rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <TwitterIcon size={18} />
                        </a>
                        <a href="#" className="glass-card" style={{ padding: '1rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <LinkedInIcon size={18} />
                        </a>
                        <a href="#" className="glass-card" style={{ padding: '1rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <InstagramIcon size={18} />
                        </a>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
                    <div className="flex flex-col gap-6">
                        <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#f4ff00' }}>Navigation</span>
                        <a href="/#products" style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Products</a>
                        <a href="/#solutions" style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Solutions</a>
                        <a href="/#about" style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>About</a>
                    </div>
                    <div className="flex flex-col gap-6">
                        <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#ff7e00' }}>Legal</span>
                        <a href="/#privacy" style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Privacy</a>
                        <a href="/#terms" style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Terms</a>
                    </div>
                    <div className="flex flex-col gap-6">
                        <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.4)' }}>Contact Us</span>
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col">
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'white' }}>Muhammad Osama Rehman</span>
                                <a href="tel:+923325069997" style={{ fontSize: '0.75rem', color: '#f4ff00', textDecoration: 'none' }}>+92 332 5069997</a>
                            </div>
                            <div className="flex flex-col">
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'white' }}>Rana Ahmed</span>
                                <a href="tel:+923029309083" style={{ fontSize: '0.75rem', color: '#ff7e00', textDecoration: 'none' }}>+92 302 9309083</a>
                            </div>
                            <div className="flex flex-col mt-2">
                                <span style={{ fontSize: '10px', fontWeight: 800, opacity: 0.4, textTransform: 'uppercase' }}>Email</span>
                                <a href="mailto:solshift@example.com" style={{ fontSize: '0.75rem', color: 'white', textDecoration: 'none' }}>solshift@example.com</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Big Branding Text (Kokopako Style) */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '3rem', position: 'relative' }}>
                <motion.div 
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 0.1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ fontSize: '18vw', fontWeight: 900, lineHeight: 0.8, textAlign: 'center', userSelect: 'none', letterSpacing: '-0.04em' }}
                >
                    SOLSHIFT
                </motion.div>
                
                {/* Copyright Info */}
                <div className="flex flex-col md:flex-row justify-between items-center" style={{ marginTop: '3rem', gap: '1.5rem', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)' }}>
                    <span>© 2026 SolShift Digital Studio | Pakistan</span>
                    <div className="flex gap-8">
                        <a href="#" className="flex items-center gap-1" style={{ transition: 'color 0.3s' }}>Powered by Vibe Coders <ArrowUpRight size={10} /></a>
                        <span>Engineered with precision</span>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footer;
