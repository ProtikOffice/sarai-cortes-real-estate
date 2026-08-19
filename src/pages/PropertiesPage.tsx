import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCcw,
  Sparkles,
  Home,
  Waves,
  MapPin,
  ChevronDown
} from 'lucide-react';
import { Property, FilterState } from '../types';
import { DEMO_PROPERTIES } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';

interface PropertiesPageProps {
  onSelectProperty: (property: Property) => void;
  onScheduleShowing: (property: Property) => void;
  initialFilters?: Partial<FilterState>;
  onNavigate: (page: string) => void;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  onSelectProperty,
  onScheduleShowing,
  initialFilters,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>(initialFilters?.searchQuery || '');
  const [location, setLocation] = useState<string>(initialFilters?.location || '');
  const [type, setType] = useState<string>(initialFilters?.type || '');
  const [minPrice, setMinPrice] = useState<number | ''>(initialFilters?.minPrice ?? '');
  const [maxPrice, setMaxPrice] = useState<number | ''>(initialFilters?.maxPrice ?? '');
  const [bedrooms, setBedrooms] = useState<string>(initialFilters?.bedrooms || '');
  const [bathrooms, setBathrooms] = useState<string>(initialFilters?.bathrooms || '');
  const [poolOnly, setPoolOnly] = useState<boolean>(initialFilters?.poolOnly || false);
  const [waterfrontOnly, setWaterfrontOnly] = useState<boolean>(initialFilters?.waterfrontOnly || false);
  const [sortBy, setSortBy] = useState<string>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setSearchQuery('');
    setLocation('');
    setType('');
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('');
    setBathrooms('');
    setPoolOnly(false);
    setWaterfrontOnly(false);
    setSortBy('newest');
  };

  const filteredProperties = useMemo(() => {
    return DEMO_PROPERTIES.filter((item) => {
      // Search query in title, address, description, MLS
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQ =
          item.title.toLowerCase().includes(q) ||
          item.address.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          item.zip.toLowerCase().includes(q) ||
          item.mlsNumber.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        if (!matchesQ) return false;
      }

      // Location
      if (location && item.city.toLowerCase() !== location.toLowerCase() && item.neighborhood.toLowerCase() !== location.toLowerCase()) {
        return false;
      }

      // Type
      if (type && item.propertyType !== type) {
        return false;
      }

      // Min Price
      if (minPrice !== '' && item.price < Number(minPrice)) {
        return false;
      }

      // Max Price
      if (maxPrice !== '' && item.price > Number(maxPrice)) {
        return false;
      }

      // Bedrooms
      if (bedrooms !== '' && item.bedrooms < Number(bedrooms)) {
        return false;
      }

      // Bathrooms
      if (bathrooms !== '' && item.bathrooms < Number(bathrooms)) {
        return false;
      }

      // Pool
      if (poolOnly && !item.isPoolHome) {
        return false;
      }

      // Waterfront
      if (waterfrontOnly && !item.isWaterfront) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'sqft-desc') return b.sqft - a.sqft;
      return b.yearBuilt - a.yearBuilt; // default newest
    });
  }, [searchQuery, location, type, minPrice, maxPrice, bedrooms, bathrooms, poolOnly, waterfrontOnly, sortBy]);

  const displayedProperties = filteredProperties.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 mb-1">
            <Home className="w-4 h-4" />
            <span>Central Florida Catalog</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Properties in St. Cloud & Surrounding Areas
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse currently available homes, townhouses, and luxury estates.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900">{filteredProperties.length}</strong> listings
          </span>
        </div>
      </div>

      {/* Filter and Search Bar Section */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-4">
        {/* Search Input Row */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by address, subdivision, city, zip code, or MLS number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 bg-slate-200 px-2 py-0.5 rounded"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Location */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-400"
            >
              <option value="">All Areas</option>
              <option value="St. Cloud">St. Cloud</option>
              <option value="Harmony">Harmony</option>
              <option value="Lake Nona">Lake Nona</option>
              <option value="Kissimmee">Kissimmee</option>
            </select>
          </div>

          {/* Property Type */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-400"
            >
              <option value="">All Types</option>
              <option value="Single Family">Single Family</option>
              <option value="Luxury Estate">Luxury Estate</option>
              <option value="Townhouse">Townhouse</option>
              <option value="Waterfront">Waterfront</option>
            </select>
          </div>

          {/* Min Price */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Min Price
            </label>
            <select
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-400"
            >
              <option value="">No Min</option>
              <option value="350000">$350,000</option>
              <option value="450000">$450,000</option>
              <option value="550000">$550,000</option>
              <option value="700000">$700,000</option>
            </select>
          </div>

          {/* Max Price */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Max Price
            </label>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-400"
            >
              <option value="">No Max</option>
              <option value="500000">$500,000</option>
              <option value="650000">$650,000</option>
              <option value="800000">$800,000</option>
              <option value="1000000">$1,000,000</option>
            </select>
          </div>

          {/* Bedrooms */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Beds
            </label>
            <select
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-400"
            >
              <option value="">Any Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
              <option value="5">5+ Beds</option>
            </select>
          </div>

          {/* Bathrooms */}
          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Baths
            </label>
            <select
              value={bathrooms}
              onChange={(e) => setBathrooms(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-400"
            >
              <option value="">Any Baths</option>
              <option value="2">2+ Baths</option>
              <option value="3">3+ Baths</option>
              <option value="4">4+ Baths</option>
            </select>
          </div>
        </div>

        {/* Feature Checkboxes & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={poolOnly}
                onChange={(e) => setPoolOnly(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
              />
              <span>Pool Homes Only</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={waterfrontOnly}
                onChange={(e) => setWaterfrontOnly(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
              />
              <span>Waterfront Only</span>
            </label>
          </div>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>

      {/* Controls Bar: Sort and Grid/List Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-semibold">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
          >
            <option value="newest">Newest Listed First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="sqft-desc">Living Area (Sq Ft)</option>
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 bg-slate-200 p-1 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Property Cards Container */}
      {filteredProperties.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
          <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
            <Filter className="w-8 h-8" />
          </div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            No properties match your criteria
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Try adjusting your price range, location, or bedrooms filter to view available listings in St. Cloud and Central Florida.
          </p>
          <button
            onClick={handleReset}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'
              : 'flex flex-col gap-6'
          }
        >
          {displayedProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelectProperty={onSelectProperty}
              onScheduleShowing={onScheduleShowing}
              isFavorite={favorites.includes(property.id)}
              onToggleFavorite={toggleFavorite}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}

      {/* Pagination / Load More Button */}
      {filteredProperties.length > visibleCount && (
        <div className="text-center pt-8">
          <button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="px-8 py-3 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm hover:shadow transition-all"
          >
            Load More Properties ({filteredProperties.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
};
