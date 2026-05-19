'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Sparkles, 
  Upload, 
  ArrowRight, 
  CheckCircle, 
  Layers, 
  ShieldCheck, 
  Search, 
  TrendingUp, 
  Zap, 
  MessageSquare,
  FileText
} from 'lucide-react';

export default function LandingPage() {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await uploadFile(e.target.files[0]);
    }
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', 'demo-user-alex');

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        body: formData
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to parse resume');

      // Create session and set loaded resume state
      const mockUser = { id: 'demo-user-alex', name: 'Alex Rivera', email: 'alex.rivera@design.com' };
      localStorage.setItem('user', JSON.stringify(mockUser));
      localStorage.setItem('token', 'session_mock_token_demo_user');
      localStorage.setItem('latestResumeId', data.resumeId);

      router.push(`/dashboard?resumeId=${data.resumeId}`);
    } catch (e: any) {
      setError(e.message || 'Error occurred during parsing. Please try uploading another file or try the Demo.');
    } finally {
      setUploading(false);
    }
  };

  const launchDemo = () => {
    // Seed standard mock session for immediate login bypass
    const mockUser = { id: 'demo-user-alex', name: 'Alex Rivera', email: 'alex.rivera@design.com' };
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', 'session_mock_token_demo_user');
    
    // Push directly to pre-loaded dashboard
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f9ff] text-[#0b1c30] hero-gradient font-sans">
      {/* Header navbar */}
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-gutter h-16 max-w-container-max mx-auto bg-white/75 backdrop-blur-xl border-b border-white/20 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 bg-[#3525cd] rounded-lg flex items-center justify-center text-white font-bold">
            <Sparkles className="w-4.5 h-4.5" />
          </span>
          <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#3525cd] to-[#00687a] tracking-tight">
            ResumeAI Pro
          </span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#features" className="text-xs font-semibold text-[#464555] hover:text-[#3525cd] transition-colors">Features</a>
          <a href="#how-it-works" className="text-xs font-semibold text-[#464555] hover:text-[#3525cd] transition-colors">Workflow</a>
          <a href="#pricing" className="text-xs font-semibold text-[#464555] hover:text-[#3525cd] transition-colors">Pricing</a>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login" className="text-xs font-bold text-[#3525cd] hover:text-indigo-800 transition-colors px-3 py-1.5 rounded-lg">
            Login
          </Link>
          <button 
            onClick={launchDemo} 
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-50 border border-indigo-200 text-[#3525cd] rounded-full text-xs font-bold hover:bg-indigo-100 transition-all cursor-pointer shadow-sm"
          >
            <span>Try Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main hero page content */}
      <main className="flex-1 max-w-container-max mx-auto px-gutter w-full">
        {/* Hero Section */}
        <section className="pt-16 pb-20 lg:pt-24 lg:pb-32 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#57dffe]/10 text-[#006172] rounded-full text-[11px] font-bold border border-cyan-200">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600 animate-pulse" />
              Recruiter-Grade AI Audit Engine v4.2
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0b1c30] leading-[1.1]">
              Analyze Your Resume <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3525cd] to-[#00687a]">
                with Recruiter AI
              </span>
            </h1>
            
            <p className="text-sm sm:text-base text-[#464555] max-w-xl leading-relaxed">
              Compare your profile against corporate job descriptions, isolate critical ATS keyword gaps, rewrite bullet points with the Google XYZ formula, and secure interviews.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => fileInputRef.current?.click()} 
                className="px-6 py-3 bg-[#3525cd] hover:bg-[#3323cc] text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/20 inline-flex items-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Upload PDF Resume
              </button>
              
              <button 
                onClick={launchDemo} 
                className="px-6 py-3 bg-white border border-[#c7c4d8]/40 hover:bg-[#eff4ff]/30 text-[#0b1c30] rounded-xl text-xs font-bold transition-all inline-flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Interactive Demo Profile</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick metrics badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#c7c4d8]/30 max-w-lg">
              <div>
                <p className="text-2xl font-black text-[#3525cd]">98%</p>
                <p className="text-[10px] text-[#777587] font-semibold uppercase tracking-wider">ATS Score Peak</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#00687a]">15x</p>
                <p className="text-[10px] text-[#777587] font-semibold uppercase tracking-wider">Interview Matches</p>
              </div>
              <div>
                <p className="text-2xl font-black text-amber-600">3.2s</p>
                <p className="text-[10px] text-[#777587] font-semibold uppercase tracking-wider">Audit Parsing Speed</p>
              </div>
            </div>
          </div>

          {/* Interactive Drag & Drop Upload Widget */}
          <div className="lg:col-span-5">
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`
                glass-card rounded-2xl p-8 border-2 border-dashed transition-all relative flex flex-col items-center justify-center min-h-[340px] text-center
                ${dragActive ? 'border-[#3525cd] bg-indigo-50/20' : 'border-[#c7c4d8]/50'}
                ${uploading ? 'pointer-events-none' : ''}
              `}
            >
              <input 
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
              />

              {uploading ? (
                <div className="space-y-4">
                  <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                    <div className="absolute inset-0 border-4 border-indigo-100 rounded-full" />
                    <div className="absolute inset-0 border-4 border-[#3525cd] border-t-transparent rounded-full animate-spin" />
                    <Upload className="w-6 h-6 text-[#3525cd]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1c30]">Extracting PDF Buffers...</h4>
                    <p className="text-[11px] text-[#777587] mt-1">Running weak verb algorithms & ATS scans</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#3525cd] mb-4 shadow-sm border border-indigo-100/50">
                    <Upload className="w-6 h-6" />
                  </div>

                  <h3 className="text-sm font-bold text-[#0b1c30]">Drag & drop your resume</h3>
                  <p className="text-[11px] text-[#777587] mt-1 max-w-[240px] mx-auto leading-relaxed">
                    Supports PDF, DOCX, or Plain Text. Safe, private, and encrypted.
                  </p>

                  <button 
                    onClick={() => fileInputRef.current?.click()} 
                    className="mt-6 px-4 py-2 bg-[#3525cd]/10 text-[#3525cd] border border-indigo-200 rounded-xl text-xs font-bold hover:bg-indigo-50 transition-all cursor-pointer"
                  >
                    Select File
                  </button>
                </>
              )}

              {error && (
                <div className="absolute bottom-4 left-4 right-4 p-2.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-[10px] font-semibold text-center flex items-center justify-center gap-1 animate-in fade-in">
                  <span className="material-symbols-outlined text-[14px]">warning</span>
                  <span>{error}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Bento Grid Features Layout Section */}
        <section id="features" className="py-16 border-t border-[#c7c4d8]/20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0b1c30]">
              Engineered with Recruiter-Grade Analytics
            </h2>
            <p className="text-xs sm:text-sm text-[#777587] mt-2">
              Every card below mirrors standard application auditing logic utilized in Fortune 500 portals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-indigo-50 text-[#3525cd] rounded-xl flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0b1c30]">ATS Score Optimization</h3>
                <p className="text-[11px] text-[#777587] mt-2 leading-relaxed">
                  Extract resume text dynamically to calculate key compatibility ratings across keyword clusters, structural formatting density, and active verb ratios.
                </p>
              </div>
              <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all cursor-pointer" onClick={launchDemo}>
                Explore Dashboards <ArrowRight className="w-3 h-3" />
              </span>
            </div>

            {/* Feature 2 */}
            <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-cyan-50 text-[#00687a] rounded-xl flex items-center justify-center mb-4">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0b1c30]">Job Comparative Analyzer</h3>
                <p className="text-[11px] text-[#777587] mt-2 leading-relaxed">
                  Paste job descriptions directly alongside your parsed profiles. Our platform generates direct side-by-side gap metrics, missing skill chips, and optimization alerts.
                </p>
              </div>
              <span className="text-[10px] text-[#00687a] font-bold uppercase tracking-wider mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all cursor-pointer" onClick={launchDemo}>
                Match Jobs Now <ArrowRight className="w-3 h-3" />
              </span>
            </div>

            {/* Feature 3 */}
            <div className="glass-card rounded-2xl p-6 border border-[#c7c4d8]/30 bg-white/70 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#0b1c30]">Interactive Career Coach</h3>
                <p className="text-[11px] text-[#777587] mt-2 leading-relaxed">
                  A persistent drawer coach using state-of-the-art career knowledge to instantly rewrite passive bullets, practice behavioral mock interviews, or draft custom cover letters.
                </p>
              </div>
              <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all cursor-pointer" onClick={launchDemo}>
                Chat with Coach <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </section>

        {/* 3-Step Timeline section */}
        <section id="how-it-works" className="py-16 border-t border-[#c7c4d8]/20 bg-gradient-to-r from-transparent via-[#eff4ff]/30 to-transparent">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0b1c30]">
              Three Steps to Job Offers
            </h2>
            <p className="text-xs sm:text-sm text-[#777587] mt-2">
              Our automated recruitment optimization processes deliver immediate competitive advantages.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="space-y-3 relative z-10">
              <div className="w-12 h-12 bg-[#3525cd] text-white rounded-full flex items-center justify-center font-black shadow-md shadow-indigo-600/10">1</div>
              <h4 className="text-sm font-bold text-[#0b1c30]">Upload & Audit</h4>
              <p className="text-[11px] text-[#777587] leading-relaxed">
                Drop your current resume file into our parser. Within seconds, secure a detailed audit detailing structural metrics and low-value verbs.
              </p>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="w-12 h-12 bg-[#00687a] text-white rounded-full flex items-center justify-center font-black shadow-md shadow-cyan-600/10">2</div>
              <h4 className="text-sm font-bold text-[#0b1c30]">Target Job Matching</h4>
              <p className="text-[11px] text-[#777587] leading-relaxed">
                Paste targeted recruiter descriptions. Instantly see your match percentage and discover missing skill keywords desired by the automated crawlers.
              </p>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center font-black shadow-md shadow-amber-600/10">3</div>
              <h4 className="text-sm font-bold text-[#0b1c30]">Optimize & Apply</h4>
              <p className="text-[11px] text-[#777587] leading-relaxed">
                Use the Google XYZ formula to rewrite weak descriptions, download beautiful recruiter-grade formats, and apply with maximum readiness.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Toggles Section */}
        <section id="pricing" className="py-16 border-t border-[#c7c4d8]/20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0b1c30]">
              Unlock Premium Placement Rates
            </h2>
            <p className="text-xs sm:text-sm text-[#777587] mt-2">
              Accelerate your hiring journey. Secure professional-grade features immediately.
            </p>

            {/* Toggle Billing */}
            <div className="inline-flex items-center gap-1.5 p-1 bg-indigo-50 border border-indigo-100 rounded-full mt-6">
              <button 
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${billingCycle === 'monthly' ? 'bg-[#3525cd] text-white' : 'text-[#3525cd] hover:text-indigo-800'}`}
              >
                Monthly Billing
              </button>
              <button 
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold transition-all cursor-pointer ${billingCycle === 'annual' ? 'bg-[#3525cd] text-white' : 'text-[#3525cd] hover:text-indigo-800'}`}
              >
                Annual (Save 30%)
              </button>
            </div>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 pt-4">
            {/* Free Tier */}
            <div className="glass-card rounded-2xl p-8 border border-[#c7c4d8]/30 bg-white/70 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1c30]">Free Starter</h4>
                    <p className="text-[10px] text-[#777587] mt-1">Core audit checks & parser parsing</p>
                  </div>
                  <span className="text-2xl font-black text-[#0b1c30]">$0</span>
                </div>

                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Upload 3 Resumes (PDF / Plain text)</span>
                  </li>
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Calculates general ATS Compatibility</span>
                  </li>
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Standard formatting & word counts review</span>
                  </li>
                </ul>
              </div>

              <button onClick={launchDemo} className="w-full py-2.5 bg-indigo-50 border border-indigo-200 text-[#3525cd] rounded-xl font-bold text-xs hover:bg-indigo-100 transition-all cursor-pointer text-center">
                Get Started Free
              </button>
            </div>

            {/* Premium Tier */}
            <div className="glass-card rounded-2xl p-8 border-2 border-[#3525cd] bg-white shadow-md relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-3.5 right-3.5 px-2.5 py-1 bg-[#3525cd] text-white text-[9px] font-black rounded-full uppercase tracking-wider animate-pulse">
                Most Popular
              </div>

              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="text-sm font-bold text-[#0b1c30]">SaaS Unlimited</h4>
                    <p className="text-[10px] text-[#777587] mt-1">All career-boosting capabilities unlocked</p>
                  </div>
                  <div>
                    <span className="text-2xl font-black text-[#0b1c30]">
                      {billingCycle === 'monthly' ? '$19' : '$13'}
                    </span>
                    <span className="text-[10px] text-[#777587] font-semibold">/mo</span>
                  </div>
                </div>

                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-semibold text-[#0b1c30]">Unlimited Resume Audits & Parsing</span>
                  </li>
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Real-time Job Matching Comparison split</span>
                  </li>
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Unlimited Career Coach conversational audits</span>
                  </li>
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Interactive Document Builder with download</span>
                  </li>
                  <li className="flex items-center gap-2 text-[11px] text-[#464555]">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Google XYZ Bullet Optimization hooks</span>
                  </li>
                </ul>
              </div>

              <button onClick={launchDemo} className="w-full py-2.5 bg-[#3525cd] hover:bg-[#3323cc] text-white rounded-xl font-bold text-xs transition-all shadow-md shadow-indigo-600/10 cursor-pointer text-center">
                Upgrade to SaaS Pro
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Landing footer */}
      <footer className="mt-20 py-8 bg-[#0b1c30] text-slate-400 border-t border-slate-800 text-center">
        <div className="max-w-container-max mx-auto px-gutter flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 ResumeAI Pro Inc. Designed under premium HSL Recruiter Aesthetics.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline" onClick={launchDemo}>Developer Sandbox</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
