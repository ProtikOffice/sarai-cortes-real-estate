import React from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Building,
  Navigation
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink, getDirectionsUrl } from '../data/business';

interface FooterProps {
  onNavigate: (page: string, params?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (pageId: string) => {
    onNavigate(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Top Banner Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 via-amber-300 to-amber-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-display font-bold text-xl shadow-md">
                SC
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white tracking-tight">
                  Sarai Cortes
                </h3>
                <p className="text-xs text-amber-400 font-medium tracking-wide">
                  Florida Realty Result
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Dedicated Florida real estate professional helping families, investors, and sellers navigate the St. Cloud, Lake Nona, Harmony, and Central Florida markets with clarity and confidence.
            </p>

            <div className="flex flex-col gap-2 pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-700/40 text-emerald-300 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: {BUSINESS_INFO.whatsapp}</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call: {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white text-base font-semibold mb-4 tracking-wide font-display border-b border-slate-800 pb-2">
              Explore Website
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'properties', label: 'Featured Properties' },
                { id: 'buyers', label: 'Buyers Guide & Tips' },
                { id: 'sellers', label: 'Sellers Guide & Value' },
                { id: 'neighborhoods', label: 'Central Florida Neighborhoods' },
                { id: 'about', label: 'About Sarai Cortes' },
                { id: 'contact', label: 'Contact & Location' },
                { id: 'schedule-showing', label: 'Schedule a Private Showing' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNav(item.id)}
                    className="group flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors text-left"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 transition-transform group-hover:translate-x-0.5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Business Hours */}
          <div>
            <h4 className="text-white text-base font-semibold mb-4 tracking-wide font-display border-b border-slate-800 pb-2 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Business Hours</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {BUSINESS_INFO.hours.details.map((h) => (
                <li
                  key={h.day}
                  className={`flex items-center justify-between py-1 px-2 rounded ${
                    h.day === 'Sunday'
                      ? 'bg-slate-900 text-amber-300/90 font-medium'
                      : 'border-b border-slate-900/60'
                  }`}
                >
                  <span className="text-slate-400">{h.day}:</span>
                  <span className="font-mono text-slate-200">{h.hours}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-slate-500 mt-3 italic">
              * Showings and private consultations available by appointment on evenings and weekends.
            </p>
          </div>

          {/* Column 4: Location & Google Maps */}
          <div>
            <h4 className="text-white text-base font-semibold mb-4 tracking-wide font-display border-b border-slate-800 pb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Office Address</span>
            </h4>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-3">
              <div>
                <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                  Florida Realty Result
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  {BUSINESS_INFO.address.street}
                </p>
                <p className="text-xs text-slate-400">
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.zip}
                </p>
                <p className="text-xs text-slate-400">{BUSINESS_INFO.address.country}</p>
              </div>

              <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
                <a
                  href={BUSINESS_INFO.googleMaps.shortLink1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors"
                >
                  <span>Google Maps Pin</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                </a>

                <a
                  href={getDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 transition-colors font-medium"
                >
                  <span className="flex items-center gap-1.5">
                    <Navigation className="w-3 h-3" />
                    <span>Get Directions</span>
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer and Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 text-xs text-slate-500 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} Sarai Cortes Real Estate with Florida Realty Result. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-slate-400 text-xs">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Equal Housing Opportunity
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-amber-400" /> St. Cloud, FL Real Estate
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-600 leading-relaxed text-center md:text-left">
            Disclaimer: Property listings displayed on this website are for demonstration and portfolio representation purposes. Information deemed reliable but not guaranteed. Equal Housing Opportunity.
          </p>
        </div>
      </div>
    </footer>
  );
};
