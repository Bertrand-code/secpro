import React from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AIChatWidget from '@/components/AIChatWidget';

export default function Layout({ children }) {
  const { pathname } = useRouter();
  const isHome = pathname === '/';

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className={isHome ? '' : 'pt-24'}>
        {children}
      </main>
      <Footer />
      <AIChatWidget />
    </div>
  );
}
