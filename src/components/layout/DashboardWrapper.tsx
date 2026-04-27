"use client";

import React, { useEffect, useState } from 'react';
import { DashboardSidebar } from './DashboardSidebar';
import axios from 'axios';

interface DashboardWrapperProps {
  children: React.ReactNode;
  role: 'admin' | 'student';
}

export const DashboardWrapper = ({ children, role }: DashboardWrapperProps) => {
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await axios.get('/api/auth/me');
        setUserName(data.user.name);
      } catch (error) {
        console.error('Failed to fetch user');
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <DashboardSidebar role={role} userName={userName} />
      <main className="flex-grow ml-64 p-8 md:p-12">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
