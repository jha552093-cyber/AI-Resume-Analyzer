'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  BarChart3, 
  BrainCircuit, 
  ArrowLeftRight, 
  Settings, 
  HelpCircle, 
  LogOut, 
  UploadCloud,
  Briefcase,
  FileEdit
} from 'lucide-react';

interface SidebarProps {
  onUploadClick?: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ onUploadClick, isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'ATS Analysis', path: '/analysis', icon: BarChart3 },
    { name: 'Skill Gap', path: '/skill-gap', icon: BrainCircuit },
    { name: 'Job Match', path: '/job-match', icon: ArrowLeftRight },
    { name: 'Resume Builder', path: '/builder', icon: FileEdit },
    { name: 'Recruiter Mode', path: '/recruiter', icon: Briefcase },
  ];

  const handleLogout = () => {
    localStorage.removeItem('session_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_name');
    router.push('/');
  };

  const baseSidebarClass = `
    w-64 fixed left-0 top-0 h-screen p-4 flex flex-col space-y-4
    bg-[#f8f9ff]/60 dark:bg-[#0f172a]/60 backdrop-blur-2xl 
    border-r border-[#c7c4d8]/20 dark:border-white/5 
    shadow-xl z-40 transition-transform duration-300 lg:translate-x-0
  `;

  const finalSidebarClass = `${baseSidebarClass} ${isOpen ? 'translate-x-0' : '-translate-x-full'}`;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={finalSidebarClass}>
        {/* Logo Section */}
        <div className="px-4 py-6 flex flex-col items-center border-b border-[#c7c4d8]/20 dark:border-white/5">
          <div className="w-12 h-12 bg-gradient-to-tr from-[#3525cd] to-[#06b6d4] rounded-xl flex items-center justify-center mb-3 shadow-lg shadow-indigo-500/20">
            <BrainCircuit className="text-white w-7 h-7" />
          </div>
          <Link href="/">
            <h1 className="text-xl font-black text-[#3525cd] dark:text-[#f8f9ff] tracking-tight hover:opacity-90 transition-opacity">ResumeAI Pro</h1>
          </Link>
          <p className="text-[10px] font-bold text-[#777587] dark:text-[#c7c4d8] uppercase tracking-widest mt-1">Recruiter Grade</p>
        </div>

        {/* Navigation Items */}
        <nav className="flex-grow space-y-1.5 px-2 py-4 overflow-y-auto">
          {menuItems.map(item => {
            const isActive = pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link 
                key={item.path}
                href={item.path}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-[#4f46e5]/10 dark:bg-[#4f46e5]/20 text-[#3525cd] dark:text-[#c3c0ff] font-semibold border-l-4 border-[#3525cd]' 
                    : 'text-[#464555] dark:text-[#c7c4d8] hover:text-[#0b1c30] dark:hover:text-[#f8f9ff] hover:bg-[#e5eeff]/50 dark:hover:bg-[#213145]/30'
                  }
                `}
                onClick={onClose}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#3525cd] dark:text-[#c3c0ff]' : ''}`} />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Panel Actions */}
        <div className="px-2 space-y-2 border-t border-[#c7c4d8]/20 dark:border-white/5 pt-4">
          <button 
            onClick={() => {
              if (onUploadClick) onUploadClick();
              else router.push('/dashboard?upload=true');
              if (onClose) onClose();
            }}
            className="
              w-full py-3 px-4 flex items-center justify-center space-x-2 
              bg-gradient-to-r from-[#3525cd] to-[#4f46e5] text-white font-bold rounded-xl 
              shadow-lg shadow-indigo-500/20 hover:scale-[1.01] hover:brightness-105 active:scale-95 transition-all
            "
          >
            <UploadCloud className="w-5 h-5" />
            <span className="text-xs font-semibold">Upload New Resume</span>
          </button>

          <div className="space-y-1">
            <Link 
              href="/dashboard?help=true"
              className="flex items-center space-x-3 px-4 py-2.5 text-[#464555] dark:text-[#c7c4d8] hover:bg-[#e5eeff]/50 dark:hover:bg-[#213145]/30 rounded-xl transition-colors"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="text-xs font-medium">Help Center</span>
            </Link>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-2.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-colors text-left"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-xs font-medium">Log Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
