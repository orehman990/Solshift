'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Product } from '@/constants/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="glass-card flex flex-col"
      style={{ padding: 0, overflow: 'hidden' }}
    >
      <div style={{ position: 'relative', aspectRatio: '3/2', overflow: 'hidden', backgroundColor: '#111', maxHeight: '300px' }}>
        <img 
          src={product.image} 
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
        />
        <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
            <span style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)', padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '10px', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid rgba(255,255,255,0.1)' }}>
                {product.category}
            </span>
        </div>
      </div>
      
      <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
            {product.name}
        </h3>
        <p className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
            Starting from <span style={{ color: 'white' }}>{product.price}</span>
        </p>
        
        <p className="text-muted" style={{ fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '2rem' }}>
            {product.description}
        </p>
        
        <ul style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyle: 'none', padding: 0 }}>
            {product.specs.map((spec, i) => (
                <li key={i} style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.6)' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--accent)' }} />
                    {spec}
                </li>
            ))}
        </ul>
        
        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <a href="/#quote" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none', color: 'inherit' }}>
                <span style={{ fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Request Specification</span>
                <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Plus size={14} />
                </div>
            </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
