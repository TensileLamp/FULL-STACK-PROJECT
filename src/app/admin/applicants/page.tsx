"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Download, X, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { DashboardWrapper } from '@/components/layout/DashboardWrapper';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function AdminApplicantsPage() {
  const [applicants, setApplicants] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appRes, eventRes] = await Promise.all([
        axios.get('/api/applications'),
        axios.get('/api/events')
      ]);
      setApplicants(appRes.data.applications);
      setEvents(eventRes.data.events);
    } catch (error) {
      toast.error('Failed to load intelligence data');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadCSV = () => {
    if (filteredApplicants.length === 0) {
      toast.error('No intelligence data to export');
      return;
    }

    const headers = ['Name', 'Email', 'Event', 'Role', 'Status', 'Applied At'];
    const rows = filteredApplicants.map(a => [
      a.userId.name,
      a.userId.email,
      a.eventId.title,
      a.eventId.roles.find((r: any) => r._id === a.roleId)?.roleName || 'Volunteer',
      a.status,
      new Date(a.createdAt).toLocaleString()
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `voluntra_applicants_export.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredApplicants = applicants.filter(a => 
    a.userId.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.userId.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.eventId.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;

  return (
    <DashboardWrapper role="admin">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 uppercase italic tracking-tighter">Personnel Intelligence</h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-[10px]">Monitor and manage volunteer deployment</p>
        </div>
        <Button onClick={downloadCSV} variant="outline" className="h-16 px-10 rounded-2xl border-2 font-black text-[10px] uppercase tracking-widest">
          <Download className="w-5 h-5 mr-3" /> Export Intelligence
        </Button>
      </div>

      <div className="mb-10 relative group">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
        </div>
        <input 
          type="text"
          placeholder="Search by name, event, or email..."
          className="w-full h-20 pl-16 pr-8 rounded-[2rem] bg-white dark:bg-slate-950 border border-slate-100 dark:border-white/5 shadow-2xl shadow-slate-200/50 dark:shadow-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all font-bold italic tracking-tight text-lg"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Card className="overflow-hidden border-slate-100 dark:border-white/5 rounded-[3rem] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/50 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                <th className="p-8">Volunteer</th>
                <th className="p-8">Event</th>
                <th className="p-8">Assigned Role</th>
                <th className="p-8">Deployment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5 bg-white dark:bg-slate-900/50">
              {filteredApplicants.map((app) => (
                <tr key={app._id} className="hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors group">
                  <td className="p-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-black text-primary-600 italic">
                        {app.userId.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 dark:text-white uppercase italic tracking-tighter">{app.userId.name}</p>
                        <p className="text-[10px] font-bold text-slate-500 lowercase">{app.userId.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-8">
                    <p className="font-bold text-slate-900 dark:text-white uppercase italic tracking-tight">{app.eventId.title}</p>
                  </td>
                  <td className="p-8">
                    <span className="px-4 py-1.5 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary-500/20">
                      {app.eventId.roles.find((r: any) => r._id === app.roleId)?.roleName || 'Volunteer'}
                    </span>
                  </td>
                  <td className="p-8">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-3 shadow-[0_0_12px_rgba(34,197,94,0.5)]" />
                      <span className="text-green-600 font-black text-[10px] uppercase tracking-[0.2em]">{app.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredApplicants.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-20 text-center">
                    <Users className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                    <h3 className="text-2xl font-black text-slate-400 uppercase italic">No Intel Found</h3>
                    <p className="text-slate-500 font-medium mt-2">Try adjusting your search parameters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardWrapper>
  );
}
