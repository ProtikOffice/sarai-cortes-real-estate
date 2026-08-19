import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
  Navigation,
  Building,
  User,
  HelpCircle
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppLink, getDirectionsUrl } from '../data/business';
import { ContactFormData } from '../types';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Buying a Property',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.message.trim()) errs.message = 'Please provide a brief message';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-semibold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5" />
          <span>Get in Touch</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
          Contact Sarai Cortes
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          We are here to answer questions, arrange private showings, and help with all your real estate needs in St. Cloud, FL and Central Florida.
        </p>
      </div>

      {/* Main Grid: Form + Office Info & Direct Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Form Column */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
            Send a Direct Inquiry
          </h2>
          <p className="text-xs text-slate-500 mb-6">
            Fill out the form below and Sarai will get back to you promptly.
          </p>

          {isSubmitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Thank You, {formData.name}!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your message regarding <span className="font-semibold text-slate-800">{formData.inquiryType}</span> has been received. Sarai Cortes will respond within 24 hours.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getWhatsAppLink(`Hello Sarai, I just sent an inquiry regarding ${formData.inquiryType}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Immediate WhatsApp Note</span>
                </a>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      inquiryType: 'Buying a Property',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Elena Ramos"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="elena@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="(407) 555-0123"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Inquiry Type *
                </label>
                <select
                  value={formData.inquiryType}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      inquiryType: e.target.value as any,
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <option value="Buying a Property">Buying a Property</option>
                  <option value="Selling a Property">Selling a Property</option>
                  <option value="Property Showing">Property Showing</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can Sarai help you? Share details about your budget, preferred area, or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                {errors.message && <p className="text-[11px] text-red-600 mt-1">{errors.message}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Office & Direct Contact Cards Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Business Card */}
          <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
            <div className="border-b border-slate-800 pb-5">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-1">
                Real Estate Professional
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                {BUSINESS_INFO.agent}
              </h3>
              <p className="text-sm text-slate-300 font-medium mt-0.5">
                {BUSINESS_INFO.brokerage}
              </p>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 text-xs sm:text-sm">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Office Location</p>
                <p className="text-slate-300">{BUSINESS_INFO.address.street}</p>
                <p className="text-slate-300">
                  {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.state} {BUSINESS_INFO.address.zip}
                </p>
                <p className="text-slate-400">{BUSINESS_INFO.address.country}</p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex items-start gap-3 text-xs sm:text-sm">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="w-full">
                <p className="font-bold text-white mb-1">Business Hours</p>
                <div className="space-y-1 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Monday – Saturday:</span>
                    <span className="font-mono text-slate-200">9:00 AM – 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Sunday:</span>
                    <span className="font-mono text-amber-300">11:00 AM – 5:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2.5">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {BUSINESS_INFO.whatsapp}</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Direct Call: {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Google Maps Section with Full Working Map and Links */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Interactive Location
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Visit Us in St. Cloud, Florida
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <a
              href={BUSINESS_INFO.googleMaps.shortLink1}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-700 hover:text-amber-800 font-semibold inline-flex items-center gap-1"
            >
              <span>Map Link 1</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span className="text-slate-300">•</span>
            <a
              href={BUSINESS_INFO.googleMaps.shortLink2}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-700 hover:text-amber-800 font-semibold inline-flex items-center gap-1"
            >
              <span>Map Link 2</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <GoogleMapEmbed heightClass="h-96 sm:h-[450px]" />
      </div>
    </div>
  );
};
