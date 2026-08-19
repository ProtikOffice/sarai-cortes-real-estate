import { BusinessInfo } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Sarai Cortes Real Estate with Florida Realty Result',
  agent: 'Sarai Cortes',
  brokerage: 'Florida Realty Result',
  fullTitle: 'Sarai Cortes | Real Estate Professional with Florida Realty Result',
  address: {
    street: '1211 12th St',
    city: 'St Cloud',
    state: 'FL',
    zip: '34769',
    country: 'United States',
    formatted: '1211 12th St, St Cloud, FL 34769, United States',
  },
  phone: '+1 (407) 319-9570',
  phoneRaw: '+14073199570',
  whatsapp: '+1 407-319-9570',
  whatsappRaw: '14073199570',
  whatsappPrefilledMessage: "Hello Sarai, I'm interested in a property in St. Cloud, Florida.",
  email: 'sarai@floridarealtyresult.com',
  hours: {
    weekday: 'Monday – Saturday: 9:00 AM – 7:00 PM',
    sunday: 'Sunday: 11:00 AM – 5:00 PM',
    details: [
      { day: 'Monday', hours: '9:00 AM – 7:00 PM' },
      { day: 'Tuesday', hours: '9:00 AM – 7:00 PM' },
      { day: 'Wednesday', hours: '9:00 AM – 7:00 PM' },
      { day: 'Thursday', hours: '9:00 AM – 7:00 PM' },
      { day: 'Friday', hours: '9:00 AM – 7:00 PM' },
      { day: 'Saturday', hours: '9:00 AM – 7:00 PM' },
      { day: 'Sunday', hours: '11:00 AM – 5:00 PM' },
    ],
  },
  googleMaps: {
    // Official interactive embed coordinates for 1211 12th St, St Cloud, FL 34769
    embedUrl: 'https://maps.google.com/maps?q=1211+12th+St,+St+Cloud,+FL+34769&t=&z=15&ie=UTF8&iwloc=&output=embed',
    shortLink1: 'https://maps.app.goo.gl/dNj4rgoXxsU2M7Rz6',
    shortLink2: 'https://maps.app.goo.gl/pWoGL5o47dtoGiRa7',
  },
};

export const getWhatsAppLink = (customMessage?: string) => {
  const message = encodeURIComponent(customMessage || BUSINESS_INFO.whatsappPrefilledMessage);
  return `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${message}`;
};

export const getDirectionsUrl = () => {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    BUSINESS_INFO.address.formatted
  )}`;
};
