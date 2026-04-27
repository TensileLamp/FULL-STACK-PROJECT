"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  max: number;
  label?: string;
  className?: string;
}

export const ProgressBar = ({ current, max, label, className = "" }: ProgressBarProps) => {
  const percentage = Math.min(Math.round((current / max) * 100), 100);
  
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
          <span>{label}</span>
          <span className={percentage >= 100 ? "text-red-500" : "text-primary-600"}>
            {current} / {max} {percentage >= 100 ? "(FULL)" : ""}
          </span>
        </div>
      )}
      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/50 dark:border-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${
            percentage >= 90 ? 'bg-red-500' : 
            percentage >= 70 ? 'bg-amber-500' : 
            'bg-primary-600'
          } shadow-lg shadow-primary-500/20`}
        />
      </div>
    </div>
  );
};
