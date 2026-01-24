import React from 'react';
import Head from 'next/head';
import Header from './components/Header';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';

export default function Layout({ children, currentPageName }) {
  const title = currentPageName ? `SecPro | ${currentPageName}` : 'SecPro';

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="SecPro enterprise security platform" />
      </Head>
      <div className="min-h-screen bg-gray-900 text-white">
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
        <AIChatWidget />
      </div>
    </>
  );
}
