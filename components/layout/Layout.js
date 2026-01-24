import React from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AIChatWidget from '@/components/AIChatWidget';

export default function Layout({ children }) {
  const { pathname } = useRouter();
  const isHome = pathname === '/';
  const isAuthPage = pathname === '/login';

  return (
    <div className="min-h-screen bg-[#05070d] text-white antialiased">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />
        <div className="absolute top-40 right-0 h-72 w-72 rounded-full bg-indigo-500/15 blur-[140px]" />
      </div>
      {!isAuthPage && <Header />}
      <main className={isHome || isAuthPage ? '' : 'pt-24'}>
        {children}
      </main>
      {!isAuthPage && <Footer />}
      {!isAuthPage && <AIChatWidget />}
    </div>
  );
}
