'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import GlassCard from './GlassCard';
import TabContent from './TabContent';
import { TAB_CONFIGS } from '@/lib/tabConfig';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const updateIndicator = useCallback(() => {
    const el = tabRefs.current[activeTab];
    if (el) {
      const parent = el.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        setIndicator({
          left: elRect.left - parentRect.left,
          width: elRect.width,
        });
      }
    }
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  return (
    <div className="min-h-screen py-8 px-4 fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold gradient-text mb-2">Analytics Dashboard</h1>
          <p className="text-sm text-white/40">Explore your data across all dimensions</p>
        </div>

        <div className="relative flex gap-1 mb-0 px-2 overflow-x-auto scrollbar-hide">
          {TAB_CONFIGS.map((tab, idx) => (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[idx] = el; }}
              className={`tab-button ${idx === activeTab ? 'active' : ''}`}
              onClick={() => setActiveTab(idx)}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
          <div
            className="tab-indicator"
            style={{
              left: indicator.left,
              width: indicator.width,
            }}
          />
        </div>

        <GlassCard className="p-6 rounded-tl-none">
          {TAB_CONFIGS.map((tab, idx) => (
            <TabContent
              key={tab.id}
              config={tab}
              isActive={idx === activeTab}
            />
          ))}
        </GlassCard>
      </div>
    </div>
  );
}
