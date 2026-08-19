import React from 'react';
import {
  Search,
  MapPin,
  ShieldCheck,
  Compass,
  HeartHandshake,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  Phone,
  MessageCircle,
  Calendar,
  CheckCircle2,
  Quote,
  TrendingUp,
  Building,
  KeyRound,
  FileCheck
} from 'lucide-react';
import { Property, FilterState } from '../types';
import { DEMO_PROPERTIES } from '../data/properties';
import { NEIGHBORHOODS } from '../data/neighborhoods';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/business';
import { PropertyCard } from '../components/PropertyCard';
import { PropertySearchBox } from '../components/PropertySearchBox';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
  onSelectProperty: (property: Property) => void;
  onScheduleShowing: (property?: Property) => void;
  onSearch: (filters: Partial<FilterState>) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProperty,
  onScheduleShowing,
  onSearch,
}) => {
  const featuredProperties = DEMO_PROPERTIES.slice(0, 6);

  return (
    <div className="w-full flex flex-col space-y-16 sm:space-y-24 pb-16">
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center bg-slate-950 text-white overflow-hidden">
        {/* Background Florida Luxury Home Image */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="Luxury Florida home exterior in St. Cloud"
            className="w-full h-full object-cover brightness-[0.45] scale-105 transition-transform duration-1000"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center flex flex-col items-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-amber-400/40 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Sarai Cortes • Florida Realty Result</span>
          </div>

          {/* Hero Headline */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl leading-tight sm:leading-tight">
            Find Your Dream Home in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">St. Cloud, Florida</span>
          </h1>

          {/* Hero Subtitle */}
          <p className="mt-5 text-base sm:text-xl text-slate-200 max-w-2xl font-light leading-relaxed">
            Helping buyers and sellers make confident real estate decisions with personalized local service.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate('properties')}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-amber-500/20 transition-all transform hover:-translate-y-0.5"
            >
              Search Properties
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="px-7 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-sm transition-all backdrop-blur-sm"
            >
              Contact Sarai
            </button>
          </div>

          {/* Integrated Search Box */}
          <div className="w-full max-w-5xl mt-12 sm:mt-14 text-left">
            <PropertySearchBox onSearch={onSearch} />
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROPERTIES (6 CARDS) */}
      <section id="featured-properties" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Hand-Selected Listings</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
              Featured St. Cloud & Central Florida Homes
            </h2>
          </div>

          <button
            onClick={() => onNavigate('properties')}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-amber-600 transition-colors group self-start md:self-auto"
          >
            <span>View All Available Properties</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Property Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelectProperty={onSelectProperty}
              onScheduleShowing={onScheduleShowing}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => onNavigate('properties')}
            className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-md transition-all"
          >
            Explore Complete Properties Catalog
          </button>
        </div>
      </section>

      {/* 3. WHY CHOOSE SARAI (4 PROFESSIONAL CARDS) */}
      <section id="why-choose-sarai" className="bg-slate-100 py-16 sm:py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 block mb-2">
              Dedicated Representation
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
              Why Work with Sarai Cortes
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Providing personalized attention, transparent communication, and dedicated guidance for every real estate transaction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                1. Local Market Knowledge
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                In-depth understanding of St. Cloud, Lake Nona, Harmony, and Osceola County neighborhoods, school districts, and community developments.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                2. Personalized Service
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tailored solutions designed around your individual timeline, lifestyle requirements, and financial preferences with attentive communication.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                3. Buyer Guidance
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Comprehensive support from initial property search and private showings to offer drafting, contract negotiation, and closing day.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                4. Seller Support
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Strategic pricing analysis, high-definition photography, marketing across multiple channels, and skilled offer review for maximum value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT SARAI CORTES AGENT SECTION */}
      <section id="about-agent-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Agent Photo */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-400/40 aspect-[4/5] bg-slate-800">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                  alt="Sarai Cortes - Florida Realty Result Real Estate Agent"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-display text-xl font-bold">{BUSINESS_INFO.agent}</p>
                  <p className="text-xs text-amber-400 font-medium">{BUSINESS_INFO.brokerage}</p>
                </div>
              </div>
            </div>

            {/* Agent Content */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold">
                <span>Meet Your Local Agent</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
                {BUSINESS_INFO.agent}
              </h2>
              <p className="text-amber-400 font-semibold text-sm sm:text-base">
                {BUSINESS_INFO.brokerage} • {BUSINESS_INFO.address.city}, Florida
              </p>

              <div className="space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  Welcome! As a dedicated real estate professional with Florida Realty Result based in St. Cloud, Florida, I work closely with individuals and families across Central Florida to make their real estate journeys seamless and rewarding.
                </p>
                <p>
                  Whether you are searching for your first home, transitioning to a waterfront or pool estate, or preparing to list your property for sale, my commitment is to provide honest communication, thorough local insight, and attentive service every step of the way.
                </p>
              </div>

              {/* Office Location Bar */}
              <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Office: {BUSINESS_INFO.address.formatted}</span>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow"
                >
                  Read Full Bio & Services
                </button>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Message</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEIGHBORHOODS (ST. CLOUD, KISSIMMEE, LAKE NONA, HARMONY) */}
      <section id="neighborhoods-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 block mb-2">
            Central Florida Communities
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
            Featured Neighborhoods
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Explore the unique lifestyle, amenities, and home styles of our top Central Florida service areas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEIGHBORHOODS.map((n) => (
            <div
              key={n.id}
              onClick={() => onNavigate('neighborhoods', { neighborhoodId: n.id })}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-slate-900 border border-slate-200 cursor-pointer flex flex-col h-[380px]"
            >
              <ImageWithFallback
                src={n.image}
                alt={n.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider mb-1">
                  Avg. {n.averagePrice}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  {n.name}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                  {n.description}
                </p>

                <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 group-hover:text-white transition-colors">
                  <span>Explore Neighborhood</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. BUYERS & SELLERS SECTIONS */}
      <section className="bg-slate-50 py-16 sm:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Buyers Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-semibold uppercase tracking-wider">
                <KeyRound className="w-3.5 h-3.5" />
                <span>For Home Buyers</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
                Step-by-Step Guidance on Your Home Search
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Navigating the Central Florida market requires precision and local insight. We guide you through each stage with structured clarity:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 pt-2">
                {[
                  '1. Finding Properties & Requirements',
                  '2. Understanding Local Market Trends',
                  '3. Scheduling Private Property Viewings',
                  '4. Making a Competitive Offer',
                  '5. Strategic Negotiation Support',
                  '6. Home Inspection & Due Diligence',
                  '7. Smooth Closing Representation',
                ].map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-slate-200/80">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <button
                  onClick={() => onNavigate('buyers')}
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow"
                >
                  Start Your Home Search
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl aspect-video lg:aspect-[4/3] bg-slate-200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
                alt="Modern home interior in St. Cloud"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Sellers Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center pt-8 border-t border-slate-200">
            <div className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-xl aspect-video lg:aspect-[4/3] bg-slate-200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
                alt="Staged Florida home living room"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-semibold uppercase tracking-wider">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>For Home Sellers</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
                Maximize Your Home’s Exposure and Value
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Selling in St. Cloud and Osceola County requires an effective combination of realistic pricing, professional presentation, and broad digital reach:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 pt-2">
                {[
                  '1. Preparing & Staging the Property',
                  '2. Comparative Market Pricing Strategy',
                  '3. Digital & MLS Marketing Reach',
                  '4. Professional High-Def Photography',
                  '5. Managed Showings & Open Houses',
                  '6. Rigorous Offer Review & Negotiation',
                  '7. Title Coordination to Closing',
                ].map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-slate-200/80">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <button
                  onClick={() => onNavigate('sellers')}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow"
                >
                  Talk to Sarai
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS (CLEARLY MARKED SAMPLE CONTENT) */}
      <section id="testimonials-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block bg-slate-200 px-3 py-1 rounded-md text-[11px] font-bold text-slate-700 uppercase tracking-widest mb-2">
            Sample Demonstrative Content
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
            Client Experience & Values
          </h2>
          <p className="mt-2 text-xs text-slate-500 italic">
            * Note: The cards below represent illustrative sample feedback scenarios to demonstrate the client service philosophy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <Quote className="w-8 h-8 text-amber-400 mb-4" />
              <p className="text-sm text-slate-600 leading-relaxed italic">
                "Sarai was attentive and patient throughout our relocation to St. Cloud. Her knowledge of lakeside neighborhoods helped us find the right home for our family."
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <p className="font-bold text-sm text-slate-900">Sample Buyer Profile</p>
              <p className="text-xs text-slate-500">Relocated to St. Cloud, FL</p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <Quote className="w-8 h-8 text-amber-400 mb-4" />
              <p className="text-sm text-slate-600 leading-relaxed italic">
                "Clear communication and prompt updates. Sarai guided us through contract details and made the entire buying process transparent."
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <p className="font-bold text-sm text-slate-900">Sample Buyer Scenario</p>
              <p className="text-xs text-slate-500">Harmony, FL Resident</p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <Quote className="w-8 h-8 text-amber-400 mb-4" />
              <p className="text-sm text-slate-600 leading-relaxed italic">
                "From our first consultation to the closing table, we felt supported and well-informed. Highly recommend for Central Florida real estate."
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100">
              <p className="font-bold text-sm text-slate-900">Sample Seller Client</p>
              <p className="text-xs text-slate-500">Lake Nona Area</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL PREMIUM CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl text-center relative overflow-hidden">
          {/* Subtle gold accent circle */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30">
              Start Your Real Estate Journey
            </span>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Ready to Make Your Next Move?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Connect directly with Sarai Cortes at Florida Realty Result. Whether you are ready to view a property today or simply exploring your options in St. Cloud, we are here to assist.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
              >
                Contact Sarai
              </button>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl flex items-center gap-2 transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Sarai</span>
              </a>

              <button
                onClick={() => onScheduleShowing()}
                className="px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-semibold text-xs rounded-xl flex items-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Schedule a Showing</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
