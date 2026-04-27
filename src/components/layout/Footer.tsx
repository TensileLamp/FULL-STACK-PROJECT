"use client";

import React from 'react';
import Link from 'next/link';
import { Sparkles, Mail, Globe, Send, Camera } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="relative mt-20 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-primary-500/30 group-hover:rotate-6 transition-transform duration-300">
                <img src="/logo.png" alt="Voluntra Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase italic text-slate-900 dark:text-white">
                Voluntra
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm font-medium leading-relaxed">
              Empowering the next generation of change-makers. Join the elite network of event organizers and volunteers making a real-world impact.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:hello@voluntra.com" className="flex items-center space-x-3 text-slate-500 hover:text-primary-600 transition-colors group">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm font-bold">hello@voluntra.com</span>
                </a>
              </li>
              <li className="flex items-center space-x-3 text-slate-500">
                <span className="text-sm font-bold">Bangalore, India</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-6">Follow Our Events</h4>
            <div className="flex space-x-4">
              {[
                { icon: Send, href: '#' },
                { icon: Camera, href: '#' },
                { icon: Globe, href: '#' },
              ].map((social, i) => (
                <a key={i} href={social.href} className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-slate-50 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            © {new Date().getFullYear()} Voluntra. Built for the future.
          </p>
          <div className="flex space-x-8">
            <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-600/5 blur-[100px] rounded-full" />
    </footer>
  );
};
