'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ScoreRing from '@/components/ScoreRing';
import { 
  Search, 
  Sparkles, 
  ArrowUpRight, 
  Filter, 
  User, 
  MapPin, 
  Award,
  Layers,
  ChevronRight,
  TrendingUp,
  Sliders,
  CheckCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Candidate {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  atsScore: number;
  skills: string[];
  avatar: string;
}

export default function RecruiterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);
  const [hireSuccess, setHireSuccess] = useState<string | null>(null);

  const candidates: Candidate[] = [
    {
      id: '1',
      name: 'Alex Rivera',
      role: 'Senior Product Designer',
      company: 'TechFlow Inc.',
      location: 'San Francisco, CA',
      atsScore: 94,
      skills: ['Figma prototyping', 'UI/UX Design', 'User Research', 'Design Systems (DLS)', 'WCAG Accessibility'],
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      id: '2',
      name: 'Sophia Chen',
      role: 'Frontend Engineer',
      company: 'DevGrid Co.',
      location: 'Seattle, WA',
      atsScore: 92,
      skills: ['React Component structure', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Figma design variables'],
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      id: '3',
      name: 'Marcus Vance',
      role: 'Technical Product Manager',
      company: 'SaaS-Link Systems',
      location: 'Austin, TX',
      atsScore: 78,
      skills: ['Strategic Roadmapping', 'SQL Analytics', 'Agile/Scrum', 'A/B Experimentation frameworks'],
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      id: '4',
      name: 'Chloe Zhao',
      role: 'Product Designer',
      company: 'PixelCraft agency',
      location: 'New York, NY',
      atsScore: 89,
      skills: ['Figma prototyping', 'User Research', 'Wireframing', 'Typography Layouts', 'Usability Testing'],
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  ];

  useEffect(() => {
    // Filter candidates in real-time
    const q = searchQuery.toLowerCase().trim();
    if (!q) {
      setFilteredCandidates(candidates);
      if (candidates.length > 0 && !selectedCandidate) {
        setSelectedCandidate(candidates[0]);
      }
      return;
    }

    const filtered = candidates.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.role.toLowerCase().includes(q) || 
      c.skills.some(s => s.toLowerCase().includes(q))
    );

    setFilteredCandidates(filtered);
    if (filtered.length > 0) {
      setSelectedCandidate(filtered[0]);
    } else {
      setSelectedCandidate(null);
    }
  }, [searchQuery]);

  const handleHire = (name: string) => {
    setHireSuccess(name);
    
    // Celebrate hiring a quantified candidate!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setHireSuccess(null);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex">
      {/* Navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-grow lg:pl-64 flex flex-col min-h-screen overflow-x-hidden">
        <Header title="Recruiter Portfolio Dashboard" />

        <main className="flex-1 p-6 space-y-6 max-w-container-max mx-auto w-full">
          {/* Section description */}
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#0b1c30] dark:text-slate-200">Candidate Portfolio Sandbox</h2>
            <p className="text-xs text-[#777587]">Audits, rank, and query parsed portfolios based on quantified skill penetrations.</p>
          </div>

          {/* Hiring Success Banner */}
          {hireSuccess && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 rounded-2xl text-xs flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <div>
                  <strong className="font-bold">Hiring Offer Initiated!</strong>
                  <span className="ml-1 text-[11px] text-emerald-800/80">
                    Successfully shortlisted and pre-approved {hireSuccess} for recruiter interview calls.
                  </span>
                </div>
              </div>
              <span className="text-[10px] uppercase font-black bg-emerald-100 px-2 py-0.5 rounded">Active State</span>
            </div>
          )}

          {/* Filters navbar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 border border-[#c7c4d8]/30 dark:border-white/5 p-4 rounded-2xl shadow-sm">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777587] dark:text-slate-400" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search candidates by name, role, or specific skills (e.g. Figma, SQL, WCAG)..."
                className="w-full pl-10 pr-4 py-2 bg-[#eff4ff] dark:bg-slate-800 border-none rounded-xl text-xs focus:ring-2 focus:ring-[#3525cd]/20"
              />
            </div>

            <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-end">
              <button className="px-3.5 py-2 bg-indigo-50 border border-indigo-200 text-[#3525cd] rounded-xl text-xs font-bold hover:bg-indigo-100 transition-all flex items-center gap-1.5 cursor-pointer">
                <Filter className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>
              
              <button className="px-3.5 py-2 bg-[#3525cd] text-white rounded-xl text-xs font-bold hover:brightness-105 transition-all flex items-center gap-1.5 cursor-pointer">
                <Sliders className="w-3.5 h-3.5" />
                <span>Sort by Score</span>
              </button>
            </div>
          </div>

          {/* Main workspace layout: Left list of portfolios, right details panel */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            
            {/* Portfolios list - Column span 7 */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                  Shortlisted Talent Profiles ({filteredCandidates.length})
                </h3>
              </div>

              <div className="space-y-3.5">
                {filteredCandidates.map(cand => (
                  <div 
                    key={cand.id}
                    onClick={() => setSelectedCandidate(cand)}
                    className={`
                      glass-card rounded-2xl p-5 border cursor-pointer transition-all flex items-center justify-between gap-4
                      ${selectedCandidate?.id === cand.id 
                        ? 'border-[#3525cd] bg-white dark:bg-slate-900 shadow-md scale-[1.01]' 
                        : 'border-[#c7c4d8]/30 bg-white/70 dark:bg-slate-900/60 hover:border-slate-400 dark:hover:border-slate-700'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3.5">
                      <img 
                        src={cand.avatar} 
                        alt={cand.name}
                        className="w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 shrink-0" 
                      />
                      
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-[#0b1c30] dark:text-slate-200">{cand.name}</h4>
                        <p className="text-[10.5px] text-[#464555] dark:text-slate-400">{cand.role} &nbsp;•&nbsp; <strong className="font-semibold text-slate-500">{cand.company}</strong></p>
                        
                        <div className="flex flex-wrap gap-1 pt-1.5">
                          {cand.skills.slice(0, 3).map(sk => (
                            <span key={sk} className="px-2 py-0.5 bg-slate-50 dark:bg-slate-800 text-[9px] font-semibold text-slate-500 rounded-md">
                              {sk}
                            </span>
                          ))}
                          {cand.skills.length > 3 && (
                            <span className="px-1.5 py-0.5 bg-indigo-50 text-[9px] font-bold text-[#3525cd] rounded-md">
                              +{cand.skills.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-black text-[#0b1c30] dark:text-slate-200">{cand.atsScore}%</span>
                        <span className="text-[8px] text-[#777587] uppercase font-bold tracking-wider">ATS Score</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    </div>
                  </div>
                ))}

                {filteredCandidates.length === 0 && (
                  <div className="glass-card rounded-2xl p-12 border border-[#c7c4d8]/30 bg-white/70 text-center flex flex-col items-center gap-2 text-[#777587] py-20">
                    <User className="w-8 h-8 text-[#c7c4d8]" />
                    <p className="text-xs font-bold">No candidates found matching query.</p>
                    <p className="text-[10px]">Try entering "Figma", "SQL", or "Accessibility" in the filter search.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Details Panel - Column span 5 */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#777587]">
                Audit Profile Inspection
              </h3>

              {selectedCandidate ? (
                <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white dark:bg-slate-900 shadow-md space-y-5 animate-in fade-in duration-300">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3 items-center">
                      <img 
                        src={selectedCandidate.avatar} 
                        alt={selectedCandidate.name} 
                        className="w-14 h-14 rounded-full border border-[#c7c4d8]/20"
                      />
                      
                      <div>
                        <h4 className="text-sm font-bold text-[#0b1c30] dark:text-slate-200">{selectedCandidate.name}</h4>
                        <div className="flex items-center gap-1 text-[10.5px] text-[#777587] mt-0.5">
                          <MapPin className="w-3 h-3" />
                          <span>{selectedCandidate.location}</span>
                        </div>
                      </div>
                    </div>

                    <ScoreRing score={selectedCandidate.atsScore} size={64} strokeWidth={6} color="indigo" />
                  </div>

                  <div className="space-y-4 pt-3 border-t border-[#c7c4d8]/10 dark:border-white/5">
                    <div className="space-y-1">
                      <span className="text-[10px] text-[#777587] font-bold uppercase tracking-wider">Candidate Relevancy Rating</span>
                      <p className="text-xs text-[#0b1c30] dark:text-slate-300">
                        Top candidate parsed with <strong className="text-[#3525cd] dark:text-cyan-400 font-bold">90%+ structural metrics</strong>. Highly aligned to Senior postings requiring Design Systems variables.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] text-[#777587] font-bold uppercase tracking-wider block">Full Skills Inventory ({selectedCandidate.skills.length})</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCandidate.skills.map(sk => (
                          <span key={sk} className="px-2.5 py-1 bg-indigo-50/50 dark:bg-slate-800 text-[#3525cd] dark:text-cyan-400 border border-[#c7c4d8]/20 rounded-lg text-[10.5px] font-bold">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button 
                      onClick={() => handleHire(selectedCandidate.name)}
                      className="w-full py-2.5 bg-[#3525cd] hover:bg-[#3323cc] text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-500/10 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Award className="w-4 h-4" />
                      <span>Initiate Recruiter Screening Call</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 text-center flex flex-col justify-center items-center py-20 text-[#777587] gap-2">
                  <User className="w-8 h-8 text-[#c7c4d8]" />
                  <p className="text-xs">Select a candidate to inspect audit metrics.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
