'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { 
  Sparkles, 
  Search, 
  CheckCircle, 
  XCircle, 
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  BookOpen,
  Award
} from 'lucide-react';

export default function SkillGapPage() {
  const [userName, setUserName] = useState('Alex Rivera');
  
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserName(parsed.name || 'Alex Rivera');
    }
  }, []);

  const coveredSkills = [
    'Figma prototyping', 'User Research', 'Wireframing', 'SaaS Dashboards design', 
    'Agile workflow', 'Stakeholder alignment', 'Design systems (DLS)'
  ];

  const missingSkills = [
    'WCAG Accessibility Standards', 'React Component architecture', 'SQL Analytics', 
    'A/B Experimentation frameworks'
  ];

  const recommendedCourses = [
    {
      title: 'Advanced Accessibility (WCAG 2.2) for UX Design',
      provider: 'Interaction Design Foundation (IxDF)',
      duration: '8 hours (Self-paced)',
      value: 'Fills: WCAG Accessibility keyword gaps'
    },
    {
      title: 'SQL for Product Managers & UI Designers',
      provider: 'Udemy Pro',
      duration: '4 hours',
      value: 'Fills: SQL Analytics & Database queries'
    },
    {
      title: 'Bridging Design System variables with React components',
      provider: 'Figma Academy',
      duration: '6 hours',
      value: 'Fills: React components variables matching'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen overflow-x-hidden">
        <Header title="Design & Engineering Skill Gap Audit" />

        <main className="flex-1 p-6 space-y-6 max-w-container-max mx-auto w-full">
          {/* Header section */}
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0b1c30] dark:text-slate-200">Skill Gap Analytics</h2>
            <p className="text-xs text-[#777587]">Identify the exact design vocabulary and technical credentials required to match high-tier recruiters.</p>
          </div>

          {/* Side by side tags covered vs missing */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Covered Skills */}
            <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-[#0b1c30] dark:text-slate-200">Covered Keywords</h3>
              </div>
              <p className="text-[11px] text-[#777587] leading-relaxed">
                Excellent! The parser matched these skills inside your experience lists:
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {coveredSkills.map(sk => (
                  <span key={sk} className="px-3 py-1.5 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950/50 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{sk}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 flex items-center justify-center">
                  <XCircle className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-[#0b1c30] dark:text-slate-200">Identified Gaps</h3>
              </div>
              <p className="text-[11px] text-[#777587] leading-relaxed">
                Critical missing keywords found in competitive postings for Design Leads:
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {missingSkills.map(sk => (
                  <span key={sk} className="px-3 py-1.5 bg-red-50/50 dark:bg-red-950/25 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-950/50 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    <span>{sk}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Recommended training programs bento card */}
          <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#3525cd] dark:bg-indigo-950/20 dark:text-indigo-400 flex items-center justify-center">
                  <BookOpen className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-bold text-[#0b1c30] dark:text-slate-200">Recommended Micro-Learnings & Credentials</h3>
              </div>
              
              <span className="text-[10px] text-primary dark:text-cyan-400 font-extrabold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded-md">
                Fast Track Fill
              </span>
            </div>

            <p className="text-[11px] text-[#777587] leading-relaxed max-w-2xl">
              Adding single-line proof of completion for any of these courses will raise search relevancy scores significantly.
            </p>

            <div className="grid md:grid-cols-3 gap-4 pt-1">
              {recommendedCourses.map((c, idx) => (
                <div key={idx} className="p-4 bg-white dark:bg-slate-900 border border-[#c7c4d8]/20 dark:border-white/5 rounded-xl hover:border-indigo-400 dark:hover:border-slate-800 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[9px] bg-indigo-50 dark:bg-indigo-950/20 text-[#3525cd] dark:text-cyan-400 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                      {c.provider}
                    </span>
                    <h4 className="text-xs font-bold text-[#0b1c30] dark:text-slate-200 leading-relaxed pt-1">
                      {c.title}
                    </h4>
                  </div>
                  
                  <div className="pt-2 border-t border-[#c7c4d8]/10 dark:border-white/5 space-y-1">
                    <p className="text-[10px] text-[#777587]">⏱️ {c.duration}</p>
                    <p className="text-[10px] text-emerald-600 font-semibold">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
