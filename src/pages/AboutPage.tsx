import React from 'react';
import {
  User,
  Building,
  MapPin,
  CheckCircle2,
  Phone,
  MessageCircle,
  Mail,
  ShieldCheck,
  Award,
  HeartHandshake,
  Compass,
  ArrowRight
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/business';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Hero / Intro Card */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Agent Portrait */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-400 aspect-[4/5] bg-slate-900">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Sarai Cortes - Real Estate Professional"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-display text-2xl font-bold">{BUSINESS_INFO.agent}</p>
                <p className="text-xs text-amber-400 font-semibold">{BUSINESS_INFO.brokerage}</p>
              </div>
            </div>
          </div>

          {/* Bio Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <span>Personalized Real Estate Guidance</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
              About {BUSINESS_INFO.agent}
            </h1>

            <p className="text-amber-400 text-lg font-medium">
              Representing buyers and sellers with Florida Realty Result in St. Cloud, FL.
            </p>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              <p>
                Sarai Cortes is a dedicated Florida real estate agent working with <strong>Florida Realty Result</strong> in St. Cloud, Florida. Committed to delivering honest, responsive, and personalized service, Sarai helps clients navigate the Central Florida property market with clarity and confidence.
              </p>
              <p>
                Whether assisting first-time homebuyers searching for a friendly neighborhood, helping growing families find pool or lakefront homes, or advising homeowners on listing and pricing their properties, Sarai brings a genuine client-first philosophy to every step of the journey.
              </p>
              <p>
                With deep ties to St. Cloud and surrounding communities including Harmony, Lake Nona, and Kissimmee, Sarai provides comprehensive guidance on market conditions, property tours, offer strategies, and contract negotiations.
              </p>
            </div>

            {/* Quick Contact Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition-colors shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {BUSINESS_INFO.whatsapp}</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 transition-colors shadow"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Service Areas Section */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Geographic Focus
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
            Primary Service Areas
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Serving buyers and sellers across key communities in Osceola and Orange County.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: 'St. Cloud, FL',
              description: 'Historic downtown, lakefront living on East Lake Toho, quiet family subdivisions, and acreage properties.',
            },
            {
              name: 'Harmony, FL',
              description: 'Eco-conscious master-planned living, golf course community, miles of walking trails, and preserved green spaces.',
            },
            {
              name: 'Lake Nona, FL',
              description: 'Fast-growing medical city corridor, contemporary modern luxury residences, and state-of-the-art community amenities.',
            },
            {
              name: 'Kissimmee, FL',
              description: 'Diverse single-family homes, gated townhome communities, vacation properties, and convenient commuter access.',
            },
          ].map((area, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-base">
                <MapPin className="w-4 h-4" />
                <span>{area.name}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Core Services: Buyer Services & Seller Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Buyer Services */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>

          <h3 className="font-display text-2xl font-bold text-slate-900">
            Services for Buyers
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            From clarifying your budget and wishlist to submitting competitive offers in dynamic Florida neighborhoods:
          </p>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
            {[
              'Personalized property curation based on budget and lifestyle',
              'Coordination and hosting of private in-person or virtual property showings',
              'Market analysis to ensure fair purchase pricing',
              'Guidance through standard Florida FAR/BAR contract preparation',
              'Assistance during home inspections and repair negotiations',
              'Full coordination with title companies, lenders, and closing agents',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('buyers')}
              className="text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-800 inline-flex items-center gap-1.5"
            >
              <span>Read Complete Buyer Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Seller Services */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
            <Building className="w-6 h-6" />
          </div>

          <h3 className="font-display text-2xl font-bold text-slate-900">
            Services for Sellers
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Positioning your property for maximum visibility and optimal sales terms:
          </p>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
            {[
              'Comprehensive Comparative Market Analysis (CMA) for pricing accuracy',
              'Home staging consultation and curb appeal recommendations',
              'Professional high-definition photography and marketing assets',
              'Extensive MLS listing distribution and digital exposure',
              'Management of prospective buyer showings and open houses',
              'Objective evaluation of incoming offers and terms negotiation',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('sellers')}
              className="text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-800 inline-flex items-center gap-1.5"
            >
              <span>Read Complete Seller Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Office Location & Interactive Map */}
      <div className="space-y-4">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
            Office Location
          </span>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Visit Sarai Cortes at Florida Realty Result
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {BUSINESS_INFO.address.formatted}
          </p>
        </div>

        <GoogleMapEmbed />
      </div>

      {/* CTA Box */}
      <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl text-center space-y-5 border border-slate-800">
        <h3 className="font-display text-2xl sm:text-3xl font-bold">
          Ready to Discuss Your Real Estate Goals?
        </h3>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          Connect directly with Sarai Cortes today for a no-obligation consultation about your property search or sale.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('contact')}
            className="px-7 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow"
          >
            Contact Sarai Cortes
          </button>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Sarai</span>
          </a>
        </div>
      </div>
    </div>
  );
};
