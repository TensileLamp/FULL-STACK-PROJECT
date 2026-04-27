"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, ChevronLeft, CheckCircle2, Clock, ShieldCheck, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default function EventDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [applyingRoleId, setApplyingRoleId] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventRes, userRes] = await Promise.all([
          axios.get(`/api/events/${id}`),
          axios.get('/api/auth/me').catch(() => ({ data: { user: null } }))
        ]);
        setEvent(eventRes.data.event);
        setUser(userRes.data.user);

        if (userRes.data.user) {
          const appRes = await axios.get(`/api/applications`);
          setApplications(appRes.data.applications.filter((a: any) => a.eventId._id === id));
        }
      } catch (error) {
        toast.error('Failed to load event details');
        router.push('/');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id, router]);

  const handleApply = async (roleId: string) => {
    if (!user) {
      toast.error('Please login to apply');
      router.push('/login');
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only students can apply for volunteer roles');
      return;
    }

    setApplyingRoleId(roleId);
    try {
      const { data } = await axios.post('/api/applications', { eventId: id, roleId });
      toast.success('Applied successfully! You are now a volunteer.');
      
      const eventRes = await axios.get(`/api/events/${id}`);
      setEvent(eventRes.data.event);
      
      const appRes = await axios.get(`/api/applications`);
      setApplications(appRes.data.applications.filter((a: any) => a.eventId._id === id));
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to apply');
    } finally {
      setApplyingRoleId(null);
    }
  };

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <Button variant="ghost" onClick={() => router.back()} className="mb-12 group text-[10px] font-black uppercase tracking-widest px-0 hover:bg-transparent">
        <ChevronLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Explorations
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-8 space-y-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-1 glass rounded-full text-[10px] font-black mb-6 text-primary-600 uppercase tracking-widest border-primary-500/20">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified Event</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-950 dark:text-white mb-10 leading-[0.85] uppercase italic tracking-tighter">
              {event.title}
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="glass border-slate-100 dark:border-white/5">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Scheduled For</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="glass border-slate-100 dark:border-white/5">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Location Base</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{event.location}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          <section>
            <h2 className="text-3xl font-black mb-8 flex items-center uppercase italic tracking-tight text-slate-950 dark:text-white">
              About This Event <span className="ml-4 h-px flex-grow bg-slate-100 dark:bg-white/5" />
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              {event.description}
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-black mb-8 flex items-center uppercase italic tracking-tight text-slate-950 dark:text-white">
              Open Positions <span className="ml-4 h-px flex-grow bg-slate-100 dark:bg-white/5" />
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {event.roles.map((role: any) => {
                const isApplied = applications.some((a: any) => a.roleId === role._id);
                const isFull = role.filledSlots >= role.maxSlots;
                return (
                  <Card key={role._id} className={`group transition-all duration-500 hover:border-primary-500/50 ${isApplied ? 'border-green-500 bg-green-500/5' : 'glass'}`}>
                    <CardContent className="p-10">
                      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                        <div className="flex-grow space-y-6">
                          <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight group-hover:text-primary-600 transition-colors">{role.roleName}</h3>
                          <ProgressBar 
                            current={role.filledSlots}
                            max={role.maxSlots}
                            label="Role Saturation"
                            className="max-w-md"
                          />
                        </div>
                        <div className="shrink-0">
                          {isApplied ? (
                            <div className="flex items-center text-green-600 font-black text-[10px] uppercase tracking-widest px-8 py-4 bg-green-500/10 rounded-2xl border border-green-500/20">
                              <CheckCircle2 className="w-4 h-4 mr-3" /> Applied
                            </div>
                          ) : (
                            <Button
                              onClick={() => handleApply(role._id)}
                              disabled={isFull || applyingRoleId !== null}
                              className={`h-16 px-10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl ${isFull ? 'bg-slate-200 dark:bg-slate-800' : 'shadow-primary-500/20'}`}
                              isLoading={applyingRoleId === role._id}
                            >
                              {isFull ? 'Position Filled' : 'Secure This Role'}
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <Card className="sticky top-32 border-slate-100 dark:border-white/5 shadow-2xl overflow-hidden">
            <div className="h-2 bg-primary-600" />
            <CardHeader className="p-8">
              <CardTitle className="text-xl">Organizer Intelligence</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                  <span className="text-2xl font-black text-primary-400 italic">{event.createdBy.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-black text-slate-900 dark:text-white uppercase italic tracking-tighter">{event.createdBy.name}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-500">Host Commander</p>
                </div>
              </div>
              <div className="pt-6 border-t border-slate-100 dark:border-white/5 space-y-6">
                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                  Direct communication is recommended for specialized role briefings.
                </p>
                <Button 
                  variant="outline" 
                  className="w-full h-14 rounded-2xl font-black text-[10px] uppercase tracking-widest"
                  onClick={() => toast.success('Encryption link established. Messaging system active.')}
                >
                  Transmit Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
