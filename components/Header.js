import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { createPageUrl } from '@/utils';

const NavItem = ({ children, href, onClick, className = '' }) => (
  <a
    href={href}
    onClick={onClick}
    className={`rounded-full px-3 py-2 text-sm font-medium text-slate-200 transition-all duration-300 hover:bg-cyan-500/10 hover:text-white ${className}`}
  >
    {children}
  </a>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
            ? 'bg-[#05070d]/90 backdrop-blur-lg border-b border-slate-800 shadow-lg shadow-black/20'
            : 'bg-[#05070d]/50 backdrop-blur'
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto,1fr,auto] md:items-center">
            <a href={createPageUrl('Home')} className="flex items-center gap-2">
              <Logo className="h-8 w-auto" />
              <span className="text-xl font-semibold tracking-wide text-white">SecPro</span>
            </a>
            <nav className="no-scrollbar flex items-center gap-2 overflow-x-auto whitespace-nowrap md:justify-center">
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
            <div className="flex items-center justify-start md:justify-end">
              <a
                href="#trial"
                onClick={(e) => {
                  if (window.location.pathname !== '/') {
                    e.preventDefault();
                    window.location.href = '/#trial';
                  }
                }}
                className="inline-flex items-center rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-colors duration-300 hover:bg-cyan-300"
              >
                Start Free Trial
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}