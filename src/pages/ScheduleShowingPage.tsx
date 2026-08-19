import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  Users,
  CheckCircle2,
  MessageCircle,
  Home,
  ShieldCheck
} from 'lucide-react';
import { DEMO_PROPERTIES } from '../data/properties';
import { BUSINESS_INFO, getWhatsAppLink } from '../data/business';
import { ShowingRequestData, Property } from '../types';

interface ScheduleShowingPageProps {
  preselectedProperty?: Property | null;
  onNavigate: (page: string) => void;
}

export const ScheduleShowingPage: React.FC<ScheduleShowingPageProps> = ({
  preselectedProperty,
  onNavigate,
}) => {
  const [formData, setFormData] = useState<ShowingRequestData>({
    propertyId: preselectedProperty?.id || (DEMO_PROPERTIES[0]?.id ?? ''),
    propertyTitle: preselectedProperty?.title || (DEMO_PROPERTIES[0]?.title ?? ''),
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '10:00 AM',
    attendees: '2',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.length < 7) errs.phone = 'Valid phone number is required';
    if (!formData.preferredDate) errs.preferredDate = 'Please pick a preferred date';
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-semibold uppercase tracking-wider">
          <Calendar className="w-3.5 h-3.5" />
          <span>Private Showing Request</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
          Schedule a Property Showing
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
          Tour your favorite St. Cloud and Central Florida homes with personalized attention from Sarai Cortes.
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
        {isSubmitted ? (
          <div className="text-center py-10 space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Thank you! Your showing request has been received.
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
                We have registered your appointment request for <span className="font-bold text-slate-900">{formData.name}</span>. Sarai Cortes will verify access with the property owners and confirm with you shortly.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl text-left text-xs sm:text-sm text-slate-700 max-w-lg mx-auto space-y-2 border border-slate-200">
              <p>
                <strong className="text-slate-900">Property:</strong> {formData.propertyTitle}
              </p>
              <p>
                <strong className="text-slate-900">Requested Date & Time:</strong> {formData.preferredDate} at {formData.preferredTime}
              </p>
              <p>
                <strong className="text-slate-900">Party Size:</strong> {formData.attendees}
              </p>
              <p>
                <strong className="text-slate-900">Contact:</strong> {formData.email} • {formData.phone}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={getWhatsAppLink(`Hello Sarai, I submitted a showing request for ${formData.propertyTitle} on ${formData.preferredDate}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>

              <button
                onClick={() => onNavigate('properties')}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Explore More Properties
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-xs sm:text-sm">
            {/* Property Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Home className="w-4 h-4 text-amber-500" />
                <span>Select Property to Tour *</span>
              </label>
              <select
                value={formData.propertyId}
                onChange={(e) => {
                  const found = DEMO_PROPERTIES.find((p) => p.id === e.target.value);
                  setFormData({
                    ...formData,
                    propertyId: e.target.value,
                    propertyTitle: found ? found.title : '',
                  });
                }}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
              >
                {DEMO_PROPERTIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} — ${p.price.toLocaleString()} ({p.neighborhood}, FL)
                  </option>
                ))}
              </select>
            </div>

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-amber-500" />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Carlos Alvarez"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
                {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-amber-500" />
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="carlos@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
                {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Phone & Attendees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-amber-500" />
                  <span>Phone Number *</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(407) 555-0199"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
                {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-amber-500" />
                  <span>Number of People</span>
                </label>
                <select
                  value={formData.attendees}
                  onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900"
                >
                  <option value="1 person">1 person</option>
                  <option value="2 people">2 people</option>
                  <option value="3 - 4 people">3 – 4 people</option>
                  <option value="5+ people">5+ people</option>
                </select>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <span>Preferred Date *</span>
                </label>
                <input
                  type="date"
                  required
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
                />
                {errors.preferredDate && <p className="text-[11px] text-red-600 mt-1">{errors.preferredDate}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>Preferred Time Slot</span>
                </label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900"
                >
                  <option value="9:30 AM">9:30 AM (Morning)</option>
                  <option value="11:00 AM">11:00 AM (Late Morning)</option>
                  <option value="1:30 PM">1:30 PM (Early Afternoon)</option>
                  <option value="3:30 PM">3:30 PM (Mid Afternoon)</option>
                  <option value="5:30 PM">5:30 PM (Early Evening)</option>
                </select>
              </div>
            </div>

            {/* Message / Special Notes */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">
                Special Requests or Questions (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Let Sarai know if you need financing guidance or have specific requirements..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-slate-900 focus:ring-2 focus:ring-amber-400 focus:outline-none"
              />
            </div>

            <div className="pt-4 text-center">
              <button
                type="submit"
                id="schedule-showing-submit-btn"
                className="px-10 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all"
              >
                Submit Showing Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
