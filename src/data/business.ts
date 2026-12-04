export const BUSINESS = {
  name: 'Highland Park Pest Control',
  shortName: 'HP Pest Control',
  phoneDisplay: '(323) 744-7566',
  phoneRaw: '+13237447566',
  phoneLink: 'tel:+13237447566',
  address: {
    street: '6060 N Figueroa St Suite F',
    city: 'Highland Park',
    state: 'CA',
    zip: '90042',
    country: 'United States',
    full: '6060 N Figueroa St Suite F, Highland Park, CA 90042, United States',
  },
  website: 'https://www.highlandparkpestcontrol.shop/',
  mapsListing: 'https://maps.app.goo.gl/n8QofwTu4ufC5YkR7',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.3519209508813!2d-118.1904354890305!3d34.11173921447509!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c59bae4b8665%3A0x8c693fee5d47aae9!2sHighland%20Park%20Pest%20Control!5e0!3m2!1sen!2sin!4v1796364932655!5m2!1sen!2sin',
};

export const SITE_URL = 'https://www.highlandparkpestcontrol.shop/';
export const MAIN_LOCATION_SLUG = 'los-angeles';
export const MAIN_LOCATION_AREA_SLUG = 'los-angeles-ca';

export function servicePath(serviceSlug: string): string {
  return `/${serviceSlug}-${MAIN_LOCATION_SLUG}`;
}

export function locationPath(locationSlug: string): string {
  return `/pest-control-service-${locationSlug}`;
}

export type Review = {
  author: string;
  date: string;
  rating: number;
  text: string;
};

export const RATING = { score: 5.0, count: 4 };

export const REVIEWS: Review[] = [
  {
    author: 'A Google User',
    date: 'a week ago',
    rating: 5,
    text: 'Very dependable company that gets rid of pests. Making appointments was easy, talking to them was crystal clear, and the job was done properly.',
  },
  {
    author: 'Joseph Alfonso',
    date: '12 hours ago',
    rating: 5,
    text: 'The customer service at this pest control company is great. The staff was friendly, knowledgeable, and eager to explain what needed to be done. I like how professional they are when they get rid of pests. Something to think about for sure.',
  },
  {
    author: 'Tommie Williams',
    date: 'a day ago',
    rating: 5,
    text: 'This is a great pest control company with helpful employees. It was easy to talk to them, and they answered all of my questions. It was easy to talk about ways to get rid of pests with them. I would strongly suggest that you use their services.',
  },
  {
    author: 'Frank Landry',
    date: '2 days ago',
    rating: 5,
    text: 'Great service for getting rid of pests. They came on time, were polite, and were easy to work with. They explained the process and answered my questions. I liked how thorough and detailed they were. A good way to get rid of pests in the home.',
  },
];

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: string;
};

export type Location = {
  slug: string;
  name: string;
  shortName: string;
  county: string;
  description: string;
  image: string;
  imageAlt: string;
  neighborhoods: string[];
  context: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'general-pest-control',
    name: 'General Pest Control',
    shortName: 'General Pest Control',
    tagline: 'Comprehensive protection against common household pests',
    description:
      'Full-service pest inspections and treatments for the most common household invaders in Highland Park homes and businesses.',
    image:
      'https://images.pexels.com/photos/4176541/pexels-photo-4176541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt:
      'Pest control technician in protective gear treating a residential living room',
    icon: 'ShieldCheck',
  },
  {
    slug: 'ant-control',
    name: 'Ant Control',
    shortName: 'Ant Control',
    tagline: 'Stop ant trails at the source',
    description:
      'Targeted ant treatments that eliminate trails, colonies, and the entry points ants use to invade your property.',
    image:
      'https://images.pexels.com/photos/36583708/pexels-photo-36583708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Close-up of a black ant on wood near a residential foundation',
    icon: 'Bug',
  },
  {
    slug: 'cockroach-control',
    name: 'Cockroach Control',
    shortName: 'Cockroach Control',
    tagline: 'Eradicate roaches from kitchens and bathrooms',
    description:
      'Thorough cockroach treatments for kitchens, bathrooms, and the hidden harborage areas where roaches breed.',
    image:
      'https://images.pexels.com/photos/31661042/pexels-photo-31661042.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Detailed macro photograph of a German cockroach',
    icon: 'BugOff',
  },
  {
    slug: 'spider-control',
    name: 'Spider Control',
    shortName: 'Spider Control',
    tagline: 'Clear webs and keep spiders outside',
    description:
      'Interior and exterior spider treatments that remove webs, address harborage, and deter new spider activity.',
    image:
      'https://images.pexels.com/photos/776607/pexels-photo-776607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Spider in its intricate web near the eave of a home',
    icon: 'Sparkles',
  },
  {
    slug: 'rodent-control',
    name: 'Rodent Control',
    shortName: 'Rodent Control',
    tagline: 'Remove mice and rats, seal them out',
    description:
      'Rodent inspections, trapping, and exclusion guidance for mice and rats in attics, walls, and crawl spaces.',
    image:
      'https://images.pexels.com/photos/7164046/pexels-photo-7164046.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Close-up of a house mouse on a concrete surface',
    icon: 'Rat',
  },
  {
    slug: 'termite-control',
    name: 'Termite Control',
    shortName: 'Termite Control',
    tagline: 'Catch termite activity before it spreads',
    description:
      'Careful termite inspections and targeted treatments to address termite activity around your property.',
    image:
      'https://images.pexels.com/photos/12895294/pexels-photo-12895294.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Termite on damaged wood showing signs of activity',
    icon: 'Search',
  },
  {
    slug: 'bed-bug-control',
    name: 'Bed Bug Control',
    shortName: 'Bed Bug Control',
    tagline: 'Find and treat bed bugs at every stage',
    description:
      'Detailed bed bug inspections and treatment plans for bedrooms, furniture, and shared living spaces.',
    image:
      'https://images.pexels.com/photos/6489093/pexels-photo-6489093.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Bedroom with mattress inspected during a bed bug service',
    icon: 'BedDouble',
  },
  {
    slug: 'flea-tick-control',
    name: 'Flea and Tick Control',
    shortName: 'Flea & Tick Control',
    tagline: 'Protect your home, yard, and pets',
    description:
      'Indoor and outdoor flea and tick treatments for homes with pets, yards, and frequent animal activity.',
    image:
      'https://images.pexels.com/photos/29288051/pexels-photo-29288051.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Cat scratching outdoors, a common sign of flea activity',
    icon: 'HeartPulse',
  },
  {
    slug: 'wasp-bee-control',
    name: 'Wasp and Bee Control',
    shortName: 'Wasp & Bee Control',
    tagline: 'Safe removal of stinging insect nests',
    description:
      'Careful wasp and hornet nest treatment for eaves, attics, walls, and outdoor living areas.',
    image:
      'https://images.pexels.com/photos/65598/wasp-insect-animal-nature-65598.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Wasps tending to a paper nest under a roof overhang',
    icon: 'Hexagon',
  },
  {
    slug: 'mosquito-control',
    name: 'Mosquito Control',
    shortName: 'Mosquito Control',
    tagline: 'Take back your yard from mosquitoes',
    description:
      'Mosquito reduction treatments targeting resting areas and breeding sources around your property.',
    image:
      'https://images.pexels.com/photos/1685610/pexels-photo-1685610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Macro photograph of a mosquito on a blue surface',
    icon: 'Wind',
  },
];

export const LOCATIONS: Location[] = [
  {
    slug: 'highland-park-ca',
    name: 'Highland Park, CA',
    shortName: 'Highland Park',
    county: 'Los Angeles County',
    description:
      'Our home base. Professional pest control for the historic homes and busy commercial corridors of Highland Park, 90042.',
    image:
      'https://images.pexels.com/photos/13278726/pexels-photo-13278726.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Residential street with palm trees in Highland Park, California',
    neighborhoods: ['Montecito Heights border', 'Garvanza', 'Hermon', 'Sycamore Grove area'],
    context:
      'Highland Park’s blend of century-old Craftsman homes, hillside properties, and active commercial strips along Figueroa Street creates year-round pest pressure — from ants and spiders in older wood framing to rodents drawn to dense residential blocks. As a business located right on N Figueroa St, we know the neighborhood and its pest patterns firsthand.',
  },
  {
    slug: 'eagle-rock-ca',
    name: 'Eagle Rock, CA',
    shortName: 'Eagle Rock',
    county: 'Los Angeles County',
    description:
      'Neighborhood pest control for Eagle Rock’s craftsman homes, canyon-adjacent properties, and Colorado Boulevard businesses.',
    image:
      'https://images.pexels.com/photos/15940461/pexels-photo-15940461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Quiet residential street in Eagle Rock, California',
    neighborhoods: ['Eagle Rock Hills', 'Downtown Eagle Rock', 'Comey Trace area'],
    context:
      'Eagle Rock’s hillside homes back directly onto open canyon space, which means recurring exposure to rodents, spiders, and ants moving indoors through the seasons. Older foundations and crawlspace construction in the area reward routine inspections and early treatment.',
  },
  {
    slug: 'glassell-park-ca',
    name: 'Glassell Park, CA',
    shortName: 'Glassell Park',
    county: 'Los Angeles County',
    description:
      'Residential and commercial pest control for Glassell Park’s hillside homes and Gridley Street corridor.',
    image:
      'https://images.pexels.com/photos/28561857/pexels-photo-28561857.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Green hillside neighborhood street in Glassell Park, California',
    neighborhoods: ['Glassell Park Hills', 'Glassell Park Improvement area'],
    context:
      'Glassell Park’s steep lots and mature tree cover give ants, spiders, and rodents plenty of natural harborage close to homes. Hillside properties with decks and crawlspaces need particular attention to moisture and entry-point sealing.',
  },
  {
    slug: 'mount-washington-ca',
    name: 'Mount Washington, CA',
    shortName: 'Mount Washington',
    county: 'Los Angeles County',
    description:
      'Pest control for Mount Washington’s canyon homes, gardens, and hillside properties overlooking the Arroyo.',
    image:
      'https://images.pexels.com/photos/12745590/pexels-photo-12745590.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Palm trees over a residential hillside in Mount Washington, California',
    neighborhoods: ['Mount Washington Highlands', 'Arroyo Seco edge'],
    context:
      'Mount Washington’s canyon setting and generous lot sizes mean wildlife and wood-destroying insects are a constant neighbor. Homes with heavy vegetation and wooden deck structures see the most spider, ant, and termite pressure in the area.',
  },
  {
    slug: 'los-angeles-ca',
    name: 'Los Angeles, CA',
    shortName: 'Los Angeles',
    county: 'Los Angeles County',
    description:
      'Professional pest control service across Northeast and greater Los Angeles for homes and businesses.',
    image:
      'https://images.pexels.com/photos/17260837/pexels-photo-17260837.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Sunlit street with palm trees in Los Angeles, California',
    neighborhoods: ['Northeast LA', 'Greater Los Angeles service area'],
    context:
      'Los Angeles’s dense housing stock, mild year-round climate, and mix of older and newer construction mean pest pressure never truly takes a season off. From apartment blocks to single-family homes, our team tailors treatments to the property and the pest.',
  },
  {
    slug: 'pasadena-ca',
    name: 'Pasadena, CA',
    shortName: 'Pasadena',
    county: 'Los Angeles County',
    description:
      'Trusted pest control for Pasadena’s historic districts, Craftsman homes, and commercial properties.',
    image:
      'https://images.pexels.com/photos/28490242/pexels-photo-28490242.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Aerial view of a Pasadena, California neighborhood with mature trees',
    neighborhoods: ['Old Pasadena', 'Bungalow Heaven area', 'Madison Heights'],
    context:
      'Pasadena’s famous Craftsman and Victorian housing stock is beautiful — and attractive to termites, carpenter ants, and rodents. Older wood structures and mature tree canopies make regular pest inspections a smart investment for Pasadena homeowners.',
  },
  {
    slug: 'glendale-ca',
    name: 'Glendale, CA',
    shortName: 'Glendale',
    county: 'Los Angeles County',
    description:
      'Residential and commercial pest control for Glendale’s hillside homes and Verdugo Mountain neighborhoods.',
    image:
      'https://images.pexels.com/photos/34413924/pexels-photo-34413924.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Historic homes on a suburban street in Glendale, California',
    neighborhoods: ['Verdugo Woodlands', 'Adams Hill area', 'Downtown Glendale'],
    context:
      'Glendale’s neighborhoods border the Verdugo Mountains, so rodents, spiders, and ants regularly move between hillside open space and residential foundations. Commercial corridors downtown need discreet, consistent pest management as well.',
  },
  {
    slug: 'south-pasadena-ca',
    name: 'South Pasadena, CA',
    shortName: 'South Pasadena',
    county: 'Los Angeles County',
    description:
      'Careful, detail-focused pest control for South Pasadena’s tree-lined streets and historic homes.',
    image:
      'https://images.pexels.com/photos/13190807/pexels-photo-13190807.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Tree-lined residential street in South Pasadena, California',
    neighborhoods: ['Mission District area', 'Monterey Hills edge'],
    context:
      'South Pasadena’s mature tree canopy and historically significant homes need a careful hand — thorough inspections and targeted treatments that respect older construction while stopping ants, spiders, rodents, and termites.',
  },
  {
    slug: 'alhambra-ca',
    name: 'Alhambra, CA',
    shortName: 'Alhambra',
    county: 'Los Angeles County',
    description:
      'Reliable pest control for Alhambra’s family homes, apartment communities, and Valley Boulevard businesses.',
    image:
      'https://images.pexels.com/photos/15940461/pexels-photo-15940461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Residential neighborhood street in Alhambra, California',
    neighborhoods: ['Midwick area', 'Alhambra corridor along Valley Blvd'],
    context:
      'Alhambra’s mix of single-family homes and multi-unit properties makes cockroaches, ants, and rodents the most common complaints we hear about. Shared walls and common areas in apartment buildings call for coordinated treatment.',
  },
  {
    slug: 'burbank-ca',
    name: 'Burbank, CA',
    shortName: 'Burbank',
    county: 'Los Angeles County',
    description:
      'Professional pest control for Burbank’s residential neighborhoods and the media district’s commercial spaces.',
    image:
      'https://images.pexels.com/photos/15940461/pexels-photo-15940461.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Suburban street with homes in Burbank, California',
    neighborhoods: ['Rancho Equestrian area', 'Media District', 'Magnolia Park'],
    context:
      'Burbank’s older neighborhoods near the Rancho see steady rodent and spider activity, while the studio and office districts need dependable commercial pest coverage. Residential blocks with fruit trees and mature landscaping face recurring ant and wasp pressure.',
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug || servicePath(s.slug).slice(1) === slug);
}

export function getLocation(slug: string): Location | undefined {
  return LOCATIONS.find((l) => l.slug === slug || locationPath(l.slug).slice(1) === slug);
}

export function serviceLocationSlug(serviceSlug: string, locationSlug: string): string {
  if (locationSlug === MAIN_LOCATION_AREA_SLUG) return servicePath(serviceSlug);
  return `/${serviceSlug}-${MAIN_LOCATION_SLUG}-${locationSlug}`;
}

export const CALL_NOW = 'Call (323) 744-7566';
