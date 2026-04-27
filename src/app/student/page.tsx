"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import axios from 'axios';
import Link from 'next/link';
import { DashboardWrapper } from '@/components/layout/DashboardWrapper';

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, appRes] = await Promise.all([
          axios.get('/api/auth/me'),
          axios.get('/api/applications')
        ]);
        
        if (userRes.data.user.role !== 'student') {
          router.push('/admin');
          return;
        }
        
        setUser(userRes.data.user);
        setApplications(appRes.data.applications);
      } catch (error) {
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [router]);

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  return (
    <DashboardWrapper role="student">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2 uppercase italic tracking-tighter">Your Journey</h1>
        <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-[10px]">Track your volunteering journey and impact.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Card className="bg-gradient-to-br from-primary-600 to-indigo-700 text-white border-none shadow-2xl shadow-primary-500/20">
          <CardHeader>
            <CardTitle className="text-white/80 text-xs font-black uppercase tracking-widest">Total Applications</CardTitle>
            <div className="text-5xl font-black italic tracking-tighter">{applications.length}</div>
          </CardHeader>
        </Card>
        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-slate-500 text-xs font-black uppercase tracking-widest">Confirmed Roles</CardTitle>
            <div className="text-5xl font-black italic tracking-tighter text-slate-900 dark:text-white">
              {applications.filter(a => a.status === 'approved').length}
            </div>
          </CardHeader>
        </Card>
        <Card className="glass">
          <CardHeader>
            <CardTitle className="text-slate-500 text-xs font-black uppercase tracking-widest">Active Impact</CardTitle>
            <div className="text-5xl font-black italic tracking-tighter text-slate-900 dark:text-white">
              {applications.filter(a => new Date(a.eventId.date) > new Date()).length}
            </div>
          </CardHeader>
        </Card>
      </div>

      <h2 className="text-2xl font-black mb-8 text-slate-900 dark:text-white uppercase italic tracking-tight">Active Applications</h2>
      {applications.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {applications.map((app, idx) => (
            <motion.div
              key={app._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card className="hover:border-primary-500/50 transition-all group overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row items-center p-8 gap-8">
                    <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900/50 rounded-[2rem] flex items-center justify-center shrink-0 border border-slate-100 dark:border-white/5 group-hover:rotate-6 transition-transform">
                      <Calendar className="w-10 h-10 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-grow space-y-2">
                      <div className="flex items-center gap-4">
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight group-hover:text-primary-600 transition-colors">{app.eventId.title}</h3>
                        <span className="px-3 py-1 bg-green-500/10 text-green-600 text-[10px] font-black rounded-full uppercase tracking-widest border border-green-500/20">
                          {app.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-6 text-sm text-slate-500 font-bold uppercase tracking-wide">
                        <div className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-2 text-primary-500" /> {app.eventId.roles.find((r: any) => r._id === app.roleId)?.roleName || 'Volunteer'}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-primary-500" /> {new Date(app.eventId.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2 text-primary-500" /> {app.eventId.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/events/${app.eventId._id}`}>
                        <Button variant="outline" size="sm" className="rounded-xl font-black text-[10px] uppercase tracking-widest h-11 px-6">
                          View Event <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 glass rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
          <Clock className="w-16 h-16 text-slate-200 mx-auto mb-6" />
          <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic">Zero Events Found</h3>
          <p className="text-slate-500 text-lg font-medium mt-2 max-w-md mx-auto mb-8">You haven't applied to any events yet. Your impact journey is waiting to be started.</p>
          <Link href="/">
            <Button size="lg" className="rounded-2xl px-12 h-16">Browse Events</Button>
          </Link>
        </div>
      )}
    </DashboardWrapper>
  );
}
