'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Home, Building2, Factory, ArrowRight } from 'lucide-react';

const solutions = [
  {
    id: 'residential',
    title: 'Residential',
    description: 'Bespoke solar designs for modern homes. Achieve net-zero living without compromising on aesthetics.',
    icon: <Home size={24} />,
    color: 'var(--accent)',
    link: '/solutions/residential'
  },
  {
    id: 'commercial',
    title: 'Commercial',
    description: 'Scale your business efficiency. Reduce operational costs with high-yield industrial rooftop arrays.',
    icon: <Building2 size={24} />,
    color: 'var(--accent-orange)',
    link: '/solutions/commercial'
  },
  {
    id: 'industrial',
    title: 'Industrial',
    description: 'Heavy-duty power for manufacturing. Multi-megawatt solutions with peak shaving capabilities.',
    icon: <Factory size={24} />,
    color: '#ffffff',
    link: '/solutions/industrial'
  }
];

const Solutions = () => {
  return (
    <section id="solutions" className="section" style={{ backgroundColor: '#080808' }}>
      <div className="container flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div>
           <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 800, fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1.5rem', display: 'block' }}>Applications</span>
           <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 0.9, fontWeight: 900, textTransform: 'uppercase' }}>
             ENERGY FOR <br />
             <span style={{ color: 'rgba(255,255,255,0.1)' }}>EVERY</span> SCALE.
           </h2>
        </div>
        <p className="text-muted" style={{ maxWidth: '24rem', fontSize: '1rem', lineHeight: 1.6 }}>
          From micro-grids for penthouse apartments to multi-acre industrial farms, we engineer for the specific load.
        </p>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
        {solutions.map((sol, i) => (
          <motion.div
            key={sol.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={sol.link} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="glass-card flex flex-col" style={{ padding: '3rem', height: '100%', transition: 'all 0.4s ease' }}>
                <div style={{ width: '4rem', height: '4rem', borderRadius: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2.5rem', color: sol.color }}>
                  {sol.icon}
                </div>
                
                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>{sol.title}</h3>
                <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '2.5rem', flex: 1 }}>
                  {sol.description}
                </p>
                
                <div className="flex items-center gap-2" style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.4)' }}>
                  Explore Solution <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Solutions;
