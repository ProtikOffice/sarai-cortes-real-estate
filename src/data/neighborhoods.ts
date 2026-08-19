import { Neighborhood } from '../types';

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'st-cloud',
    name: 'St. Cloud',
    headline: 'Small-Town Florida Charm with Lakeside Living',
    description:
      'Known as "The Friendly Soldier City," St. Cloud combines historic charm, a picturesque lakefront park along East Lake Tohopekaliga, top-rated schools, and expansive acreage properties alongside new modern developments.',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    averagePrice: '$420,000',
    vibe: 'Relaxed, family-friendly, watersports & outdoor recreation',
    highlights: [
      'St. Cloud Lakefront Park with splash pad, marina, and sandy beach',
      'Charming historic downtown with boutique shopping and local dining',
      'No CDD fee options and acreage properties available',
      'Fast access to Orlando International Airport via Narcoossee Rd',
    ],
    popularFor: ['Waterfront living', 'Single-family homes', 'Acreage lots', 'Boating & fishing'],
  },
  {
    id: 'lake-nona',
    name: 'Lake Nona',
    headline: 'Innovative Master-Planned Medical City Hub',
    description:
      'A world-renowned master-planned community just north of St. Cloud featuring cutting-edge health and life sciences, gigabit-enabled neighborhoods, public art installations, and premier golf & country club communities.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    averagePrice: '$780,000',
    vibe: 'Modern, high-tech, wellness-oriented, luxury lifestyle',
    highlights: [
      'Lake Nona Medical City & UCF Academic Health Sciences',
      'USTA National Campus with 100 tennis courts',
      'Laureate Park community with autonomous shuttles and fiber speed',
      'Vibrant Boxi Park outdoor dining and live entertainment',
    ],
    popularFor: ['Luxury modern architecture', 'Medical & tech professionals', 'Resort amenities'],
  },
  {
    id: 'harmony',
    name: 'Harmony',
    headline: 'Eco-Friendly Sanctuary with Johnny Miller Golf',
    description:
      'Designed around natural Florida conservation, Harmony offers over 70% preserved green space, two private lakes with complimentary resident watercraft, miles of hiking trails, and a vibrant community town square.',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    averagePrice: '$495,000',
    vibe: 'Eco-conscious, tranquil, golf-lifestyle, nature-focused',
    highlights: [
      'Harmony Golf Preserve 18-hole Johnny Miller Signature Course',
      'Resident-only access to Buck Lake and Cat Lake with pontoon boats & kayaks',
      'Dark-Sky lighting initiative preserving the night skies',
      'Community schools, dog parks, and community gardens',
    ],
    popularFor: ['Golf enthusiasts', 'Nature lovers', 'Eco-friendly modern homes'],
  },
  {
    id: 'kissimmee',
    name: 'Kissimmee',
    headline: 'Vibrant Central Hub with Historic & Waterfront Appeal',
    description:
      'Directly adjacent to St. Cloud, Kissimmee offers diverse housing options ranging from lakefront estates along Lake Tohopekaliga to active family subdivisions with convenient highway access to theme parks and downtown Orlando.',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80',
    averagePrice: '$385,000',
    vibe: 'Dynamic, multicultural, convenient commute, lake recreation',
    highlights: [
      'Lakefront Park on Lake Toho with pier and festival grounds',
      'SunRail commuter train access directly to downtown Orlando',
      'Diverse selection of gated townhomes and single-family communities',
      'World-renowned bass fishing tournaments',
    ],
    popularFor: ['First-time buyers', 'Townhomes & condos', 'Convenient highway access'],
  },
];
