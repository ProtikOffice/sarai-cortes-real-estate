import React from 'react';
import { MapPin, Navigation, ExternalLink, Compass } from 'lucide-react';
import { BUSINESS_INFO, getDirectionsUrl } from '../data/business';

interface GoogleMapEmbedProps {
  heightClass?: string;
  showDetailsCard?: boolean;
  title?: string;
}

export const GoogleMapEmbed: React.FC<GoogleMapEmbedProps> = ({
  heightClass = 'h-96 md:h-[420px]',
  showDetailsCard = true,
  title = 'Office Location',
}) => {
  return (
    <div id="google-map-section" className="relative w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
      {/* Map Header / Actions Bar */}
      <div className="bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold block">Interactive Location</span>
            <h4 className="text-sm font-semibold text-white">{BUSINESS_INFO.brokerage} • {BUSINESS_INFO.address.city}, FL</h4>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={BUSINESS_INFO.googleMaps.shortLink1}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700 hover:text-white"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={getDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg transition-colors shadow-sm"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      {/* Embedded Google Map */}
      <div className={`relative w-full ${heightClass} bg-slate-100`}>
        <iframe
          title={`Google Maps location for ${BUSINESS_INFO.name} at ${BUSINESS_INFO.address.formatted}`}
          src={BUSINESS_INFO.googleMaps.embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      </div>

      {/* Details Footer with Location & Quick Links */}
      {showDetailsCard && (
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-slate-900">{BUSINESS_INFO.address.formatted}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                Conveniently located in historic St. Cloud near Lakefront Park and Narcoossee Rd.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">Quick Map Links:</span>
            <a
              href={BUSINESS_INFO.googleMaps.shortLink1}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-700 hover:text-amber-800 font-medium hover:underline inline-flex items-center gap-1"
            >
              <span>Map Link 1</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-slate-300">•</span>
            <a
              href={BUSINESS_INFO.googleMaps.shortLink2}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-700 hover:text-amber-800 font-medium hover:underline inline-flex items-center gap-1"
            >
              <span>Map Link 2</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
