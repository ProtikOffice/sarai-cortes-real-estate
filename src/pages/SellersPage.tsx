import React, { useState } from 'react';
import {
  TrendingUp,
  Camera,
  CheckCircle2,
  DollarSign,
  Layers,
  FileCheck,
  Eye,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Phone
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/business';

interface SellersPageProps {
  onNavigate: (page: string) => void;
}

export const SellersPage: React.FC<SellersPageProps> = ({ onNavigate }) => {
  const [valForm, setValForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    bedrooms: '3',
    bathrooms: '2',
    approxSqft: '',
    timeline: 'Within 30 days',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valForm.name || !valForm.email || !valForm.address) return;
    setIsSubmitted(true);
  };

  const sellerSteps = [
    {
      step: '01',
      title: 'Property Preparation & Curb Appeal',
      description:
        'Enhance first impressions through targeted minor repairs, decluttering, touch-up paint, landscape freshening, and professional staging recommendations.',
      benefit: 'Well-prepared homes command higher offers and sell significantly faster.',
    },
    {
      step: '02',
      title: 'Comparative Market Evaluation (CMA)',
      description:
        'Sarai conducts an in-depth comparative market analysis of recent closed sales, pending contracts, and active neighborhood competitors in St. Cloud and Osceola County.',
      benefit: 'Ensures data-driven positioning without leaving money on the table.',
    },
    {
      step: '03',
      title: 'Strategic Pricing Strategy',
      description:
        'Position your property within the sweet spot of buyer search algorithms to generate high initial interest, buyer urgency, and maximum viewing momentum.',
      benefit: 'Attracts qualified buyers within the crucial first 14 days on market.',
    },
    {
      step: '04',
      title: 'High-Definition Photography & Marketing',
      description:
        'Showcase your property with HDR photography, cinematic video walkthroughs, and distribution across the MLS, Zillow, Realtor.com, social media, and agent networks.',
      benefit: 'First showings happen online—superior imagery captures buyer attention.',
    },
    {
      step: '05',
      title: 'Managed Showings & Open Houses',
      description:
        'Coordinate private showings using secure electronic lockbox systems, gather buyer feedback, and host strategic open house events to drive competitive interest.',
      benefit: 'Keeps your schedule organized while vetting buyer pre-qualifications.',
    },
    {
      step: '06',
      title: 'Offer Evaluation & Expert Negotiation',
      description:
        'Review incoming purchase contracts beyond just the headline price—evaluating financing reliability, inspection contingencies, appraisal gaps, and closing dates.',
      benefit: 'Protects your equity and minimizes risk of contract cancellations.',
    },
    {
      step: '07',
      title: 'Smooth Title Coordination to Closing Day',
      description:
        'Oversee buyer appraisal, survey, title search, and HOA estoppel certifications to ensure a seamless on-time closing and secure fund disbursement.',
      benefit: 'Stress-free experience guided from contract execution to final check.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Hero Banner */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Florida Seller Guide</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Sell Your St. Cloud Home for Maximum Market Value
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Strategic pricing, high-impact marketing, and personalized representation tailored to your timeline with Sarai Cortes at Florida Realty Result.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href="#valuation-form"
              className="px-7 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all"
            >
              Request Free Home Valuation
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-xs rounded-xl transition-colors"
            >
              Talk to Sarai
            </button>
          </div>
        </div>
      </div>

      {/* 7-Step Seller Roadmap */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Selling Process
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
            The 7 Stages of Selling Your Property
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            A comprehensive strategy designed to maximize your net proceeds and eliminate stress.
          </p>
        </div>

        <div className="space-y-4">
          {sellerSteps.map((step) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-amber-400/80 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <span className="font-display text-2xl sm:text-3xl font-bold text-amber-500 font-mono shrink-0">
                  {step.step}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="w-full md:w-72 shrink-0 bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-700">
                <span className="font-bold text-slate-900 block mb-1">Key Advantage:</span>
                <p className="leading-snug text-slate-600">{step.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Free Home Valuation Request Form */}
      <div
        id="valuation-form"
        className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl"
      >
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
            Complimentary Analysis
          </span>
          <h3 className="font-display text-2xl sm:text-4xl font-bold text-white">
            What Is Your Home Worth Today?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm">
            Receive a detailed, no-obligation Comparative Market Analysis (CMA) prepared by Sarai Cortes.
          </p>
        </div>

        {isSubmitted ? (
          <div className="max-w-md mx-auto bg-slate-950 p-8 rounded-2xl border border-emerald-500/40 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-display text-xl font-bold text-white">
              Valuation Request Received!
            </h4>
            <p className="text-xs text-slate-300">
              Thank you, {valForm.name}! Sarai Cortes will evaluate recent neighborhood sales for <span className="text-amber-400 font-semibold">{valForm.address}</span> and prepare your custom report shortly.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold"
            >
              Submit Another Property
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Miller"
                  value={valForm.name}
                  onChange={(e) => setValForm({ ...valForm, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="david@example.com"
                  value={valForm.email}
                  onChange={(e) => setValForm({ ...valForm, email: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="(407) 555-0188"
                  value={valForm.phone}
                  onChange={(e) => setValForm({ ...valForm, phone: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Property Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Street Address, City, Zip"
                  value={valForm.address}
                  onChange={(e) => setValForm({ ...valForm, address: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Bedrooms</label>
                <select
                  value={valForm.bedrooms}
                  onChange={(e) => setValForm({ ...valForm, bedrooms: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
                >
                  <option value="2">2 Bedrooms</option>
                  <option value="3">3 Bedrooms</option>
                  <option value="4">4 Bedrooms</option>
                  <option value="5+">5+ Bedrooms</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Bathrooms</label>
                <select
                  value={valForm.bathrooms}
                  onChange={(e) => setValForm({ ...valForm, bathrooms: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
                >
                  <option value="2">2 Baths</option>
                  <option value="2.5">2.5 Baths</option>
                  <option value="3">3 Baths</option>
                  <option value="4+">4+ Baths</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Selling Timeline</label>
                <select
                  value={valForm.timeline}
                  onChange={(e) => setValForm({ ...valForm, timeline: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
                >
                  <option value="Immediately">Immediately (Ready)</option>
                  <option value="Within 30 days">Within 30 days</option>
                  <option value="1 - 3 months">1 - 3 months</option>
                  <option value="Just curious">Just curious</option>
                </select>
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                type="submit"
                className="px-8 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all"
              >
                Send My Free Valuation Request
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Direct Contact Bar */}
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-display text-xl font-bold text-slate-900">
            Prefer a Direct Phone or WhatsApp Conversation?
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Sarai Cortes is available during business hours to discuss your listing timeline.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={getWhatsAppLink("Hello Sarai, I'm thinking about selling my property and would like to talk.")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Sarai</span>
          </a>
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>Call: {BUSINESS_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
