'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ScoreRing from '@/components/ScoreRing';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Layers, 
  Clock, 
  FileText,
  BadgeAlert,
  Sliders,
  Check
} from 'lucide-react';

export default function AnalysisPage() {
  const [userName, setUserName] = useState('Alex Rivera');
  
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserName(parsed.name || 'Alex Rivera');
    }
  }, []);

  const scoreDetails = [
    { name: 'Quantified Impact', score: 92, status: 'Premium', desc: 'Outcomes are clearly measured with numeric metrics.' },
    { name: 'Keyword Penetration', score: 76, status: 'Improvement Required', desc: 'Misses WCAG accessibility and SQL terminology.' },
    { name: 'Structural Layout', score: 95, status: 'Premium', desc: 'Clear, easily readable two-column grid sections.' },
    { name: 'Action Verbs Power', score: 68, status: 'Critical Audit', desc: 'Contains repetitive low-impact words (helped, managed).' },
  ];

  const structuralChecklist = [
    { title: 'Contact Information Placement', passed: true, desc: 'Verified name, email address, and phone details parsed.' },
    { title: 'Standard Section Hierarchy', passed: true, desc: 'Headers (Summary, Skills, Experience) are distinct.' },
    { title: 'Google XYZ Bullet Phrasing', passed: false, desc: 'Generic descriptive lines found in senior experience block.' },
    { title: 'File Size & Dimension Verification', passed: true, desc: 'Single-page sheet fits standard recruiter bounds.' },
    { title: 'Font and Weight Consistency', passed: true, desc: 'Maintained strict typography rhythm throughout document.' }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen overflow-x-hidden">
        <Header title="Deep ATS Auditing Diagnostics" />

        <main className="flex-1 p-6 space-y-6 max-w-container-max mx-auto w-full">
          {/* Header section */}
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0b1c30] dark:text-slate-200">Diagnostics Center</h2>
            <p className="text-xs text-[#777587]">Detailed evaluation breakdown of your parsed recruiter-grade asset.</p>
          </div>

          {/* Grid score indicators */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {scoreDetails.map((det, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm flex flex-col items-center text-center justify-between min-h-[220px]">
                <ScoreRing score={det.score} size={76} strokeWidth={7} color={det.score > 90 ? 'indigo' : det.score > 70 ? 'teal' : 'amber'} />
                <div className="space-y-1 mt-3">
                  <h4 className="text-xs font-bold text-[#0b1c30] dark:text-slate-300">{det.name}</h4>
                  <p className="text-[9px] text-[#777587] leading-relaxed px-2">{det.desc}</p>
                </div>
                <span className={`
                  px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider mt-3
                  ${det.score > 90 ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' : ''}
                  ${det.score <= 90 && det.score > 70 ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400' : ''}
                  ${det.score <= 70 ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400' : ''}
                `}>
                  {det.status}
                </span>
              </div>
            ))}
          </div>

          {/* Side by side list checks and alerts */}
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Checklist */}
            <div className="lg:col-span-7 glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                ATS Standard Structural Checklist
              </h3>

              <div className="space-y-3 pt-1">
                {structuralChecklist.map((ch, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5
                      ${ch.passed ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' : 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400'}
                    `}>
                      {ch.passed ? <Check className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-[#0b1c30] dark:text-slate-200">{ch.title}</h4>
                      <p className="text-[10px] text-[#777587]">{ch.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Diagnostics Advice */}
            <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                AI Diagnostics Advice
              </h3>

              <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-950 text-[#3525cd] dark:text-cyan-400 rounded-xl space-y-3">
                <div className="flex items-center gap-1.5 font-bold text-xs">
                  <Sparkles className="w-4.5 h-4.5 animate-pulse" />
                  <span>Google XYZ Optimization Triggered</span>
                </div>
                <p className="text-[10.5px] leading-relaxed text-indigo-900/80 dark:text-slate-300">
                  By upgrading your bullet description from *"Helped build a new mobile app dashboard"* to the quantitative framework, we project your weighted ATS Rating to scale from **84** to **94** instantly.
                </p>
                <div className="text-[10px] bg-white/60 dark:bg-slate-950/40 p-2.5 rounded-lg border border-indigo-200/50 dark:border-white/5 font-mono leading-relaxed">
                  <strong>Formulation:</strong> "Accomplished [X], measured by [Y], by doing [Z]"
                </div>
              </div>

              {/* Benchmarking statistics card */}
              <div className="p-4 border border-[#c7c4d8]/20 rounded-xl space-y-2">
                <h4 className="text-[10.5px] font-black text-[#0b1c30] dark:text-slate-300 uppercase tracking-wide">Recruitment Benchmark Audit</h4>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-slate-50 dark:bg-slate-800/40 p-2 rounded-lg">
                    <p className="text-xs font-bold text-[#0b1c30] dark:text-slate-300">Top 15%</p>
                    <p className="text-[9px] text-[#777587]">Your Rank globally</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/40 p-2 rounded-lg">
                    <p className="text-xs font-bold text-[#0b1c30] dark:text-slate-300">82nd Percentile</p>
                    <p className="text-[9px] text-[#777587]">Design System roles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
