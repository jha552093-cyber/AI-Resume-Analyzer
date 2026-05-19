'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, LogIn, ArrowRight, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, password })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      // Save session in local storage for instant access across client routes
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);

      // Redirect directly to dashboard
      router.push('/dashboard');
    } catch (e: any) {
      setError(e.message || 'An error occurred during sign in');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('alex.rivera@design.com');
    setPassword('demo1234');
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4 bg-[#f8f9ff] dark:bg-slate-950 hero-gradient">
      {/* Background Decorative Grids */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      
      {/* Glowing Blob */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4f46e5]/10 dark:bg-[#4f46e5]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-3 group">
            <span className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5.5 h-5.5" />
            </span>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              ResumeAI Pro
            </span>
          </Link>
          <h2 className="text-xl font-bold text-[#0b1c30] dark:text-[#f8f9ff] tracking-tight">
            Welcome back to your career engine
          </h2>
          <p className="text-xs text-[#464555] dark:text-[#777587] mt-1.5">
            Optimize, match, and craft your recruiter-grade assets.
          </p>
        </div>

        {/* Auth Card */}
        <div className="glass-card rounded-2xl p-8 border border-[#c7c4d8]/40 dark:border-white/10 shadow-xl bg-white/80 dark:bg-slate-900/80">
          {error && (
            <div className="mb-6 p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-950/50 rounded-xl text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-red-500">error</span>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#0b1c30] dark:text-slate-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777587] dark:text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.rivera@design.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#eff4ff] dark:bg-slate-800/80 border-none rounded-xl text-xs text-[#0b1c30] dark:text-[#f8f9ff] focus:ring-2 focus:ring-[#3525cd]/20 focus:outline-none transition-all placeholder:text-[#777587]/60"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-[#0b1c30] dark:text-slate-300">
                  Password
                </label>
                <a href="#" className="text-[10px] text-primary dark:text-cyan-400 hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777587] dark:text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#eff4ff] dark:bg-slate-800/80 border-none rounded-xl text-xs text-[#0b1c30] dark:text-[#f8f9ff] focus:ring-2 focus:ring-[#3525cd]/20 focus:outline-none transition-all placeholder:text-[#777587]/60"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#3525cd] hover:bg-[#3323cc] disabled:bg-indigo-400 text-white rounded-xl font-semibold text-xs transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-2 group cursor-pointer"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <LogIn className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Pre-fill */}
          <div className="mt-6 pt-5 border-t border-[#c7c4d8]/20 dark:border-white/5 text-center">
            <button
              onClick={fillDemoCredentials}
              className="px-4 py-2 rounded-xl border border-indigo-200 dark:border-indigo-950 bg-indigo-50/50 dark:bg-indigo-950/20 text-[#3525cd] dark:text-cyan-400 text-[11px] font-semibold hover:bg-indigo-100/50 dark:hover:bg-indigo-950/40 transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Autofill Demo Credentials</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[11px] text-[#464555] dark:text-[#777587] mt-6">
          Don't have an account?{' '}
          <Link href="/signup" className="text-primary dark:text-cyan-400 font-semibold hover:underline">
            Sign Up Now
          </Link>
        </p>
      </div>
    </div>
  );
}
