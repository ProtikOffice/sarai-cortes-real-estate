export type PropertyType = 'Single Family' | 'Townhouse' | 'Condo' | 'Luxury Estate' | 'Pool Home' | 'Waterfront';
export type ListingStatus = 'For Sale' | 'For Rent' | 'Pending' | 'New';

export interface Property {
  id: string;
  title: string;
  price: number;
  rentPrice?: number;
  status: ListingStatus;
  propertyType: PropertyType;
  address: string;
  city: string;
  state: string;
  zip: string;
  neighborhood: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  yearBuilt: number;
  garage: number;
  hoaFeePerMonth?: number;
  images: string[];
  description: string;
  features: string[];
  amenities: string[];
  isFeatured?: boolean;
  isPoolHome?: boolean;
  isWaterfront?: boolean;
  virtualTourUrl?: string;
  mlsNumber: string;
}

export interface Neighborhood {
  id: string;
  name: string;
  headline: string;
  description: string;
  image: string;
  averagePrice: string;
  vibe: string;
  highlights: string[];
  popularFor: string[];
}

export interface BusinessInfo {
  name: string;
  agent: string;
  brokerage: string;
  fullTitle: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    formatted: string;
  };
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  whatsappPrefilledMessage: string;
  email: string;
  hours: {
    weekday: string;
    sunday: string;
    details: { day: string; hours: string }[];
  };
  googleMaps: {
    embedUrl: string;
    shortLink1: string;
    shortLink2: string;
  };
}

export interface ShowingRequestData {
  propertyId?: string;
  propertyTitle?: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  attendees: string;
  message?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  inquiryType: 'Buying a Property' | 'Selling a Property' | 'Property Showing' | 'General Inquiry';
  message: string;
}

export interface FilterState {
  searchQuery: string;
  type: string;
  location: string;
  minPrice: number | '';
  maxPrice: number | '';
  bedrooms: string;
  bathrooms: string;
  listingType: 'all' | 'buy' | 'rent';
  sortBy: 'price-asc' | 'price-desc' | 'newest' | 'sqft-desc';
  poolOnly: boolean;
  waterfrontOnly: boolean;
}
