import React from 'react';
import { MapPin, ArrowRight, CheckCircle2, DollarSign, Waves, Compass, Home } from 'lucide-react';
import { NEIGHBORHOODS } from '../data/neighborhoods';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FilterState } from '../types';

interface NeighborhoodsPageProps {
  onExploreNeighborhood: (neighborhoodName: string) => void;
  selectedNeighborhoodId?: string;
  onNavigate: (page: string) => void;
}

export const NeighborhoodsPage: React.FC<NeighborhoodsPageProps> = ({
  onExploreNeighborhood,
  onNavigate,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-semibold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5" />
          <span>Local Area Guides</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
          Explore Central Florida Neighborhoods
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          From tranquil lakeside communities in St. Cloud to cutting-edge medical hubs in Lake Nona, discover where you belong in Central Florida.
        </p>
      </div>

      {/* Neighborhood Detailed Cards */}
      <div className="space-y-12">
        {NEIGHBORHOODS.map((n, idx) => (
          <div
            key={n.id}
            id={`neighborhood-${n.id}`}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0"
          >
            {/* Image Column */}
            <div
              className={`lg:col-span-6 relative min-h-[300px] lg:min-h-[420px] ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <ImageWithFallback
                src={n.image}
                alt={n.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
                  Average Price: {n.averagePrice}
                </span>
                <p className="font-display text-2xl font-bold">{n.name}, FL</p>
              </div>
            </div>

            {/* Content Column */}
            <div
              className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 ${
                idx % 2 === 1 ? 'lg:order-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
                    Community Profile
                  </span>
                  <span className="text-xs bg-slate-100 px-2.5 py-1 rounded-full text-slate-700 font-medium">
                    {n.vibe}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                  {n.name}
                </h2>

                <p className="text-xs text-amber-700 font-semibold mb-3 italic">
                  "{n.headline}"
                </p>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {n.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-900 block">
                    Community Highlights:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    {n.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {n.popularFor.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onExploreNeighborhood(n.name)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>Explore {n.name} Homes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Consultation Banner */}
      <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl text-center space-y-4 border border-slate-800">
        <h3 className="font-display text-2xl font-bold">
          Not Sure Which Neighborhood Fits You Best?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Sarai Cortes can provide personalized recommendations based on your work commute, school preferences, and budget.
        </p>
        <button
          onClick={() => onNavigate('contact')}
          className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow"
        >
          Request Neighborhood Consultation
        </button>
      </div>
    </div>
  );
};
