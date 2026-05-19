'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Bell, HelpCircle, Menu, LogOut, User } from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  onMenuToggle?: () => void;
  title?: string;
}

export default function Header({ onMenuToggle, title = 'ResumeAI Pro' }: HeaderProps) {
  const router = useRouter();
  const [userName, setUserName] = useState('Alex Rivera');
  const [userEmail, setUserEmail] = useState('alex.rivera@design.com');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem('user_name');
    const savedEmail = localStorage.getItem('user_email');
    if (savedName) setUserName(savedName);
    if (savedEmail) setUserEmail(savedEmail);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('session_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_name');
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-30 w-full h-16 px-6 bg-[#f8f9ff]/80 dark:bg-[#0f172a]/80 backdrop-blur-xl border-b border-[#c7c4d8]/20 dark:border-white/5 flex items-center justify-between shadow-sm">
      {/* Left: Mobile Toggle & Brand */}
      <div className="flex items-center space-x-3">
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 hover:bg-[#e5eeff] dark:hover:bg-[#213145]/30 rounded-xl text-[#0b1c30] dark:text-[#f8f9ff] transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="lg:hidden font-black text-lg bg-clip-text text-transparent bg-gradient-to-r from-[#3525cd] to-[#00687a]">
          ResumeAI
        </span>
        <h2 className="hidden lg:block text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#3525cd] to-[#00687a] dark:from-[#c3c0ff] dark:to-[#06b6d4]">
          {title}
        </h2>
      </div>

      {/* Right: Search & Actions */}
      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <input 
            type="text" 
            placeholder="Search insights..." 
            className="
              pl-10 pr-4 py-1.5 bg-[#eff4ff] dark:bg-[#1e293b] border-none rounded-full 
              text-xs text-[#0b1c30] dark:text-[#f8f9ff] w-64 focus:ring-2 focus:ring-[#3525cd]/20 transition-all
            "
          />
          <Search className="w-4 h-4 text-[#777587] absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-[#e5eeff] dark:hover:bg-[#213145]/30 rounded-xl text-[#464555] dark:text-[#c7c4d8] transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 glass-card rounded-2xl shadow-2xl p-4 border border-[#c7c4d8]/20 dark:border-white/5 bg-white/95 dark:bg-slate-900/95 z-50">
              <h4 className="text-xs font-bold text-[#0b1c30] dark:text-[#f8f9ff] mb-2 uppercase tracking-wider">Notifications</h4>
              <div className="space-y-2.5">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-950/20 rounded-xl">
                  <p className="text-xs font-semibold text-indigo-950 dark:text-indigo-200">Analysis Ready</p>
                  <p className="text-[10px] text-[#777587] mt-0.5">Your resume was analyzed. ATS score: 84%.</p>
                </div>
                <div className="p-2 bg-cyan-50 dark:bg-cyan-950/20 rounded-xl">
                  <p className="text-xs font-semibold text-cyan-950 dark:text-cyan-200">New Job Match Recommendation</p>
                  <p className="text-[10px] text-[#777587] mt-0.5">Add WCAG keyword to boost Airbnb match rate by 12%.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Help */}
        <Link 
          href="/dashboard?help=true"
          className="p-2 hover:bg-[#e5eeff] dark:hover:bg-[#213145]/30 rounded-xl text-[#464555] dark:text-[#c7c4d8] transition-colors"
        >
          <HelpCircle className="w-5 h-5" />
        </Link>

        {/* Profile Avatar */}
        <div className="relative">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center focus:outline-none"
          >
            <div className="h-8 w-8 rounded-full overflow-hidden border-2 border-[#3525cd]/20 shadow-sm hover:scale-105 active:scale-95 transition-all">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuANGeoAJoDJf7nx5ki2SxbH_NfJRvYUAHcBoFoiJisyd0ivHwlOwJNxWZf0YM1dL3-qNFGmDoq3_z3TMGkU4bWcI4W0VYxMQNp-Vr5CogUxL1_Bim5DJkFAk5JhOTIZIw8T7tERvXqmFFQWitN-C1FoN3-rPHciFbw3uzSg9VVRAINmJsoCWY2dwqn8TlHDQIdpAMb3DIdUe5SWzhMuc3XC3-RKPve-n5t0VlYyT3gqSRs6RIR0Nb5jA7MXVaIW-TrlTt-KY2oSWf8" 
                alt="User Avatar"
                className="w-full h-full object-cover"
              />
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 glass-card rounded-2xl shadow-2xl p-2 border border-[#c7c4d8]/20 dark:border-white/5 bg-white/95 dark:bg-slate-900/95 z-50">
              <div className="px-3 py-2 border-b border-[#c7c4d8]/10 dark:border-white/5 mb-1">
                <p className="text-xs font-bold text-[#0b1c30] dark:text-[#f8f9ff] truncate">{userName}</p>
                <p className="text-[10px] text-[#777587] dark:text-[#c7c4d8] truncate mt-0.5">{userEmail}</p>
              </div>
              
              <button 
                onClick={() => {
                  setShowProfileMenu(false);
                  router.push('/dashboard');
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-[#464555] dark:text-[#c7c4d8] hover:bg-[#e5eeff]/50 dark:hover:bg-[#213145]/30 rounded-xl transition-colors text-left"
              >
                <User className="w-4 h-4" />
                <span>My Dashboard</span>
              </button>

              <button 
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-colors text-left"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
