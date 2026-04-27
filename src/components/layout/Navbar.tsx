"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogOut, Calendar, LayoutDashboard, Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import axios from 'axios';
import toast from 'react-hot-toast';

export const Navbar = () => {
  const [user, setUser] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get('/api/auth/me');
        setUser(data.user);
      } catch (error) {
        setUser(null);
      }
    };
    fetchUser();
  }, [pathname]);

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

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] border-b border-slate-200/50 dark:border-white/5 glass backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5 relative">
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-primary-500/30 group-hover:rotate-6 transition-transform duration-300">
              <img src="/logo.png" alt="Voluntra Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors">
              Voluntra
            </span>
          </Link>
        </div>

        {/* Centered Navigation Links */}
        <div className="hidden lg:flex items-center space-x-1 absolute left-1/2 -translate-x-1/2">
          {[
            { name: 'Events', href: '/' },
            ...(user ? [{ name: 'Dashboard', href: user.role === 'admin' ? '/admin' : '/student' }] : []),
          ].map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${
                pathname === link.href 
                  ? 'text-primary-600 dark:text-primary-400 bg-primary-500/5' 
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              {link.name}
              {pathname === link.href && (
                <motion.div layoutId="nav-underline" className="h-0.5 bg-primary-600 dark:bg-primary-400 mt-0.5 rounded-full" />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-6">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-black uppercase tracking-tighter text-slate-900 dark:text-white leading-none">{user.name}</span>
                <span className="text-[10px] text-primary-500 font-bold uppercase tracking-widest mt-1">{user.role}</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout} 
                className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl px-4 h-9"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="text-[10px] font-black uppercase tracking-widest">Sign Out</span>
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link href="/login">
                <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest px-6 h-9">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button className="text-[10px] font-black uppercase tracking-widest px-6 h-9 rounded-xl shadow-lg shadow-primary-500/20">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
