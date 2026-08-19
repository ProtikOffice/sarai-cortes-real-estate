import React, { useState, useEffect } from 'react';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Home,
  Building2,
  KeyRound,
  TrendingUp,
  MapPin,
  User,
  Mail,
  CalendarCheck,
  ChevronRight
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/business';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
  onOpenScheduleModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenScheduleModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'properties', label: 'Properties', icon: Building2 },
    { id: 'buyers', label: 'Buy', icon: KeyRound },
    { id: 'sellers', label: 'Sell', icon: TrendingUp },
    { id: 'neighborhoods', label: 'Neighborhoods', icon: MapPin },
    { id: 'about', label: 'About', icon: User },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleLinkClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/95 backdrop-blur-md text-white shadow-xl py-3 border-b border-slate-800'
          : 'bg-slate-950 text-white py-4 border-b border-slate-800/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleLinkClick('home')}
          className="text-left group flex items-center gap-3 focus:outline-none"
          id="nav-brand-logo"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-display font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
            SC
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                Sarai Cortes
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30 hidden sm:inline-block">
                Realtor®
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium tracking-wide">
              with Florida Realty Result
            </p>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-amber-400 bg-slate-800/80 font-semibold shadow-inner'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors"
            title="Call Sarai Cortes"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>{BUSINESS_INFO.phone}</span>
          </a>

          <button
            onClick={() => handleLinkClick('contact')}
            id="nav-contact-cta"
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-amber-500 hover:bg-amber-450 text-slate-950 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 bg-gradient-to-r from-amber-400 to-amber-500"
          >
            Contact Sarai
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="p-2 text-amber-400 hover:text-white bg-slate-800/80 rounded-lg"
            aria-label="Call Sarai"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white bg-slate-800/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            id="mobile-hamburger-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[69px] bg-slate-950 border-b border-slate-800 shadow-2xl p-4 transition-all duration-300 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-1.5 mb-5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-400 font-semibold border border-amber-500/30'
                      : 'text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              );
            })}
          </div>

          {/* Mobile CTA buttons */}
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-2.5">
            <button
              onClick={() => {
                if (onOpenScheduleModal) {
                  onOpenScheduleModal();
                  setMobileMenuOpen(false);
                } else {
                  handleLinkClick('schedule-showing');
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm uppercase tracking-wide"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Schedule a Showing</span>
            </button>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Sarai (+1 407-319-9570)</span>
            </a>

            <div className="mt-2 text-center text-xs text-slate-400">
              <p>{BUSINESS_INFO.address.formatted}</p>
              <p className="mt-1 text-slate-500">Mon - Sat: 9am - 7pm • Sun: 11am - 5pm</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
