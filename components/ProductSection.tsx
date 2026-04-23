'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { products, Product } from '@/constants/products';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ProductSection = () => {
  // Group products by category
  const categories = [
    { id: 'panel', title: 'Solar Modules' },
    { id: 'battery', title: 'Lithium Storage' },
    { id: 'inverter', title: 'Hybrid Inverters' }
  ];

  const getProductsByCategory = (cat: string) => products.filter(p => p.category === cat);

  return (
    <section id="products" className="section" style={{ backgroundColor: '#050505' }}>
      <div className="container">
        <div className="flex flex-col gap-12" style={{ marginBottom: '8rem' }}>
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 0.9, fontWeight: 900, marginBottom: '2rem' }}
            >
                PRECISION <br />
                <span className="text-gradient">HARDWARE.</span>
            </motion.h2>
            <p className="text-muted" style={{ maxWidth: '32rem', fontSize: '1.125rem', lineHeight: 1.6 }}>
                Modular energy blocks designed for high-end architectural integration. Scroll to explore the SolShift lineup.
            </p>
        </div>

        <div className="flex flex-col gap-24">
            {categories.map((cat) => (
                <div key={cat.id} className="category-row" style={{ position: 'relative' }}>
                    <div className="flex justify-between items-end" style={{ marginBottom: '2rem', paddingRight: '5%' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, textTransform: 'uppercase' }}>{cat.title}</h3>
                        <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.2)' }}>
                            {getProductsByCategory(cat.id).length} Variants
                        </span>
                    </div>

                    <div style={{ position: 'relative' }}>
                        {/* Gradient Fade Overlays */}
                        <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '50px', background: 'linear-gradient(to right, #050505, transparent)', zIndex: 5, pointerEvents: 'none' }} />
                        <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '100px', background: 'linear-gradient(to left, #050505, transparent)', zIndex: 5, pointerEvents: 'none' }} />

                        <div className="scroll-container" style={{ 
                            display: 'flex', 
                            gap: '1.5rem', 
                            overflowX: 'auto', 
                            padding: '0 2rem 3rem 2rem',
                            scrollSnapType: 'x mandatory',
                            scrollbarWidth: 'none',
                        }}>
                            {getProductsByCategory(cat.id).map((product) => (
                                <div key={product.id} style={{ minWidth: '340px', flexShrink: 0, scrollSnapAlign: 'center' }}>
                                    <ProductCard product={product} />
                                </div>
                            ))}
                            <div style={{ minWidth: '10vw', flexShrink: 0 }} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
