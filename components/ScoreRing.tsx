'use client';

import React, { useEffect, useState } from 'react';

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  subLabel?: string;
  animate?: boolean;
  color?: 'indigo' | 'teal' | 'cyan' | 'amber' | 'emerald' | string;
}

export default function ScoreRing({
  score,
  size = 192,
  strokeWidth = 12,
  label = 'ATS Score',
  subLabel,
  animate = true,
  color = 'indigo'
}: ScoreRingProps) {
  const [offset, setOffset] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const targetOffset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference;
    if (animate) {
      const timer = setTimeout(() => {
        setOffset(targetOffset);
      }, 150);
      return () => clearTimeout(timer);
    } else {
      setOffset(targetOffset);
    }
  }, [score, circumference, animate]);

  // Gradient stops mapping based on color props
  const colorMaps: Record<string, { start: string; end: string }> = {
    indigo: { start: '#3525cd', end: '#06b6d4' },
    teal: { start: '#00687a', end: '#4cd7f6' },
    cyan: { start: '#06b6d4', end: '#57dffe' },
    amber: { start: '#7e3000', end: '#ffb695' },
    emerald: { start: '#059669', end: '#34d399' }
  };

  const gradientColors = colorMaps[color] || colorMaps.indigo;
  const gradientId = `atsRingGradient-${color}`;

  // Determine status chip
  const getStatusText = (s: number) => {
    if (s >= 85) return { text: 'Excellent', class: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400' };
    if (s >= 70) return { text: 'Good Alignment', class: 'bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-cyan-400' };
    if (s >= 50) return { text: 'Needs Work', class: 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400' };
    return { text: 'Critical Gaps', class: 'bg-rose-100 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400' };
  };

  const status = getStatusText(score);

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="mb-3">
        <span className="text-label-sm font-bold uppercase tracking-widest text-[#777587] dark:text-[#c7c4d8]">{label}</span>
      </div>
      
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90">
          {/* Background circle */}
          <circle
            className="text-[#e5eeff] dark:text-[#213145]/40"
            cx={size / 2}
            cy={size / 2}
            fill="transparent"
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            className="transition-all duration-1000 ease-out"
            cx={size / 2}
            cy={size / 2}
            fill="transparent"
            r={radius}
            stroke={`url(#${gradientId})`}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            strokeWidth={strokeWidth}
          />
          <defs>
            <linearGradient id={gradientId} x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor={gradientColors.start} />
              <stop offset="100%" stopColor={gradientColors.end} />
            </linearGradient>
          </defs>
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold text-[#0b1c30] dark:text-[#f8f9ff] leading-none">
            {score}%
          </span>
          {subLabel ? (
            <span className="text-[10px] font-bold text-[#777587] mt-1 uppercase tracking-wider">{subLabel}</span>
          ) : (
            <span className={`text-[9px] font-black px-2 py-0.5 rounded-full mt-2 uppercase tracking-wider ${status.class}`}>
              {status.text}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
