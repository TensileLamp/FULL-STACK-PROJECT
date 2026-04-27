"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogIn, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await axios.post('/api/auth/login', { email, password });
      toast.success('Access Granted. Welcome back.');
      router.push('/');
      router.refresh();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 mesh-gradient overflow-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 blur-[120px] rounded-full animate-float" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full animate-float [animation-delay:3s]" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="mb-12 text-center">
          <div className="mx-auto w-20 h-20 rounded-[2rem] overflow-hidden mb-6 shadow-2xl shadow-primary-500/40 rotate-3 border-4 border-white/50 dark:border-slate-800/50">
            <img src="/logo.png" alt="Voluntra Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic text-slate-900 dark:text-white mb-2">
            Sign In
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-[10px]">
            To access the Voluntra recruitment network
          </p>
        </div>

        <Card className="border-0 shadow-2xl rounded-[2.5rem] glass p-4">
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-8">
              <Input
                label="Identity (Email)"
                type="email"
                placeholder="name@organization.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-14 rounded-2xl bg-white/50 dark:bg-slate-950/50"
              />
              <Input
                label="Security Key (Password)"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-14 rounded-2xl bg-white/50 dark:bg-slate-950/50"
              />
              <Button type="submit" className="w-full h-16 text-lg rounded-2xl shadow-2xl shadow-primary-500/25" isLoading={isLoading}>
                Authenticate <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </form>
            
            <div className="mt-12 flex flex-col items-center space-y-4">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">New to the network?</p>
              <Link href="/register" className="w-full">
                <Button variant="outline" className="w-full h-14 rounded-2xl border-2 border-slate-200 dark:border-slate-800 hover:border-primary-500 transition-all font-black text-xs tracking-widest uppercase">
                  Initialize Registration
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
