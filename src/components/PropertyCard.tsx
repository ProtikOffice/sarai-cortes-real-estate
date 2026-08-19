import React, { useState } from 'react';
import {
  Bed,
  Bath,
  Square,
  MapPin,
  Heart,
  Calendar,
  Sparkles,
  Waves,
  ArrowRight,
} from 'lucide-react';
import { Property } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface PropertyCardProps {
  property: Property;
  onSelectProperty: (property: Property) => void;
  onScheduleShowing?: (property: Property) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (propertyId: string) => void;
  viewMode?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelectProperty,
  onScheduleShowing,
  isFavorite = false,
  onToggleFavorite,
  viewMode = 'grid',
}) => {
  const [favorite, setFavorite] = useState(isFavorite);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newFav = !favorite;
    setFavorite(newFav);
    if (onToggleFavorite) {
      onToggleFavorite(property.id);
    }
  };

  const handleScheduleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onScheduleShowing) {
      onScheduleShowing(property);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (viewMode === 'list') {
    return (
      <div
        id={`property-card-${property.id}`}
        onClick={() => onSelectProperty(property)}
        className="group bg-white rounded-2xl border border-slate-200 hover:border-amber-400/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col md:flex-row"
      >
        {/* Image Container */}
        <div className="relative md:w-80 lg:w-96 h-60 md:h-auto shrink-0 overflow-hidden">
          <ImageWithFallback
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Status Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-lg bg-slate-900/90 text-white backdrop-blur-sm shadow">
              {property.status}
            </span>
            {property.isPoolHome && (
              <span className="px-2 py-1 text-[11px] font-semibold rounded-lg bg-cyan-600/90 text-white backdrop-blur-sm shadow flex items-center gap-1">
                <Waves className="w-3 h-3" /> Pool
              </span>
            )}
          </div>

          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md backdrop-blur-sm transition-transform hover:scale-110 z-10"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                favorite ? 'fill-red-500 text-red-500' : 'text-slate-600'
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
                {property.propertyType} • {property.neighborhood}
              </span>
              <span className="text-xs text-slate-400 font-mono">MLS #{property.mlsNumber}</span>
            </div>

            <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1 mb-2">
              {property.title}
            </h3>

            <p className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                {property.address}, {property.city}, {property.state} {property.zip}
              </span>
            </p>

            {/* Key Specs */}
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-slate-700 mb-4">
              <div className="flex items-center gap-1.5 text-xs">
                <Bed className="w-4 h-4 text-amber-500" />
                <span className="font-bold">{property.bedrooms}</span> <span className="text-slate-500">Beds</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Bath className="w-4 h-4 text-amber-500" />
                <span className="font-bold">{property.bathrooms}</span> <span className="text-slate-500">Baths</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Square className="w-4 h-4 text-amber-500" />
                <span className="font-bold">{property.sqft.toLocaleString()}</span> <span className="text-slate-500">Sq Ft</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Offered at</span>
              <span className="font-display text-2xl font-bold text-slate-950">
                {formatPrice(property.price)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleScheduleClick}
                className="px-3 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors flex items-center gap-1"
              >
                <Calendar className="w-3.5 h-3.5 text-slate-600" />
                <span className="hidden sm:inline">Schedule</span> Showing
              </button>
              <button
                onClick={() => onSelectProperty(property)}
                className="px-4 py-2 text-xs font-bold rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white transition-colors flex items-center gap-1 shadow-sm"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div
      id={`property-card-${property.id}`}
      onClick={() => onSelectProperty(property)}
      className="group bg-white rounded-2xl border border-slate-200 hover:border-amber-400/80 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col h-full transform hover:-translate-y-1"
    >
      {/* Card Header / Image */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Status Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-slate-950/90 text-white backdrop-blur-sm shadow-md border border-slate-700/50">
            {property.status}
          </span>
          {property.isFeatured && (
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-amber-500 text-slate-950 backdrop-blur-sm shadow flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
          )}
          {property.isPoolHome && (
            <span className="px-2 py-1 text-[11px] font-semibold rounded-md bg-cyan-600 text-white backdrop-blur-sm shadow flex items-center gap-1">
              <Waves className="w-3 h-3" /> Pool
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md backdrop-blur-sm transition-transform hover:scale-110 z-10"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              favorite ? 'fill-red-500 text-red-500' : 'text-slate-600'
            }`}
          />
        </button>

        {/* Price Tag Floating over image bottom */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white z-10">
          <span className="font-display text-2xl font-bold tracking-tight text-white drop-shadow-md">
            {formatPrice(property.price)}
          </span>
          <span className="text-[11px] font-medium bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-sm">
            {property.propertyType}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-amber-700 font-semibold mb-1">
            <span>{property.neighborhood}, FL</span>
            <span className="text-slate-400 font-mono">MLS #{property.mlsNumber}</span>
          </div>

          <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1 mb-2">
            {property.title}
          </h3>

          <p className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>
              {property.address}, {property.city}, {property.state} {property.zip}
            </span>
          </p>

          {/* Specs Bar */}
          <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 mb-4">
            <div className="flex items-center gap-1.5 text-xs">
              <Bed className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-bold">{property.bedrooms}</span> <span className="text-slate-500 text-[11px]">Beds</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <Bath className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-bold">{property.bathrooms}</span> <span className="text-slate-500 text-[11px]">Baths</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <Square className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-bold">{property.sqft.toLocaleString()}</span> <span className="text-slate-500 text-[11px]">SqFt</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
          <button
            onClick={handleScheduleClick}
            className="flex-1 py-2 px-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center justify-center gap-1"
          >
            <Calendar className="w-3.5 h-3.5 text-slate-600" />
            <span>Showing</span>
          </button>

          <button
            onClick={() => onSelectProperty(property)}
            className="flex-1 py-2 px-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-500 rounded-lg transition-colors flex items-center justify-center gap-1 shadow-sm"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
