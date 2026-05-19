'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ScoreRing from '@/components/ScoreRing';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Download, 
  Check, 
  FileText,
  Bookmark,
  Eye,
  Edit2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Experience {
  role: string;
  company: string;
  duration: string;
  highlights: string[];
}

export default function ResumeBuilderPage() {
  const [activeTemplate, setActiveTemplate] = useState<'corporate' | 'modern' | 'minimalist'>('corporate');
  
  // Editable fields with preseeded data for immediate sandbox live demo
  const [name, setName] = useState('Alex Rivera');
  const [email, setEmail] = useState('alex.rivera@design.com');
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [summary, setSummary] = useState(
    'Passionate and results-driven Senior Product Designer with 6+ years of experience crafting modern, high-impact SaaS products. Skilled in scaling complex design systems, conducting user-centered research, and collaborating with cross-functional engineering teams to deliver recruiter-grade solutions.'
  );

  const [skills, setSkills] = useState<string[]>([
    'Figma prototyping',
    'UI/UX Design',
    'User Research',
    'Wireframing',
    'Design Systems (DLS)'
  ]);
  const [newSkill, setNewSkill] = useState('');

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      role: 'Senior Product Designer',
      company: 'TechFlow Inc.',
      duration: '2021 - Present',
      highlights: [
        'Spearheaded the redesign of core SaaS analytics dashboard, resulting in a 40% increase in Monthly Active Users (MAU).',
        'Collaborated with engineering to implement a unified, WCAG-compliant design language system (DLS) in React.'
      ]
    },
    {
      role: 'UX Designer',
      company: 'Global Solutions',
      duration: '2019 - 2021',
      highlights: [
        'Designed and shipped interactive mobile apps for iOS and Android platforms, capturing a 4.8 star average rating.',
        'Conducted over 50 usability testing sessions and integrated quantitative analytics to improve user flow completion.'
      ]
    }
  ]);

  // Real-time ATS Score calculation simulation
  const [liveAtsScore, setLiveAtsScore] = useState(84);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    // Check local storage for active session name
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setName(parsed.name || 'Alex Rivera');
    }
  }, []);

  // Recalculate simulation rating as fields are modified
  useEffect(() => {
    let score = 70;
    
    // Add points for metrics and keywords inside experiences
    const textToScan = (summary + ' ' + experiences.map(e => e.highlights.join(' ')).join(' ') + ' ' + skills.join(' ')).toLowerCase();
    
    if (skills.length > 5) score += 8;
    if (textToScan.includes('spearheaded') || textToScan.includes('orchestrated')) score += 8;
    if (textToScan.includes('%') || textToScan.includes('analytics') || textToScan.includes('metrics')) score += 8;
    if (textToScan.includes('wcag') || textToScan.includes('accessibility')) score += 6;
    
    setLiveAtsScore(Math.min(98, score));
  }, [summary, skills, experiences]);

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills(prev => [...prev, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(prev => prev.filter(s => s !== skillToRemove));
  };

  const handleAddHighlight = (expIdx: number) => {
    setExperiences(prev => prev.map((exp, idx) => {
      if (idx === expIdx) {
        return {
          ...exp,
          highlights: [...exp.highlights, 'New quantitative milestone (e.g. Boosted customer conversions by 15% using Google XYZ formula).']
        };
      }
      return exp;
    }));
  };

  const handleUpdateHighlight = (expIdx: number, highIdx: number, newText: string) => {
    setExperiences(prev => prev.map((exp, idx) => {
      if (idx === expIdx) {
        const updatedHighlights = [...exp.highlights];
        updatedHighlights[highIdx] = newText;
        return { ...exp, highlights: updatedHighlights };
      }
      return exp;
    }));
  };

  const handleRemoveHighlight = (expIdx: number, highIdx: number) => {
    setExperiences(prev => prev.map((exp, idx) => {
      if (idx === expIdx) {
        return {
          ...exp,
          highlights: exp.highlights.filter((_, hIdx) => hIdx !== highIdx)
        };
      }
      return exp;
    }));
  };

  const handleExportPDF = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.75 }
      });

      // Standard browser print dialog
      window.print();
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex print:bg-white print:p-0">
      {/* Sidebar Navigation - Hidden during standard print layouts */}
      <div className="print:hidden">
        <Sidebar />
      </div>

      {/* Main Container */}
      <div className="flex-grow lg:pl-64 flex flex-col min-h-screen overflow-x-hidden print:pl-0">
        <div className="print:hidden">
          <Header title="Interactive Document Builder" />
        </div>

        <main className="flex-1 p-6 space-y-6 max-w-container-max mx-auto w-full print:p-0">
          {/* Section description */}
          <div className="flex justify-between items-center print:hidden">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#0b1c30] dark:text-slate-200">Interactive Document Builder</h2>
              <p className="text-xs text-[#777587]">Refine your resume coordinates, verify score parameters, and export professional sheets.</p>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleExportPDF}
                disabled={exporting}
                className="px-4 py-2 bg-[#3525cd] hover:bg-[#3323cc] disabled:bg-indigo-400 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/10 hover:scale-[1.01] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {exporting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Formatting PDF...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download Recruiter PDF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Builder Workspace: Left Editor Form, Right Styled Live Preview */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            
            {/* Editor Panel - Column span 5 */}
            <div className="lg:col-span-5 space-y-4 print:hidden">
              <div className="flex justify-between items-center mb-1">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                  Document Control Panel
                </h3>

                <div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/20 px-2.5 py-1.5 rounded-xl border border-indigo-100/50">
                  <span className="text-[10px] text-[#777587] font-semibold">Live ATS Relevancy:</span>
                  <span className="text-xs font-black text-[#3525cd] dark:text-cyan-400">{liveAtsScore}%</span>
                </div>
              </div>

              {/* Personal Details */}
              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-[#0b1c30] dark:text-slate-200 border-b border-[#c7c4d8]/10 pb-1.5 flex items-center gap-1">
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Contact Parameters</span>
                </h4>
                
                <div className="grid grid-cols-1 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-[#0b1c30] dark:text-slate-300 uppercase">Full Name</label>
                    <input 
                      type="text" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-[#c7c4d8]/30 rounded-xl text-xs text-[#0b1c30] focus:ring-2 focus:ring-[#3525cd]/20"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-[#0b1c30] dark:text-slate-300 uppercase">Email</label>
                      <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-[#c7c4d8]/30 rounded-xl text-xs text-[#0b1c30] focus:ring-2"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-[#0b1c30] dark:text-slate-300 uppercase">Phone</label>
                      <input 
                        type="text" 
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)} 
                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-[#c7c4d8]/30 rounded-xl text-xs text-[#0b1c30] focus:ring-2"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Textarea */}
              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm space-y-2">
                <label className="block text-[10px] font-bold text-[#0b1c30] dark:text-slate-300 uppercase">Professional Summary</label>
                <textarea 
                  value={summary} 
                  onChange={(e) => setSummary(e.target.value)} 
                  rows={4}
                  className="w-full p-3 bg-white dark:bg-slate-800 border border-[#c7c4d8]/30 rounded-xl text-xs text-[#0b1c30] focus:ring-2 leading-relaxed"
                />
              </div>

              {/* Experience Highlights Block */}
              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-[#0b1c30] dark:text-slate-200 border-b border-[#c7c4d8]/10 pb-1.5">
                  Experience Bullets Audit
                </h4>

                <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                  {experiences.map((exp, expIdx) => (
                    <div key={expIdx} className="space-y-2 pt-2 first:pt-0 border-t border-[#c7c4d8]/10 first:border-none">
                      <div className="flex justify-between items-center text-[10.5px] font-bold text-[#0b1c30]">
                        <span>{exp.role} @ {exp.company}</span>
                      </div>
                      
                      <div className="space-y-2">
                        {exp.highlights.map((hl, hlIdx) => (
                          <div key={hlIdx} className="flex gap-2 items-start">
                            <textarea
                              value={hl}
                              onChange={(e) => handleUpdateHighlight(expIdx, hlIdx, e.target.value)}
                              rows={2}
                              className="flex-1 p-2 bg-white dark:bg-slate-800 border border-[#c7c4d8]/20 rounded-xl text-[10.5px] text-slate-700 leading-normal"
                            />
                            <button 
                              onClick={() => handleRemoveHighlight(expIdx, hlIdx)}
                              className="p-1 text-red-500 hover:bg-red-50 rounded-lg shrink-0 mt-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        
                        <button 
                          onClick={() => handleAddHighlight(expIdx)}
                          className="px-2.5 py-1 text-[9.5px] bg-[#eff4ff] text-[#3525cd] rounded-lg hover:bg-indigo-50 transition-all font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Milestone</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Tags Catalog */}
              <div className="glass-card rounded-2xl p-5 border border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 shadow-sm space-y-3">
                <label className="block text-[10px] font-bold text-[#0b1c30] dark:text-slate-300 uppercase">Core Skills Tags</label>
                
                <form onSubmit={handleAddSkill} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="e.g. SQL Analytics"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="flex-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-[#c7c4d8]/30 rounded-xl text-xs"
                  />
                  <button 
                    type="submit" 
                    className="p-2 bg-[#3525cd] text-white rounded-xl hover:scale-105 transition-transform shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {skills.map(sk => (
                    <span key={sk} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50/50 dark:bg-slate-800 text-[#3525cd] dark:text-cyan-400 border border-[#c7c4d8]/20 rounded-lg text-[10.5px] font-bold">
                      <span>{sk}</span>
                      <button type="button" onClick={() => handleRemoveSkill(sk)} className="text-[#3525cd]/60 hover:text-red-500 font-bold text-[9px] cursor-pointer">×</button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Resume Live Preview A4 Column - Column span 7 */}
            <div className="lg:col-span-7 flex flex-col space-y-4">
              
              {/* Template Toggles Navbar */}
              <div className="flex justify-between items-center print:hidden">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                  Live Canvas Preview
                </h3>

                {/* Templates selectors */}
                <div className="flex gap-1.5 bg-indigo-50 dark:bg-indigo-950/20 p-1 rounded-full border border-indigo-100/50">
                  <button 
                    onClick={() => setActiveTemplate('corporate')}
                    className={`px-3 py-1 rounded-full text-[9.5px] font-black uppercase transition-all cursor-pointer ${activeTemplate === 'corporate' ? 'bg-[#3525cd] text-white shadow-sm' : 'text-[#3525cd] hover:bg-indigo-100/50'}`}
                  >
                    Corporate
                  </button>
                  <button 
                    onClick={() => setActiveTemplate('modern')}
                    className={`px-3 py-1 rounded-full text-[9.5px] font-black uppercase transition-all cursor-pointer ${activeTemplate === 'modern' ? 'bg-[#3525cd] text-white shadow-sm' : 'text-[#3525cd] hover:bg-indigo-100/50'}`}
                  >
                    Modern Glow
                  </button>
                  <button 
                    onClick={() => setActiveTemplate('minimalist')}
                    className={`px-3 py-1 rounded-full text-[9.5px] font-black uppercase transition-all cursor-pointer ${activeTemplate === 'minimalist' ? 'bg-[#3525cd] text-white shadow-sm' : 'text-[#3525cd] hover:bg-indigo-100/50'}`}
                  >
                    Minimalist
                  </button>
                </div>
              </div>

              {/* Styled Resume Preview A4 Canvas Card */}
              <div className={`
                bg-white dark:bg-slate-900 border rounded-2xl p-10 shadow-md min-h-[700px] font-serif relative overflow-hidden transition-all
                ${activeTemplate === 'corporate' ? 'border-[#c7c4d8]/40 dark:border-white/10' : ''}
                ${activeTemplate === 'modern' ? 'border-[#3525cd] dark:border-indigo-800' : ''}
                ${activeTemplate === 'minimalist' ? 'border-none shadow-none p-6 font-sans' : ''}
                print:border-none print:shadow-none print:p-0 print:min-h-0
              `}>
                
                {/* Modern Glow layout background light */}
                {activeTemplate === 'modern' && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#4f46e5]/10 rounded-full blur-2xl pointer-events-none" />
                )}

                <div className="space-y-6">
                  
                  {/* Header template structures */}
                  <div className={`
                    pb-4 border-b border-slate-100 dark:border-slate-800/80
                    ${activeTemplate === 'minimalist' ? 'text-left' : 'text-center'}
                    ${activeTemplate === 'modern' ? 'border-l-4 border-l-[#3525cd] pl-4 text-left' : ''}
                  `}>
                    <h2 className="text-xl font-bold tracking-tight text-[#0b1c30] dark:text-slate-200">{name}</h2>
                    <p className="text-[10px] text-[#464555] dark:text-slate-400 mt-1.5 font-sans">
                      {email} &nbsp;|&nbsp; {phone} &nbsp;|&nbsp; San Francisco, CA
                    </p>
                  </div>

                  {/* Professional Summary */}
                  <div className="space-y-1.5 text-left">
                    <h4 className={`
                      text-[10px] font-black uppercase tracking-wider
                      ${activeTemplate === 'corporate' ? 'text-[#3525cd] dark:text-cyan-400' : 'text-slate-800'}
                      ${activeTemplate === 'modern' ? 'text-indigo-600' : ''}
                    `}>
                      Professional Profile
                    </h4>
                    <p className="text-[10.5px] text-[#464555] dark:text-slate-300 leading-relaxed font-sans font-light">
                      {summary}
                    </p>
                  </div>

                  {/* Experience block preview */}
                  <div className="space-y-4 text-left">
                    <h4 className={`
                      text-[10px] font-black uppercase tracking-wider
                      ${activeTemplate === 'corporate' ? 'text-[#3525cd] dark:text-cyan-400' : 'text-slate-800'}
                      ${activeTemplate === 'modern' ? 'text-indigo-600' : ''}
                    `}>
                      Professional Experience
                    </h4>

                    {experiences.map((exp, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-[10px] font-bold text-[#0b1c30] dark:text-slate-200 font-sans">
                          <span>{exp.role} — {exp.company}</span>
                          <span className="font-semibold text-slate-400 font-light">{exp.duration}</span>
                        </div>
                        <ul className="list-disc pl-4 space-y-1 text-[10.5px] text-[#464555] dark:text-slate-300 leading-relaxed font-sans font-light">
                          {exp.highlights.map((hl, hlIdx) => (
                            <li key={hlIdx}>{hl}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Skills Section */}
                  <div className="space-y-2 text-left pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <h4 className={`
                      text-[10px] font-black uppercase tracking-wider
                      ${activeTemplate === 'corporate' ? 'text-[#3525cd] dark:text-cyan-400' : 'text-slate-800'}
                      ${activeTemplate === 'modern' ? 'text-indigo-600' : ''}
                    `}>
                      Technical Expertise
                    </h4>
                    
                    <div className="flex flex-wrap gap-1.5 font-sans pt-0.5">
                      {skills.map(sk => (
                        <span 
                          key={sk} 
                          className="px-2 py-0.5 bg-[#eff4ff] dark:bg-slate-850 text-[9.5px] font-semibold text-slate-700 dark:text-slate-400 rounded-md"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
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
