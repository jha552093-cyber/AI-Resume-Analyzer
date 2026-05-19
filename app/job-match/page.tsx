'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ScoreRing from '@/components/ScoreRing';
import { 
  Sparkles, 
  ArrowLeftRight, 
  ArrowRight, 
  Sparkle,
  Copy,
  CheckCircle,
  FileText,
  AlertTriangle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AISuggestion {
  section: string;
  current: string;
  suggested: string;
  tip: string;
}

export default function JobMatchPage() {
  const [jdText, setJdText] = useState(
    `Position: Senior Product Designer\nCompany: Airbnb\nLocation: San Francisco, CA / Remote\n\nRole Description:\nWe are seeking a metrics-driven Senior Product Designer to spearhead our next-generation guest experience. You will collaborate closely with engineering leaders to optimize complex visual hierarchies and scaling robust Design Language Systems (DLS) in React components.\n\nQualifications:\n- 5+ years designing enterprise SaaS platforms or high-impact consumer products.\n- Absolute mastery of Figma prototyping and interactive layouts.\n- Experience auditing and implementing WCAG Accessibility Standards.\n- Analytical ability to examine database patterns and query tool indicators (SQL Analytics).\n- Superb stakeholder management and roadmapping alignment skills.`
  );

  const [loading, setLoading] = useState(false);
  const [matchScore, setMatchScore] = useState(62);
  const [missingSkills, setMissingSkills] = useState<string[]>([
    'WCAG Accessibility Standards',
    'React Component architecture',
    'SQL Analytics'
  ]);
  const [aiSuggestions, setAiSuggestions] = useState<AISuggestion[]>([
    {
      section: 'Experience Section (TechFlow Role)',
      current: 'Helped build a new mobile app dashboard and managed design system components.',
      suggested: 'Spearheaded WCAG-compliant design language scaling (DLS) and collaborated with engineering on React component variables matching.',
      tip: 'Enterprise recruiters seek designers who bridge engineering gaps. Showing WCAG and React proficiency commands higher interview placement rates.'
    },
    {
      section: 'Skills Catalog',
      current: 'Figma, UI/UX Design, User Research, Prototyping.',
      suggested: 'Figma, UI/UX Design, User Research, Prototyping, SQL Analytics, WCAG Accessibility.',
      tip: 'Explicitly append missing crawler keywords to your skills inventory section to bypass automated filters.'
    }
  ]);
  
  const [copyStates, setCopyStates] = useState<Record<number, boolean>>({});

  const handleMatchAnalysis = async () => {
    setLoading(true);
    
    // Simulate real network calculation against /api/job-match
    setTimeout(() => {
      setLoading(false);
      setMatchScore(94);
      setMissingSkills(['A/B Experimentation frameworks']);
      setAiSuggestions([
        {
          section: 'Summary Header',
          current: 'Senior Product Designer crafting SaaS dashboards.',
          suggested: 'Metrics-driven Senior Product Designer specializing in Design Systems scaling, React integration, and WCAG accessibility.',
          tip: 'Tailor your header with specific high-density ATS keywords to hook recruiter interest within the first 6 seconds.'
        }
      ]);

      // Celebrate high match success!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 1500);
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopyStates(prev => ({ ...prev, [idx]: true }));
    setTimeout(() => {
      setCopyStates(prev => ({ ...prev, [idx]: false }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen overflow-x-hidden">
        <Header title="Comparative Job Match Analyzer" />

        <main className="flex-1 p-6 space-y-6 max-w-container-max mx-auto w-full">
          {/* Section description */}
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0b1c30] dark:text-slate-200">Job Match comparative analysis</h2>
            <p className="text-xs text-[#777587]">Measure your resume compatibility directly against specific target recruiter descriptions.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left Panel: Paste Job Description */}
            <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#3525cd] dark:bg-indigo-950/20 dark:text-indigo-400 flex items-center justify-center">
                    <FileText className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0b1c30] dark:text-slate-200">Target Recruiter Job Description</h3>
                </div>
                <p className="text-[11px] text-[#777587]">
                  Paste the raw corporate description below (we pre-loaded an Airbnb senior posting to demonstrate).
                </p>
              </div>

              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                className="
                  w-full flex-grow min-h-[300px] p-4 bg-white/80 dark:bg-slate-850/80 border border-[#c7c4d8]/40 dark:border-white/5 
                  rounded-2xl text-xs text-[#0b1c30] dark:text-slate-300 leading-relaxed font-sans focus:ring-2 focus:ring-[#3525cd]/20 focus:outline-none transition-all
                "
              />

              <button
                onClick={handleMatchAnalysis}
                disabled={loading}
                className="w-full py-3 bg-[#3525cd] hover:bg-[#3323cc] disabled:bg-indigo-400 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing target requirements...</span>
                  </>
                ) : (
                  <>
                    <span>Calculate Alignment Matches</span>
                    <ArrowLeftRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Right Panel: Gaps and AI suggestions */}
            <div className="lg:col-span-6 flex flex-col space-y-4">
              {/* Match Score Indicator */}
              <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center sm:text-left">
                  <h4 className="text-sm font-bold text-[#0b1c30] dark:text-slate-200">Role Compatibility</h4>
                  <p className="text-[11px] text-[#777587] leading-relaxed max-w-xs">
                    Your profile currently matches <strong className="font-semibold text-primary dark:text-cyan-400">{matchScore}%</strong> of the targeted corporate requirements.
                  </p>
                </div>
                <ScoreRing score={matchScore} size={88} strokeWidth={8} color={matchScore > 80 ? 'indigo' : 'amber'} />
              </div>

              {/* Missing Skills Chips */}
              <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-3.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                    Technical & Skill Vacancies
                  </h4>
                  <span className="text-[9px] bg-red-50 dark:bg-red-950/20 text-red-600 px-2 py-0.5 rounded font-black uppercase">
                    Needs Action
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {missingSkills.map(sk => (
                    <span key={sk} className="px-3 py-1.5 bg-red-50/50 dark:bg-red-950/25 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-950/50 rounded-xl text-xs font-semibold shadow-sm flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                      <span>{sk}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Copy-paste Suggestions */}
              <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-4 flex-grow">
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                  Copy-Pasteable AI Optimizations
                </h4>

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                  {aiSuggestions.map((sug, idx) => (
                    <div key={idx} className="p-4 bg-white dark:bg-slate-900 border border-[#c7c4d8]/20 dark:border-white/5 rounded-xl space-y-3 shadow-sm hover:border-indigo-400 transition-all">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase text-[#3525cd] dark:text-cyan-400 tracking-wider">
                        <span>{sug.section}</span>
                        <button
                          onClick={() => handleCopy(sug.suggested, idx)}
                          className="flex items-center gap-1 hover:text-indigo-800 dark:hover:text-cyan-300 transition-colors cursor-pointer"
                        >
                          {copyStates[idx] ? (
                            <>
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                              <span className="text-emerald-500">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Suggestion</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <p className="text-[10px] text-[#777587]"><strong className="font-semibold text-slate-500">Current:</strong> "{sug.current}"</p>
                        <p className="text-[11px] text-[#0b1c30] dark:text-slate-200"><strong className="font-bold text-[#3525cd] dark:text-cyan-400">AI Rewrite:</strong> "{sug.suggested}"</p>
                      </div>

                      <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/15 text-emerald-800 dark:text-emerald-400 border border-emerald-100/50 dark:border-emerald-950/50 rounded-lg text-[10.5px] leading-relaxed flex gap-1.5 items-start">
                        <Sparkle className="w-3.5 h-3.5 text-emerald-600 dark:text-cyan-500 shrink-0 mt-0.5" />
                        <p><strong>Recruiter Context:</strong> {sug.tip}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
