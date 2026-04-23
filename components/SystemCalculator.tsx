'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Sun, Battery, Settings, Info, Calculator, Wallet, TrendingUp } from 'lucide-react';

const SystemCalculator = () => {
  const [bill, setBill] = useState(25000);
  const [tariff, setTariff] = useState(35);
  const [phase, setPhase] = useState('Single Phase');

  const [results, setResults] = useState({
    systemSize: 0,
    monthlyUnits: 0,
    panels: 0,
    cost: 0,
    monthlySavings: 0,
    annualSavings: 0
  });

  useEffect(() => {
    const monthlyUnits = bill / tariff;
    const dailyUnits = monthlyUnits / 30;
    const systemSize = dailyUnits / 4; // 4 hours peak sun
    const panels = Math.ceil((systemSize * 1000) / 550);
    const cost = systemSize * 155000; // Average PKR per kW
    const monthlySavings = bill;
    const annualSavings = monthlySavings * 12;

    setResults({
      systemSize: parseFloat(systemSize.toFixed(1)),
      monthlyUnits: Math.round(monthlyUnits),
      panels,
      cost: Math.round(cost),
      monthlySavings: Math.round(monthlySavings),
      annualSavings: Math.round(annualSavings)
    });
  }, [bill, tariff]);

  return (
    <section id="calculator" className="section" style={{ backgroundColor: '#050505' }}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '10px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1.5rem', display: 'block' }}>Configurator v2.0</span>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', lineHeight: 0.9, fontWeight: 900, marginBottom: '2.5rem' }}>
              SOLAR <br />
              <span style={{ color: 'var(--accent)' }}>CALCULATOR.</span>
            </h2>
            <p className="text-muted" style={{ fontSize: '1.125rem', marginBottom: '3rem', maxWidth: '28rem' }}>
                Use our precision calculator optimized for the Pakistan energy market to see your potential shift.
            </p>

            <div className="glass-card" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>Monthly Electricity Bill (Rs.)</label>
                <div style={{ position: 'relative' }}>
                    <input 
                        type="number" 
                        value={bill} 
                        onChange={(e) => setBill(parseInt(e.target.value) || 0)}
                        style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.25rem', borderRadius: '12px', fontSize: '1.5rem', fontWeight: 900, color: 'var(--accent)' }}
                    />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)' }}>Tariff Rate (Rs./Unit)</label>
                    <span style={{ fontSize: '1rem', fontWeight: 900, color: 'white' }}>{tariff} Rs.</span>
                </div>
                <input 
                    type="range" 
                    min="10" 
                    max="60" 
                    value={tariff} 
                    onChange={(e) => setTariff(parseInt(e.target.value))}
                    style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--accent)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>Connection Type</label>
                <select 
                    value={phase}
                    onChange={(e) => setPhase(e.target.value)}
                    style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '12px', color: 'white', fontWeight: 700 }}
                >
                    <option>Single Phase</option>
                    <option>Three Phase</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="glass-card" style={{ padding: '2.5rem', border: '1px solid var(--accent)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, marginBottom: '2rem', textTransform: 'uppercase', color: 'white' }}>Estimated Output</h3>
                
                <div className="flex flex-col gap-6">
                    <OutputRow label="Rec. System Size" value={`${results.systemSize} kW`} />
                    <OutputRow label="Monthly Consumption" value={`${results.monthlyUnits} Units`} />
                    <OutputRow label="Panels Required" value={`${results.panels} Units`} />
                    <OutputRow label="Estimated System Cost" value={`Rs. ${results.cost.toLocaleString()}`} isHighlight />
                    <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', margin: '0.5rem 0' }} />
                    <OutputRow label="Monthly Savings" value={`Rs. ${results.monthlySavings.toLocaleString()}`} color="var(--accent)" />
                    <OutputRow label="Annual Savings" value={`Rs. ${results.annualSavings.toLocaleString()}`} color="var(--accent)" />
                </div>

                <div className="mt-10 flex items-center gap-4 p-5 rounded-xl bg-white/5 border border-white/10">
                    <div style={{ padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--accent)', color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Zap size={18} />
                    </div>
                    <div>
                        <p style={{ fontSize: '9px', fontWeight: 800, textTransform: 'uppercase', opacity: 0.4, letterSpacing: '0.1em' }}>Investment Return</p>
                        <p style={{ fontSize: '13px', fontWeight: 800, color: 'white' }}>Approx. 2.5 - 3 Years</p>
                    </div>
                </div>
            </div>
            
            <div className="glass-card flex flex-col justify-center" style={{ padding: '2rem', borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.1)', backgroundColor: 'transparent' }}>
                <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
                    <Info size={16} className="text-muted" />
                    <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)' }}>Next Step</span>
                </div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: 'white', marginBottom: '1rem' }}>Ready to activate?</h4>
                <a href="/#quote" style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                    Request Full Manual →
                </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const OutputRow = ({ label, value, isHighlight, color }: any) => (
    <div className="flex justify-between items-center">
        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{label}</span>
        <span style={{ fontSize: isHighlight ? '1.5rem' : '1.125rem', fontWeight: 900, color: color || (isHighlight ? 'var(--accent)' : 'white') }}>{value}</span>
    </div>
);

export default SystemCalculator;
