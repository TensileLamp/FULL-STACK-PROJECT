"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Search, ArrowRight, Star, Sparkles, Globe, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import axios from 'axios';

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await axios.get(`/api/events?q=${search}`);
        setEvents(data.events);
      } catch (error) {
        console.error('Failed to fetch events');
      } finally {
        setIsLoading(false);
      }
    };
    const delayDebounce = setTimeout(() => {
      fetchEvents();
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [search]);

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary-500 selection:text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden mesh-gradient">
        {/* Decorative Floating Elements */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-primary-400/20 blur-2xl rounded-full animate-float" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-400/20 blur-3xl rounded-full animate-float [animation-delay:2s]" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 px-6 py-2 glass rounded-full text-sm font-bold mb-8 text-primary-600 dark:text-primary-300 border-primary-500/20">
              <Sparkles className="w-4 h-4" />
              <span className="uppercase tracking-widest">Next Generation Recruitment</span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.85] text-slate-900 dark:text-white italic uppercase">
              IMPACT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-primary-500 to-indigo-600">
                STARTS HERE.
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto mb-14 leading-relaxed font-bold uppercase tracking-wide">
              Join the elite network of organizers and volunteers. <br className="hidden md:block" /> 
              Seamless applications, instant confirmations, posh results.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="#events">
                <Button size="lg" className="w-full sm:w-auto h-20 px-12 rounded-[2rem] shadow-2xl shadow-primary-500/40 text-lg">
                  Explore Active Events <ArrowRight className="ml-3 w-6 h-6" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto w-full px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-10 glass rounded-[3rem] border-slate-200 dark:border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]">
          {[
            { label: 'Active Volunteers', value: '2.5k+', icon: Users },
            { label: 'Successful Events', value: '450+', icon: Globe },
            { label: 'Roles Filled', value: '12k+', icon: Shield },
            { label: 'Avg Rating', value: '4.9/5', icon: Star },
          ].map((stat, i) => (
            <div key={i} className="text-center md:border-r last:border-0 border-slate-100 dark:border-white/5">
              <p className="text-4xl font-black text-slate-950 dark:text-white tracking-tighter italic uppercase">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400 font-black mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Events Listing Section */}
      <section id="events" className="py-40 px-4 section-contrast">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
                OPPORTUNITIES <br />
                <span className="text-primary-600 dark:text-primary-400">FOR YOU</span>
              </h2>
              <p className="text-lg text-slate-500 dark:text-slate-400 font-medium italic">
                “Volunteering is the ultimate exercise in democracy. You vote in elections once a year, but when you volunteer, you vote every day about the kind of community you want to live in.”
              </p>
            </div>
            <div className="relative w-full max-w-md">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                placeholder="Filter by skill, location, or name..."
                className="w-full h-16 pl-14 pr-6 rounded-2xl glass border-2 border-transparent focus:border-primary-500/50 outline-none transition-all font-medium text-slate-900 dark:text-white"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-[450px] bg-slate-100 dark:bg-slate-800/50 animate-pulse rounded-3xl" />
              ))}
            </div>
          ) : events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {events.map((event: any, idx) => (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="h-full flex flex-col group overflow-hidden border-0 shadow-xl hover:shadow-primary-500/10">
                    <div className="h-2 bg-gradient-to-r from-primary-500 via-indigo-500 to-blue-500" />
                    <CardHeader className="p-8">
                      <div className="flex items-center justify-between mb-6">
                        <div className="px-3 py-1 glass border-primary-500/20 text-primary-600 dark:text-primary-400 font-bold text-xs uppercase tracking-tighter">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                        <div className="flex items-center space-x-1 text-slate-400 text-xs font-bold uppercase tracking-widest">
                          <Users className="w-4 h-4" />
                          <span>{event.roles.reduce((acc: number, r: any) => acc + r.maxSlots, 0)} SPOTS</span>
                        </div>
                      </div>
                      <CardTitle className="text-2xl font-black leading-tight group-hover:text-primary-600 transition-colors uppercase italic">
                        {event.title}
                      </CardTitle>
                      <div className="flex items-center space-x-1 text-slate-500 text-sm mt-3 font-medium">
                        <MapPin className="w-4 h-4 text-primary-500" />
                        <span>{event.location}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="px-8 pb-8 flex-grow">
                      <CardDescription className="line-clamp-3 text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                        {event.description}
                      </CardDescription>
                      <div className="mt-8 flex flex-wrap gap-2">
                        {event.roles.slice(0, 3).map((role: any) => (
                          <span key={role._id} className="px-4 py-1.5 bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100 dark:border-slate-800">
                            {role.roleName}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="p-8 pt-0">
                      <Link href={`/events/${event._id}`} className="w-full">
                        <Button variant="outline" className="w-full group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 rounded-xl py-6">
                          SECURE YOUR SPOT <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 glass rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
              <Sparkles className="w-16 h-16 text-slate-200 mx-auto mb-6" />
              <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic">Silence in the Hall</h3>
              <p className="text-slate-500 text-lg font-medium mt-2 max-w-md mx-auto">No events matching your vision were found. Try exploring different horizons.</p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
