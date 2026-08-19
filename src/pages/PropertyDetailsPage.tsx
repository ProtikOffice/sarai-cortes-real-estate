import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Bed,
  Bath,
  Square,
  MapPin,
  Calendar,
  Shield,
  Phone,
  MessageCircle,
  Car,
  Home,
  CheckCircle2,
  Share2,
  Heart,
  Maximize2,
  X,
  Mail,
  User,
  ExternalLink,
  Navigation
} from 'lucide-react';
import { Property } from '../types';
import { DEMO_PROPERTIES } from '../data/properties';
import { BUSINESS_INFO, getWhatsAppLink, getDirectionsUrl } from '../data/business';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PropertyCard } from '../components/PropertyCard';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';
import { MortgageCalculator } from '../components/MortgageCalculator';

interface PropertyDetailsPageProps {
  property: Property;
  onBack: () => void;
  onSelectProperty: (property: Property) => void;
  onScheduleShowing: (property: Property) => void;
}

export const PropertyDetailsPage: React.FC<PropertyDetailsPageProps> = ({
  property,
  onBack,
  onSelectProperty,
  onScheduleShowing,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: `Hello Sarai, I would like more information regarding ${property.title} (MLS #${property.mlsNumber}).`,
  });

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const formatPrice = (p: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(p);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.email) return;
    setInquirySubmitted(true);
  };

  // Find 3 similar properties
  const similarProperties = DEMO_PROPERTIES.filter(
    (p) => p.id !== property.id && (p.neighborhood === property.neighborhood || p.propertyType === property.propertyType)
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Navigation Breadcrumb & Back button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-amber-600 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Properties</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-red-500 shadow-sm transition-colors flex items-center gap-1.5 text-xs font-semibold"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            <span>{isFavorite ? 'Saved' : 'Save Property'}</span>
          </button>
        </div>
      </div>

      {/* Property Header: Title, Address, Price */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-slate-900 text-white">
              {property.status}
            </span>
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-amber-100 text-amber-900 border border-amber-300">
              {property.propertyType}
            </span>
            <span className="text-xs font-mono text-slate-500">MLS #{property.mlsNumber}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900">
            {property.title}
          </h1>

          <p className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              {property.address}, {property.city}, {property.state} {property.zip} ({property.neighborhood})
            </span>
          </p>
        </div>

        <div className="lg:text-right border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100">
          <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">
            Listing Price
          </span>
          <span className="font-display text-3xl sm:text-5xl font-bold text-slate-950">
            {formatPrice(property.price)}
          </span>
          {property.hoaFeePerMonth !== undefined && (
            <span className="text-xs text-slate-500 block mt-1">
              HOA: ${property.hoaFeePerMonth}/month
            </span>
          )}
        </div>
      </div>

      {/* Interactive Image Gallery */}
      <div className="space-y-4">
        {/* Main Viewport */}
        <div className="relative h-[340px] sm:h-[480px] lg:h-[560px] w-full rounded-3xl overflow-hidden bg-slate-950 shadow-xl border border-slate-200">
          <ImageWithFallback
            src={property.images[activeImageIndex]}
            alt={`${property.title} - View ${activeImageIndex + 1}`}
            className="w-full h-full object-cover"
          />

          {/* Next / Previous Controls */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                aria-label="Previous Image"
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white backdrop-blur-sm transition-transform hover:scale-110 shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                aria-label="Next Image"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white backdrop-blur-sm transition-transform hover:scale-110 shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Image Count Pill & Expand Fullscreen */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-lg bg-slate-950/80 text-white text-xs font-semibold backdrop-blur-sm">
              {activeImageIndex + 1} / {property.images.length} Photos
            </span>
            <button
              onClick={() => setIsLightboxOpen(true)}
              className="p-2 rounded-lg bg-slate-950/80 hover:bg-slate-950 text-white backdrop-blur-sm transition-colors"
              title="Fullscreen Gallery"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Thumbnail Strip */}
        {property.images.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-24 sm:w-32 h-16 sm:h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                  activeImageIndex === idx
                    ? 'border-amber-500 scale-105 shadow-md ring-2 ring-amber-400/30'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <ImageWithFallback src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-4">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors z-10"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl max-h-[85vh] w-full flex items-center justify-center">
            <ImageWithFallback
              src={property.images[activeImageIndex]}
              alt="Fullscreen Property View"
              className="max-h-[80vh] w-auto object-contain rounded-xl"
            />
            {property.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 p-3 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 p-3 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Core Specs Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
        <div className="p-3 bg-slate-50 rounded-xl">
          <Bed className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="font-bold text-lg text-slate-900 block">{property.bedrooms}</span>
          <span className="text-xs text-slate-500">Bedrooms</span>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl">
          <Bath className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="font-bold text-lg text-slate-900 block">{property.bathrooms}</span>
          <span className="text-xs text-slate-500">Bathrooms</span>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl">
          <Square className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="font-bold text-lg text-slate-900 block">{property.sqft.toLocaleString()}</span>
          <span className="text-xs text-slate-500">Sq Ft Living</span>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl">
          <Car className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="font-bold text-lg text-slate-900 block">{property.garage} Car</span>
          <span className="text-xs text-slate-500">Garage</span>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl">
          <Calendar className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="font-bold text-lg text-slate-900 block">{property.yearBuilt}</span>
          <span className="text-xs text-slate-500">Year Built</span>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl">
          <Home className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <span className="font-bold text-lg text-slate-900 block">{property.neighborhood}</span>
          <span className="text-xs text-slate-500">Community</span>
        </div>
      </div>

      {/* Main Grid: Details + Agent Contact Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Description, Features, Amenities, Map */}
        <div className="lg:col-span-8 space-y-8">
          {/* Description */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Property Description
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Interior & Exterior Features */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Key Features & Upgrades
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Community Amenities */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Neighborhood & Community Amenities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700">
                  <Shield className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Google Map Section */}
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Location & Map
            </h2>
            <GoogleMapEmbed title={`${property.address} Location`} />
          </div>

          {/* Integrated Mortgage Calculator for this property */}
          <div>
            <MortgageCalculator initialPrice={property.price} />
          </div>
        </div>

        {/* Right Column: Sticky Agent Contact Card & Schedule Showing Form */}
        <div className="lg:col-span-4 space-y-6">
          {/* Agent Card */}
          <div className="sticky top-24 bg-white p-6 rounded-3xl border border-slate-200 shadow-lg space-y-5">
            <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-800 border-2 border-amber-400 shrink-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
                  alt="Sarai Cortes Realtor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[11px] uppercase font-bold text-amber-600 tracking-wider block">
                  Listing Agent
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {BUSINESS_INFO.agent}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {BUSINESS_INFO.brokerage}
                </p>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="space-y-2.5">
              <button
                onClick={() => onScheduleShowing(property)}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Private Showing</span>
              </button>

              <a
                href={getWhatsAppLink(
                  `Hello Sarai, I would like to ask questions about ${property.title} located at ${property.address} (MLS #${property.mlsNumber}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Sarai (+1 407-319-9570)</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </div>

            {/* Quick Inquiry Box */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
                Send Direct Message
              </h4>

              {inquirySubmitted ? (
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                  <p className="text-xs font-bold text-emerald-900">Message Sent!</p>
                  <p className="text-[11px] text-emerald-700">
                    Sarai Cortes has received your inquiry for this property.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number (Optional)"
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <textarea
                      rows={3}
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors shadow"
                  >
                    Send Property Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Similar Properties Section */}
      {similarProperties.length > 0 && (
        <div className="pt-12 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
                You May Also Like
              </span>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Similar Properties Nearby
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarProperties.map((p) => (
              <PropertyCard
                key={p.id}
                property={p}
                onSelectProperty={(selected) => {
                  onSelectProperty(selected);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onScheduleShowing={onScheduleShowing}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
