import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';

interface NavbarProps {
  onRegisterClick: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onRegisterClick, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Domains', href: '#domains' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Prizes', href: '#prizes' },
    { name: 'Rules', href: '#rules' },
    { name: 'Coordinators', href: '#coordinators' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-bone/95 backdrop-blur-xs border-stone-border shadow-physical-sm py-3'
          : 'bg-bone border-stone-border py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Typographic Brand Logo Lockup */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-ink text-bone flex items-center justify-center font-display font-extrabold text-sm border border-ink group-hover:bg-signal-orange group-hover:text-ink transition-colors">
            M
          </div>
          <div>
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-ink uppercase">
              HACK<span className="text-signal-orange">MATRIX</span>
              <span className="font-mono text-xs font-bold text-graphite ml-1.5 align-top">
                ■ 1.0
              </span>
            </span>
            <span className="block text-[10px] text-graphite font-mono tracking-widest uppercase">
              VIIT AI & DS
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 border border-stone-border bg-stone/40 p-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 text-xs font-mono font-bold uppercase transition-all duration-200 ${
                  isActive
                    ? 'bg-ink text-bone shadow-xs font-bold'
                    : 'text-graphite hover:text-ink hover:bg-bone'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA */}
        <div className="hidden sm:block">
          <Button variant="primary" size="sm" onClick={onRegisterClick}>
            REGISTER NOW →
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-sm bg-stone text-ink border border-stone-border hover:bg-bone"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-bone border-b-2 border-ink px-4 py-6 shadow-physical space-y-4">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-mono font-bold uppercase text-ink hover:bg-stone transition-colors border-b border-stone-border"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={() => {
                setMobileMenuOpen(false);
                onRegisterClick();
              }}
            >
              REGISTER NOW →
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
