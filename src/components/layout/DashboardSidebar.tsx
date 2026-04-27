"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings, 
  ChevronRight,
  LogOut,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  role: 'admin' | 'student';
  userName: string;
}

export const DashboardSidebar = ({ role, userName }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      toast.success('Signed out successfully');
      router.push('/login');
      router.refresh();
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const adminLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'My Events', href: '/admin/events', icon: Calendar },
    { name: 'Applicants', href: '/admin/applicants', icon: Users },
  ];

  const studentLinks = [
    { name: 'Browse Events', href: '/', icon: Calendar },
    { name: 'My Applications', href: '/student', icon: LayoutDashboard },
  ];

  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <div className="w-64 h-screen fixed left-0 top-0 bg-white dark:bg-slate-950 border-r border-slate-100 dark:border-white/5 flex flex-col z-[50]">
      <div className="p-8 pb-4">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-primary-500/30 group-hover:rotate-6 transition-transform duration-300">
            <img src="/logo.png" alt="Voluntra Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic text-slate-900 dark:text-white">
            Voluntra
          </span>
        </Link>
      </div>

      <div className="px-4 mb-6">
        <Link href="/">
          <button className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl transition-all border border-slate-100 dark:border-white/5 group">
            <ChevronRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Back to Website</span>
          </button>
        </Link>
      </div>

      <nav className="flex-grow px-4 space-y-2">
        <div className="px-4 mb-4">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Navigation</p>
        </div>
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-primary-600 text-white shadow-xl shadow-primary-500/20' 
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <link.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-primary-500'}`} />
                <span className="text-sm font-bold">{link.name}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-white/5 mb-4">
          <p className="text-xs font-black uppercase tracking-tighter text-slate-900 dark:text-white truncate">{userName}</p>
          <p className="text-[10px] text-primary-500 font-bold uppercase tracking-widest mt-1">{role}</p>
        </div>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 p-4 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-2xl transition-all font-bold text-sm group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Sign Out Network</span>
        </button>
      </div>
    </div>
  );
};
