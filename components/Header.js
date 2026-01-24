import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { createPageUrl } from '@/utils';

const NavItem = ({ children, href, onClick, className = '' }) => (
  <a
    href={href}
    onClick={onClick}
    className={`rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:bg-slate-800/70 hover:text-white ${className}`}
  >
    {children}
  </a>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants = {
    closed: { opacity: 0, y: -20 },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const handleNavClick = (href) => {
    if (window.location.pathname !== '/') {
      const target = href.startsWith('#') ? `/${href}` : href;
      window.location.href = target;
    }
  };

  const navLinks = [
    { name: 'Home', href: createPageUrl('Home'), isPage: true },
    { name: 'Scanner', href: createPageUrl('CodeScanner'), isPage: true },
    { name: 'Threat Intel', href: createPageUrl('ThreatIntelligence'), isPage: true },
    { name: 'Auto-Fix', href: createPageUrl('AutoRemediation'), isPage: true },
    { name: 'Training', href: createPageUrl('SecurityTraining'), isPage: true },
    { name: 'Reports', href: createPageUrl('ReportCenter'), isPage: true },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/90 backdrop-blur-lg border-b border-slate-800 shadow-lg shadow-black/20'
            : 'bg-slate-950/40 backdrop-blur'
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="grid items-center gap-4 md:grid-cols-[auto,1fr,auto]">
            <a href={createPageUrl('Home')} className="flex items-center gap-2">
              <Logo className="h-8 w-auto" />
              <span className="text-xl font-semibold tracking-wide text-white">SecPro</span>
            </a>
            <nav className="hidden md:flex items-center justify-center gap-2">
              {navLinks.map(link => (
                <NavItem
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    if (!link.isPage && window.location.pathname !== '/') {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }
                  }}
                >
                  {link.name}
                </NavItem>
              ))}
            </nav>
            <div className="hidden md:flex items-center justify-end">
              <a
                href="#trial"
                onClick={(e) => {
                  if (window.location.pathname !== '/') {
                    e.preventDefault();
                    window.location.href = '/#trial';
                  }
                }}
                className="inline-flex items-center rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition-colors duration-300 hover:bg-red-500"
              >
                Start Free Trial
              </a>
            </div>
            <div className="md:hidden flex items-center justify-end">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="rounded-full border border-slate-700 bg-slate-900/60 p-2 text-white"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed left-1/2 top-20 z-50 w-[90%] max-w-sm -translate-x-1/2 rounded-2xl border border-slate-800 bg-slate-950/95 p-6 md:hidden"
            >
              <nav className="flex flex-col gap-2">
                {navLinks.map(link => (
                  <NavItem
                    key={link.name}
                    href={link.href}
                    className="w-full text-center"
                    onClick={(e) => {
                      if (!link.isPage && window.location.pathname !== '/') {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }
                      setIsOpen(false);
                    }}
                  >
                    {link.name}
                  </NavItem>
                ))}
                <a
                  href="#trial"
                  onClick={(e) => {
                    if (window.location.pathname !== '/') {
                      e.preventDefault();
                      window.location.href = '/#trial';
                    }
                    setIsOpen(false);
                  }}
                  className="mt-3 inline-flex items-center justify-center rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition-colors duration-300 hover:bg-red-500"
                >
                  Start Free Trial
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}