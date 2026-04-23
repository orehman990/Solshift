'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
  return (
    <section className="section" style={{ borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <FeatureCard 
            tag="Efficiency" 
            title={<>TIER-1 <br /> HARDWARE</>} 
            desc="Sourcing only the highest-rated TOPCon and HJT modules for maximum energy harvest per square meter." 
            color="var(--accent)"
          />
          <FeatureCard 
            tag="ROI" 
            title={<>FAST <br /> PAYBACK</>} 
            desc="Our systems are engineered for longevity, ensuring your investment pays for itself in record time." 
            color="var(--accent-orange)"
          />
          <FeatureCard 
            tag="Support" 
            title={<>DIGITAL <br /> SERVICE</>} 
            desc="Instant 24/7 digital monitoring and complaint resolution within 3-7 business days across Pakistan." 
            color="var(--accent)"
          />
        </div>
      </div>
    </section>
  );
};

interface FeatureCardProps {
  tag: string;
  title: React.ReactNode;
  desc: string;
  color: string;
}

const FeatureCard = ({ tag, title, desc, color }: FeatureCardProps) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col gap-6"
    >
        <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.4em', color, textTransform: 'uppercase' }}>{tag}</span>
        <h3 style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.04em' }}>{title}</h3>
        <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>{desc}</p>
    </motion.div>
);

export default Features;
