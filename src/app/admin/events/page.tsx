"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Users, Calendar, Trash2, X, Trash } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DashboardWrapper } from '@/components/layout/DashboardWrapper';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function AdminEventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    roles: [{ roleName: '', maxSlots: 1 }]
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [userRes, eventsRes] = await Promise.all([
        axios.get('/api/auth/me'),
        axios.get('/api/events')
      ]);
      setEvents(eventsRes.data.events.filter((e: any) => e.createdBy._id === userRes.data.user._id));
    } catch (error) {
      console.error('Failed to fetch events');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/events', newEvent);
      toast.success('Event created successfully!');
      setShowCreateModal(false);
      setNewEvent({ title: '', description: '', date: '', location: '', roles: [{ roleName: '', maxSlots: 1 }] });
      fetchData();
    } catch (error) {
      toast.error('Failed to create event');
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    try {
      await axios.delete(`/api/events/${id}`);
      toast.success('Event deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete event');
    }
  };

  const addRole = () => {
    setNewEvent({ ...newEvent, roles: [...newEvent.roles, { roleName: '', maxSlots: 1 }] });
  };

  const removeRole = (index: number) => {
    const updatedRoles = [...newEvent.roles];
    updatedRoles.splice(index, 1);
    setNewEvent({ ...newEvent, roles: updatedRoles });
  };

  if (isLoading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;

  return (
    <DashboardWrapper role="admin">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 uppercase italic tracking-tighter">Hosted Events</h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-[10px]">Manage your recruitment operations</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)} className="h-16 px-10 rounded-2xl shadow-2xl shadow-primary-500/20">
          <Plus className="w-5 h-5 mr-3" /> Initialize Event
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {events.map((event) => (
          <Card key={event._id} className="group overflow-hidden border-slate-100 dark:border-white/5 hover:border-primary-500/50 transition-all duration-500">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/30 p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                  <CardTitle className="text-3xl font-black uppercase italic tracking-tight group-hover:text-primary-600 transition-colors">{event.title}</CardTitle>
                  <div className="flex flex-wrap gap-8 mt-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-primary-500" /> {new Date(event.date).toLocaleDateString()}</span>
                    <span className="flex items-center"><Users className="w-4 h-4 mr-2 text-primary-500" /> {event.roles.reduce((acc: number, r: any) => acc + r.maxSlots, 0)} Combined Slots</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button variant="danger" size="sm" onClick={() => handleDeleteEvent(event._id)} className="h-12 w-12 p-0 rounded-xl">
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-10 bg-white dark:bg-slate-900/50">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {event.roles.map((role: any) => (
                  <ProgressBar 
                    key={role._id}
                    label={role.roleName}
                    current={role.filledSlots}
                    max={role.maxSlots}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
        {events.length === 0 && (
          <div className="text-center py-32 glass rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
            <Calendar className="w-16 h-16 text-slate-200 mx-auto mb-6" />
            <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic">No Active Events</h3>
            <p className="text-slate-500 text-lg font-medium mt-2 max-w-md mx-auto mb-8">Initiate your first event to start recruiting the network's elite volunteers.</p>
            <Button size="lg" className="h-16 px-12 rounded-2xl" onClick={() => setShowCreateModal(true)}>Initialize Event</Button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-3xl bg-white dark:bg-slate-950 rounded-[3rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-white/10"
            >
              <div className="p-10 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter">New Event</h2>
                <button onClick={() => setShowCreateModal(false)} className="p-3 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-2xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-10 space-y-10">
                <form onSubmit={handleCreateEvent} className="space-y-10">
                  <div className="space-y-8">
                    <Input label="Event Title" placeholder="Strategic Summit 2026" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} required className="h-14 rounded-2xl" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <Input label="Deployment Date" type="date" value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} required className="h-14 rounded-2xl" />
                      <Input label="Operation Base" placeholder="Command Center Alpha" value={newEvent.location} onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })} required className="h-14 rounded-2xl" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Event Description</label>
                      <textarea 
                        className="w-full h-40 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 p-6 text-sm focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all resize-none font-medium"
                        placeholder="Detailed event description and volunteer requirements..."
                        value={newEvent.description}
                        onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">Role Architecture</label>
                      <Button type="button" variant="ghost" size="sm" onClick={addRole} className="text-primary-600 font-black text-[10px] uppercase tracking-widest">
                        <Plus className="w-4 h-4 mr-2" /> Add Position
                      </Button>
                    </div>
                    <div className="space-y-4">
                      {newEvent.roles.map((role, idx) => (
                        <div key={idx} className="flex gap-6 items-end glass p-6 rounded-2xl border border-slate-100 dark:border-white/5">
                          <div className="flex-grow">
                            <Input 
                              label="Role Name" 
                              placeholder="Special Operations" 
                              value={role.roleName} 
                              onChange={(e) => {
                                const updated = [...newEvent.roles];
                                updated[idx].roleName = e.target.value;
                                setNewEvent({ ...newEvent, roles: updated });
                              }} 
                              required 
                              className="h-12 rounded-xl"
                            />
                          </div>
                          <div className="w-32">
                            <Input 
                              label="Units" 
                              type="number" 
                              min="1" 
                              value={role.maxSlots} 
                              onChange={(e) => {
                                const updated = [...newEvent.roles];
                                updated[idx].maxSlots = parseInt(e.target.value) || 1;
                                setNewEvent({ ...newEvent, roles: updated });
                              }} 
                              required 
                              className="h-12 rounded-xl"
                            />
                          </div>
                          {newEvent.roles.length > 1 && (
                            <Button type="button" variant="ghost" size="sm" onClick={() => removeRole(idx)} className="text-red-500 mb-1 hover:bg-red-500/10 rounded-xl h-12 w-12 p-0">
                              <Trash className="w-5 h-5" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" className="w-full h-20 text-lg rounded-[2rem] shadow-2xl shadow-primary-500/30">Create Event</Button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardWrapper>
  );
}
