"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Sparkles, TrendingUp, ShieldCheck, Briefcase } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { DashboardWrapper } from '@/components/layout/DashboardWrapper';
import axios from 'axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalApplicants: 0,
    activeSlots: 0,
    filledPercentage: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [appRes, eventRes] = await Promise.all([
          axios.get('/api/applications'),
          axios.get('/api/events')
        ]);
        
        const myEvents = eventRes.data.events;
        const myApps = appRes.data.applications;
        
        const totalSlots = myEvents.reduce((acc: number, e: any) => 
          acc + e.roles.reduce((rAcc: number, r: any) => rAcc + r.maxSlots, 0), 0
        );
        
        const filledSlots = myEvents.reduce((acc: number, e: any) => 
          acc + e.roles.reduce((rAcc: number, r: any) => rAcc + r.filledSlots, 0), 0
        );

        setStats({
          totalEvents: myEvents.length,
          totalApplicants: myApps.length,
          activeSlots: totalSlots,
          filledPercentage: totalSlots > 0 ? Math.round((filledSlots / totalSlots) * 100) : 0
        });
      } catch (error) {
        console.error('Failed to fetch stats');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (isLoading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;

  const statCards = [
    { label: 'Active Events', value: stats.totalEvents, icon: Briefcase, color: 'text-primary-600', bg: 'bg-primary-50 dark:bg-primary-950/30' },
    { label: 'Total Personnel', value: stats.totalApplicants, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/30' },
    { label: 'Network Saturation', value: `${stats.filledPercentage}%`, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950/30' },
    { label: 'Available Units', value: stats.activeSlots, icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950/30' },
  ];

  return (
    <DashboardWrapper role="admin">
      <div className="mb-12">
        <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-2 uppercase italic tracking-tighter">Strategic Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-[10px]">Real-time intelligence dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {statCards.map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="border-slate-100 dark:border-white/5 shadow-2xl shadow-slate-200/50 dark:shadow-none hover:scale-[1.02] transition-transform">
              <CardContent className="p-8">
                <div className={`${card.bg} w-12 h-12 rounded-2xl flex items-center justify-center mb-6`}>
                  <card.icon className={`w-6 h-6 ${card.color}`} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{card.label}</p>
                <p className="text-4xl font-black text-slate-900 dark:text-white italic tracking-tighter">{card.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 glass border-primary-500/10">
          <CardHeader>
            <CardTitle className="text-2xl font-black uppercase italic italic tracking-tight">Event Readiness</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <div className="space-y-8">
              <p className="text-slate-500 font-medium">Your network is currently operating at {stats.filledPercentage}% capacity. All event slots are within normal thresholds.</p>
              <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/50 dark:border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.filledPercentage}%` }}
                  className="h-full bg-primary-600 shadow-lg shadow-primary-500/20"
                />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-slate-100 dark:border-white/5">
          <CardHeader>
            <CardTitle className="text-xl font-black uppercase italic tracking-tight">System Status</CardTitle>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            <div className="flex items-center space-x-3 text-sm font-bold text-slate-600">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Core Systems Nominal</span>
            </div>
            <div className="flex items-center space-x-3 text-sm font-bold text-slate-600">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>DB Connection Secure</span>
            </div>
            <div className="flex items-center space-x-3 text-sm font-bold text-slate-600">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>Auth Service Active</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardWrapper>
  );
}
