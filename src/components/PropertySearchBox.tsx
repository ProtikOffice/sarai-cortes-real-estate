import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign, Bed, Bath, SlidersHorizontal } from 'lucide-react';
import { FilterState } from '../types';

interface PropertySearchBoxProps {
  onSearch: (filters: Partial<FilterState>) => void;
  initialFilters?: Partial<FilterState>;
  compact?: boolean;
}

export const PropertySearchBox: React.FC<PropertySearchBoxProps> = ({
  onSearch,
  initialFilters,
  compact = false,
}) => {
  const [listingType, setListingType] = useState<'buy' | 'rent'>(
    initialFilters?.listingType === 'rent' ? 'rent' : 'buy'
  );
  const [location, setLocation] = useState<string>(initialFilters?.location || '');
  const [type, setType] = useState<string>(initialFilters?.type || '');
  const [minPrice, setMinPrice] = useState<number | ''>(initialFilters?.minPrice ?? '');
  const [maxPrice, setMaxPrice] = useState<number | ''>(initialFilters?.maxPrice ?? '');
  const [bedrooms, setBedrooms] = useState<string>(initialFilters?.bedrooms || '');
  const [bathrooms, setBathrooms] = useState<string>(initialFilters?.bathrooms || '');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      listingType,
      location,
      type,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
    });
  };

  return (
    <div
      id="property-search-container"
      className="w-full bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200/80 p-4 sm:p-6 text-slate-900"
    >
      {/* Buy / Rent Tab Selectors */}
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setListingType('buy')}
          className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
            listingType === 'buy'
              ? 'bg-slate-950 text-white shadow'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Buy Properties
        </button>
        <button
          type="button"
          onClick={() => setListingType('rent')}
          className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
            listingType === 'rent'
              ? 'bg-slate-950 text-white shadow'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Rent Properties
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {/* Location */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Location</span>
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white"
            >
              <option value="">All Florida Areas</option>
              <option value="St. Cloud">St. Cloud, FL</option>
              <option value="Harmony">Harmony, FL</option>
              <option value="Lake Nona">Lake Nona, FL</option>
              <option value="Kissimmee">Kissimmee, FL</option>
            </select>
          </div>

          {/* Property Type */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-amber-500" />
              <span>Property Type</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white"
            >
              <option value="">All Property Types</option>
              <option value="Single Family">Single Family Home</option>
              <option value="Luxury Estate">Luxury Estate</option>
              <option value="Townhouse">Townhouse</option>
              <option value="Waterfront">Waterfront Home</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-amber-500" />
              <span>Price Range</span>
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <select
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="">Min Price</option>
                <option value="300000">$300k</option>
                <option value="400000">$400k</option>
                <option value="500000">$500k</option>
                <option value="600000">$600k</option>
                <option value="750000">$750k</option>
              </select>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2.5 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="">Max Price</option>
                <option value="450000">$450k</option>
                <option value="600000">$600k</option>
                <option value="750000">$750k</option>
                <option value="900000">$900k</option>
                <option value="1200000">$1.2M+</option>
              </select>
            </div>
          </div>

          {/* Search Button & Advanced Toggle */}
          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors border border-slate-200"
              title="More Filters"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
            <button
              type="submit"
              id="hero-search-submit-btn"
              className="flex-1 py-3 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wide cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Search Properties</span>
            </button>
          </div>
        </div>

        {/* Advanced Filters Expandable Row */}
        {showAdvanced && (
          <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fadeIn">
            {/* Bedrooms */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-amber-500" />
                <span>Bedrooms</span>
              </label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium text-slate-800"
              >
                <option value="">Any Beds</option>
                <option value="3">3+ Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
                <option value="5">5+ Bedrooms</option>
              </select>
            </div>

            {/* Bathrooms */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-amber-500" />
                <span>Bathrooms</span>
              </label>
              <select
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium text-slate-800"
              >
                <option value="">Any Baths</option>
                <option value="2">2+ Bathrooms</option>
                <option value="3">3+ Bathrooms</option>
                <option value="4">4+ Bathrooms</option>
              </select>
            </div>

            {/* Quick Reset */}
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => {
                  setLocation('');
                  setType('');
                  setMinPrice('');
                  setMaxPrice('');
                  setBedrooms('');
                  setBathrooms('');
                  onSearch({});
                }}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-xl transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
