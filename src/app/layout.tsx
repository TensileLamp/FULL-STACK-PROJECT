"use client";

import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const poppins = Poppins({ 
  weight: ['400', '600', '700', '900'],
  subsets: ["latin"], 
  variable: '--font-poppins' 
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/admin') || pathname.startsWith('/student');

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-inter antialiased selection:bg-primary-500/30">
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#ffffff',
              color: '#0f172a',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
            },
            className: 'dark:!bg-slate-900 dark:!text-white dark:!border-slate-800'
          }}
        />
        {!isDashboard && <Navbar />}
        <main className="min-h-[calc(100vh-64px)]">
          {children}
        </main>
        {!isDashboard && <Footer />}
      </body>
    </html>
  );
}
