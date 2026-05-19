'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ScoreRing from '@/components/ScoreRing';
import { 
  Sparkles, 
  ArrowRight, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  HelpCircle, 
  TrendingUp, 
  Award,
  BookOpen,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Feedback {
  category: 'formatting' | 'keywords' | 'readability' | 'verbs';
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  suggestion: string;
  lineContent?: string;
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [userName, setUserName] = useState('Alex Rivera');
  const [loading, setLoading] = useState(false);
  
  // Resume details states (default pre-loaded senior designer for sandbox demo)
  const [resumeTitle, setResumeTitle] = useState('Alex_Rivera_Product_Designer');
  const [atsScore, setAtsScore] = useState(84);
  const [formattingScore, setFormattingScore] = useState(92);
  const [keywordScore, setKeywordScore] = useState(76);
  const [readabilityScore, setReadabilityScore] = useState(84);

  // Active highlighted feedback details context
  const [selectedHighlight, setSelectedHighlight] = useState<Feedback | null>({
    category: 'verbs',
    title: 'Weak Action Verb: "Helped"',
    description: 'You used "Helped" which is considered a generic action verb by corporate recruiters.',
    severity: 'medium',
    suggestion: 'Replace with a stronger, quantified action verb like "Facilitated / Orchestrated".',
    lineContent: '... Helped build new product features ...'
  });

  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    {
      category: 'verbs',
      title: 'Weak Action Verb: "Helped"',
      description: 'You used "Helped" which is considered a generic action verb by corporate recruiters.',
      severity: 'medium',
      suggestion: 'Replace with a stronger, quantified action verb like "Facilitated / Orchestrated".',
      lineContent: '... Helped build new product features ...'
    },
    {
      category: 'keywords',
      title: 'Missing Keyword: "WCAG Accessibility Standards"',
      description: 'Your profile lacks the critical ATS keyword "WCAG Accessibility Standards" frequently found in Senior Design postings.',
      severity: 'high',
      suggestion: 'Incorporate "WCAG Accessibility Standards" in your Skills or Experience section to increase ATS search matching.'
    },
    {
      category: 'keywords',
      title: 'Missing Keyword: "SQL Analytics"',
      description: 'Your profile lacks the critical ATS keyword "SQL Analytics" frequently found in design lead postings.',
      severity: 'high',
      suggestion: 'Incorporate "SQL Analytics" or "Data-driven Design" in your Skills or Experience section.'
    },
    {
      category: 'formatting',
      title: 'Quantified Accomplishments Audit',
      description: 'Excellent! Your experiences include strong, data-driven outcomes.',
      severity: 'low',
      suggestion: 'Keep maintaining metrics in all experience blocks to stand out to hiring managers.'
    }
  ]);

  // Handle auto-optimization via local state simulation (Google XYZ)
  const [bulletPointState, setBulletPointState] = useState<'original' | 'optimized'>('original');
  const [bulletLoading, setBulletLoading] = useState(false);

  useEffect(() => {
    // Authenticate user state locally
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserName(parsed.name || 'Alex Rivera');
    }

    // Load URL loaded resume details if active
    const resumeId = searchParams.get('resumeId');
    if (resumeId) {
      loadResumeDetails(resumeId);
    }
  }, [searchParams]);

  const loadResumeDetails = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/analyze?resumeId=${id}`);
      if (res.ok) {
        const data = await res.json();
        if (data.resume) {
          setResumeTitle(data.resume.title);
          setAtsScore(data.analysis.atsScore);
          setFormattingScore(data.analysis.formattingScore);
          setKeywordScore(data.analysis.keywordScore);
          setReadabilityScore(data.analysis.readabilityScore);
          if (data.analysis.feedback) {
            const parsedFeedback = JSON.parse(data.analysis.feedback);
            setFeedbacks(parsedFeedback);
            if (parsedFeedback.length > 0) {
              setSelectedHighlight(parsedFeedback[0]);
            }
          }
        }
      }
    } catch (e) {
      console.error("Error loading resume details, falling back to mock sandbox settings", e);
    } finally {
      setLoading(false);
    }
  };

  const handleOptimizeBullet = () => {
    setBulletLoading(true);
    setTimeout(() => {
      setBulletLoading(false);
      setBulletPointState('optimized');
      
      // Update local state metrics to reflect improvement
      setAtsScore(94);
      setKeywordScore(88);
      setReadabilityScore(96);
      
      // Remove weak verb feedback
      setFeedbacks(prev => prev.filter(f => !f.title.includes('Helped')));
      setSelectedHighlight({
        category: 'formatting',
        title: 'Bullet Point Fully Optimized',
        description: 'Successfully updated experience bullet using the Google XYZ formula!',
        severity: 'low',
        suggestion: 'No actions needed. Metric outcomes are strongly integrated.'
      });

      // Celebrate
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 }
      });
    }, 250);
  };

  const resetSimulation = () => {
    setBulletPointState('original');
    setAtsScore(84);
    setKeywordScore(76);
    setReadabilityScore(84);
    setFeedbacks([
      {
        category: 'verbs',
        title: 'Weak Action Verb: "Helped"',
        description: 'You used "Helped" which is considered a generic action verb by corporate recruiters.',
        severity: 'medium',
        suggestion: 'Replace with a stronger, quantified action verb like "Facilitated / Orchestrated".',
        lineContent: '... Helped build new product features ...'
      },
      {
        category: 'keywords',
        title: 'Missing Keyword: "WCAG Accessibility Standards"',
        description: 'Your profile lacks the critical ATS keyword "WCAG Accessibility Standards" frequently found in Senior Design postings.',
        severity: 'high',
        suggestion: 'Incorporate "WCAG Accessibility Standards" in your Skills or Experience section to increase ATS search matching.'
      },
      {
        category: 'keywords',
        title: 'Missing Keyword: "SQL Analytics"',
        description: 'Your profile lacks the critical ATS keyword "SQL Analytics" frequently found in design lead postings.',
        severity: 'high',
        suggestion: 'Incorporate "SQL Analytics" or "Data-driven Design" in your Skills or Experience section.'
      },
      {
        category: 'formatting',
        title: 'Quantified Accomplishments Audit',
        description: 'Excellent! Your experiences include strong, data-driven outcomes.',
        severity: 'low',
        suggestion: 'Keep maintaining metrics in all experience blocks to stand out to hiring managers.'
      }
    ]);
    setSelectedHighlight({
      category: 'verbs',
      title: 'Weak Action Verb: "Helped"',
      description: 'You used "Helped" which is considered a generic action verb by corporate recruiters.',
      severity: 'medium',
      suggestion: 'Replace with a stronger, quantified action verb like "Facilitated / Orchestrated".',
      lineContent: '... Helped build new product features ...'
    });
  };

  // Skill Coverage mock representation
  const skillCoverage = [
    { name: 'Figma Prototyping', count: 95, color: 'bg-indigo-600' },
    { name: 'User Research', count: 80, color: 'bg-[#00687a]' },
    { name: 'Design Systems (DLS)', count: 70, color: 'bg-emerald-500' },
    { name: 'React Component structure', count: 35, color: 'bg-red-500' },
    { name: 'WCAG Accessibility', count: 20, color: 'bg-amber-500' }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex">
      {/* Left Sidebar Menu */}
      <Sidebar />

      {/* Main Body */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top Header navbar with User Profile Context */}
        <Header title="Recruiter-Grade Analysis Dashboard" />

        {loading ? (
          <div className="flex-grow flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-[#3525cd] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-[#777587] font-semibold">Running deep ATS parser audits...</p>
            </div>
          </div>
        ) : (
          <main className="flex-1 p-6 space-y-6 max-w-container-max mx-auto w-full">
            {/* Quick Hero Banner */}
            <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/40 dark:border-white/5 bg-white/70 dark:bg-slate-900/70 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden shadow-sm">
              <div className="relative z-10 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#777587]">Audited Profile Live</span>
                </div>
                <h2 className="text-xl font-bold text-[#0b1c30] dark:text-[#f8f9ff]">
                  Welcome Back, {userName}
                </h2>
                <p className="text-xs text-[#464555] dark:text-[#c7c4d8]">
                  Active Resume: <strong className="font-semibold text-primary dark:text-cyan-400">{resumeTitle}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2.5 relative z-10">
                {bulletPointState === 'optimized' && (
                  <button 
                    onClick={resetSimulation} 
                    className="px-3.5 py-2 bg-indigo-50 dark:bg-indigo-950/20 text-[#3525cd] dark:text-cyan-400 border border-indigo-200 dark:border-indigo-900 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Demo State</span>
                  </button>
                )}
                <button 
                  onClick={() => router.push('/job-match')}
                  className="px-4 py-2 bg-[#3525cd] hover:bg-[#3323cc] text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/10 hover:scale-[1.01] transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Compare to Target Job</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Bento Grid: 4 Core Score Rings */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm flex flex-col items-center text-center">
                <ScoreRing score={atsScore} size={84} strokeWidth={8} color="indigo" />
                <h4 className="text-xs font-black text-[#0b1c30] dark:text-slate-300 mt-3 uppercase tracking-wider">Total ATS Rating</h4>
                <p className="text-[10px] text-[#777587] mt-1">Calculated weighted average</p>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm flex flex-col items-center text-center">
                <ScoreRing score={formattingScore} size={84} strokeWidth={8} color="teal" />
                <h4 className="text-xs font-black text-[#0b1c30] dark:text-slate-300 mt-3 uppercase tracking-wider">Formatting Score</h4>
                <p className="text-[10px] text-[#777587] mt-1">Google XYZ compliance</p>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm flex flex-col items-center text-center">
                <ScoreRing score={keywordScore} size={84} strokeWidth={8} color="cyan" />
                <h4 className="text-xs font-black text-[#0b1c30] dark:text-slate-300 mt-3 uppercase tracking-wider">Keyword Density</h4>
                <p className="text-[10px] text-[#777587] mt-1">Search term penetration</p>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm flex flex-col items-center text-center">
                <ScoreRing score={readabilityScore} size={84} strokeWidth={8} color="amber" />
                <h4 className="text-xs font-black text-[#0b1c30] dark:text-slate-300 mt-3 uppercase tracking-wider">Readability Rating</h4>
                <p className="text-[10px] text-[#777587] mt-1">Passive language audits</p>
              </div>
            </div>

            {/* Interactive Document Heatmap View vs Live Audits Side-by-Side */}
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Heatmap Column */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                    Interactive Resume Heatmap
                  </h3>
                  <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/20 text-[#3525cd] dark:text-cyan-400 px-2 py-0.5 rounded-md font-semibold">
                    Hover highlighted zones
                  </span>
                </div>

                {/* Styled A4 Sheet Mockup */}
                <div className="bg-white dark:bg-slate-900 border border-[#c7c4d8]/40 dark:border-white/10 rounded-2xl p-8 shadow-md flex-grow font-mono relative overflow-hidden min-h-[460px]">
                  {/* Watermark Grid lines */}
                  <div className="absolute inset-0 z-0 bg-[radial-gradient(#eff4ff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-60" />
                  
                  <div className="relative z-10 space-y-6">
                    {/* Resume Header */}
                    <div className="text-center pb-4 border-b border-slate-100 dark:border-slate-800/80">
                      <h2 className="text-lg font-bold tracking-tight text-[#0b1c30] dark:text-slate-200">Alex Rivera</h2>
                      <p className="text-[10px] text-[#464555] dark:text-slate-400 mt-1">
                        Senior Product Designer &nbsp;|&nbsp; alex.rivera@design.com &nbsp;|&nbsp; +1 (555) 123-4567
                      </p>
                    </div>

                    {/* Summary Section */}
                    <div className="space-y-1 text-left">
                      <h4 className="text-[10px] font-black uppercase text-[#3525cd] dark:text-cyan-400 tracking-wider">Professional Summary</h4>
                      <p className="text-[10px] text-[#464555] dark:text-slate-400 leading-relaxed font-sans">
                        Passionate and results-driven Senior Product Designer with 6+ years of experience crafting modern, high-impact SaaS products. Skilled in scaling complex design systems, conducting user-centered research, and collaborating with cross-functional engineering teams.
                      </p>
                    </div>

                    {/* Experience Section */}
                    <div className="space-y-3.5 text-left">
                      <h4 className="text-[10px] font-black uppercase text-[#3525cd] dark:text-cyan-400 tracking-wider">Experience</h4>
                      
                      {/* Job 1 */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[10px] font-bold text-[#0b1c30] dark:text-slate-300">
                          <span>Senior Product Designer — TechFlow Inc.</span>
                          <span className="font-semibold text-slate-400 font-sans">2021 - Present</span>
                        </div>
                        
                        <ul className="list-disc pl-4 space-y-1.5 text-[10px] text-[#464555] dark:text-slate-400 leading-relaxed font-sans">
                          {/* Bullet 1 with interactive hover highlights */}
                          <li className="relative group">
                            {bulletPointState === 'original' ? (
                              <>
                                <span 
                                  onClick={() => setSelectedHighlight({
                                    category: 'verbs',
                                    title: 'Weak Action Verb: "Helped"',
                                    description: 'You used "Helped" which is considered a generic action verb by corporate recruiters.',
                                    severity: 'medium',
                                    suggestion: 'Replace with a stronger, quantified action verb like "Facilitated / Orchestrated".',
                                    lineContent: '... Helped build new product features ...'
                                  })}
                                  className="bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/40 dark:hover:bg-amber-900/40 border-b border-amber-400 px-1 py-0.5 rounded cursor-pointer transition-colors relative z-10"
                                >
                                  Helped
                                </span>
                                {' '}build the redesign of core SaaS analytics dashboard, which boosted Monthly Active Users.
                              </>
                            ) : (
                              <>
                                <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-b border-emerald-400 px-1 py-0.5 rounded font-semibold">
                                  Spearheaded
                                </span>
                                {' '}the redesign of core SaaS analytics dashboard, resulting in a{' '}
                                <span className="bg-indigo-50 dark:bg-indigo-950/40 text-[#3525cd] dark:text-cyan-400 font-semibold px-1 py-0.5 rounded">
                                  40% increase in Monthly Active Users (MAU)
                                </span>.
                              </>
                            )}
                          </li>
                          
                          <li>
                            Collaborated with engineering to implement a unified, WCAG-compliant design language system in React.
                          </li>
                          
                          <li className="relative group">
                            Managed a cross-functional design and research team of 8 professionals, optimizing product roadmaps.
                          </li>
                        </ul>
                      </div>

                      {/* Job 2 */}
                      <div className="space-y-1.5 pt-1.5">
                        <div className="flex justify-between items-center text-[10px] font-bold text-[#0b1c30] dark:text-slate-300">
                          <span>UX Designer — Global Solutions</span>
                          <span className="font-semibold text-slate-400 font-sans">2019 - 2021</span>
                        </div>
                        
                        <ul className="list-disc pl-4 space-y-1 text-[10px] text-[#464555] dark:text-slate-400 leading-relaxed font-sans">
                          <li>
                            Designed and shipped interactive mobile apps for iOS and Android platforms, capturing a 4.8 star average rating.
                          </li>
                          <li>
                            Conducted over 50 usability testing sessions and integrated quantitative analytics to improve user flows.
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* Skill Tags */}
                    <div className="space-y-2 text-left pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      <h4 className="text-[10px] font-black uppercase text-[#3525cd] dark:text-cyan-400 tracking-wider">Skills</h4>
                      <div className="flex flex-wrap gap-1.5 font-sans">
                        <span className="px-2 py-0.5 bg-[#eff4ff] dark:bg-slate-800 text-[9px] font-medium text-slate-600 dark:text-slate-400 rounded-md">Figma</span>
                        <span className="px-2 py-0.5 bg-[#eff4ff] dark:bg-slate-800 text-[9px] font-medium text-slate-600 dark:text-slate-400 rounded-md">UI/UX Design</span>
                        <span className="px-2 py-0.5 bg-[#eff4ff] dark:bg-slate-800 text-[9px] font-medium text-slate-600 dark:text-slate-400 rounded-md">User Research</span>
                        <span className="px-2 py-0.5 bg-[#eff4ff] dark:bg-slate-800 text-[9px] font-medium text-slate-600 dark:text-slate-400 rounded-md">Wireframing</span>
                        <span className="px-2 py-0.5 bg-[#eff4ff] dark:bg-slate-800 text-[9px] font-medium text-slate-600 dark:text-slate-400 rounded-md">Prototyping</span>
                        
                        {/* Highlights missing skills */}
                        <span 
                          onClick={() => setSelectedHighlight({
                            category: 'keywords',
                            title: 'Missing Skill: "WCAG Accessibility"',
                            description: 'WCAG compliance is required in 82% of Senior Design roles posted this month.',
                            severity: 'high',
                            suggestion: 'Incorporate accessibility metrics and WCAG audit reviews inside experience nodes.'
                          })}
                          className="px-2 py-0.5 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 text-[9px] font-bold rounded-md cursor-pointer hover:bg-red-100/50 transition-all"
                        >
                          + WCAG Accessibility
                        </span>
                        
                        <span 
                          onClick={() => setSelectedHighlight({
                            category: 'keywords',
                            title: 'Missing Skill: "SQL Analytics"',
                            description: 'Enterprise corporate recruiters look for designers with analytical abilities to inspect metrics.',
                            severity: 'high',
                            suggestion: 'Add database or analytic platform keyword tools in the skills array.'
                          })}
                          className="px-2 py-0.5 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 text-[9px] font-bold rounded-md cursor-pointer hover:bg-red-100/50 transition-all"
                        >
                          + SQL Analytics
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Audit Context panel */}
              <div className="lg:col-span-5 flex flex-col space-y-4">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                  Active Audit Context
                </h3>

                {/* Highlighted item details Card */}
                {selectedHighlight ? (
                  <div className="glass-card rounded-2xl p-6 border-l-4 border-indigo-600 dark:border-[#3525cd] bg-white dark:bg-slate-900 shadow-md space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="flex justify-between items-start">
                      <span className={`
                        px-2.5 py-0.5 text-[9px] font-black uppercase rounded-full tracking-wider
                        ${selectedHighlight.severity === 'high' ? 'bg-red-50 text-red-600 dark:bg-red-950/25 dark:text-red-400' : ''}
                        ${selectedHighlight.severity === 'medium' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/25 dark:text-amber-400' : ''}
                        ${selectedHighlight.severity === 'low' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/25 dark:text-emerald-400' : ''}
                      `}>
                        {selectedHighlight.severity} Priority
                      </span>
                      
                      <span className="text-[10px] text-[#777587] font-bold uppercase tracking-wider">
                        {selectedHighlight.category}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-[#0b1c30] dark:text-slate-200">{selectedHighlight.title}</h4>
                      <p className="text-xs text-[#464555] dark:text-slate-400 leading-relaxed">{selectedHighlight.description}</p>
                    </div>

                    {selectedHighlight.lineContent && (
                      <div className="p-3 bg-[#eff4ff] dark:bg-slate-800 rounded-xl font-mono text-[10px] text-indigo-700 dark:text-cyan-400 border border-indigo-100/50 dark:border-white/5">
                        {selectedHighlight.lineContent}
                      </div>
                    )}

                    <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/10 text-emerald-800 dark:text-emerald-400 rounded-xl border border-emerald-100/50 dark:border-emerald-950/50 text-[11px] leading-relaxed">
                      <strong className="font-bold">AI Suggestion:</strong> {selectedHighlight.suggestion}
                    </div>

                    {selectedHighlight.category === 'verbs' && bulletPointState === 'original' && (
                      <button 
                        onClick={handleOptimizeBullet}
                        disabled={bulletLoading}
                        className="w-full py-2.5 bg-[#3525cd] hover:bg-[#3323cc] disabled:bg-indigo-400 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {bulletLoading ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Optimizing bullet...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Apply Google XYZ Formula</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm text-center flex flex-col justify-center items-center py-16 text-[#777587] gap-2">
                    <FileText className="w-8 h-8 text-[#c7c4d8]" />
                    <p className="text-xs">No active audits selected.</p>
                    <p className="text-[10px]">Select a highlighted element inside the resume heatmap to analyze adjustments.</p>
                  </div>
                )}

                {/* Skill Gaps Radar Bar Chart */}
                <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                    SaaS Skill Coverage Ratio
                  </h4>
                  
                  <div className="space-y-3 pt-1">
                    {skillCoverage.map(sk => (
                      <div key={sk.name} className="space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-bold text-[#0b1c30] dark:text-slate-300">
                          <span>{sk.name}</span>
                          <span>{sk.count}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${sk.color} rounded-full transition-all duration-500`}
                            style={{ width: `${sk.count}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* List of optimization alerts / Audit Feedbacks */}
            <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/70 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                Actionable Optimization Audits
              </h3>

              <div className="space-y-2.5">
                {feedbacks.map((f, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedHighlight(f)}
                    className="
                      p-4 bg-white dark:bg-slate-900 border border-[#c7c4d8]/30 dark:border-white/5 
                      rounded-xl flex justify-between items-start gap-4 hover:border-indigo-400 dark:hover:border-slate-700
                      hover:shadow-md cursor-pointer transition-all active:scale-[0.99]
                    "
                  >
                    <div className="flex items-start gap-3">
                      <div className={`
                        w-8 h-8 rounded-xl flex items-center justify-center shrink-0
                        ${f.severity === 'high' ? 'bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400' : ''}
                        ${f.severity === 'medium' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400' : ''}
                        ${f.severity === 'low' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' : ''}
                      `}>
                        {f.severity === 'high' ? <AlertTriangle className="w-4.5 h-4.5" /> : <CheckCircle className="w-4.5 h-4.5" />}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-[#0b1c30] dark:text-slate-200">{f.title}</h4>
                        <p className="text-[10.5px] text-[#464555] dark:text-slate-400 leading-relaxed max-w-2xl">{f.description}</p>
                      </div>
                    </div>

                    <span className="text-[10px] text-primary dark:text-cyan-400 font-bold flex items-center gap-0.5 shrink-0 uppercase">
                      <span>Audit Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <React.Suspense fallback={
      <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#3525cd] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-[#777587] font-semibold">Loading dashboard canvas...</p>
        </div>
      </div>
    }>
      <DashboardContent />
    </React.Suspense>
  );
}
