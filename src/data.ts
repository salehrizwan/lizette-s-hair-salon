import { Service, Stylist, Review } from './types';

// Let's reference the exact generated image assets
export const IMAGES = {
  hero: '/src/assets/images/hero_salon_interior_1783143111289.jpg',
  womenStyling: '/src/assets/images/women_styling_1783143129531.jpg',
  menGrooming: '/src/assets/images/men_grooming_1783143146434.jpg',
  hairColoring: '/src/assets/images/hair_coloring_1783143164087.jpg',
  kidsHaircut: '/src/assets/images/kids_haircut_1783143191896.jpg',
  hairTreatment: '/src/assets/images/hair_treatment_1783143210275.jpg'
};

export const SERVICES: Service[] = [
  {
    id: 'women-cut',
    name: "Women's Haircut & Blowout",
    category: 'haircuts',
    price: '$45.00+',
    duration: '45 mins',
    description: 'Precision haircut customized to your face shape and hair texture, complete with a professional shampoo, scalp massage, and blowout styling.',
    image: IMAGES.womenStyling
  },
  {
    id: 'men-cut',
    name: "Men's Classic & Fade Haircuts",
    category: 'haircuts',
    price: '$25.00+',
    duration: '30 mins',
    description: 'Sharp, tailored men’s haircut including classic fades, taper cuts, or modern styles, finished with hot towel service and premium styling product.',
    image: IMAGES.menGrooming
  },
  {
    id: 'kids-cut',
    name: "Kids Haircut (Under 12)",
    category: 'haircuts',
    price: '$18.00+',
    duration: '25 mins',
    description: 'A fun, patient, and friendly haircut experience for your little ones to keep them looking sharp and feeling comfortable.',
    image: IMAGES.kidsHaircut
  },
  {
    id: 'hair-color',
    name: "Premium Balayage & Highlights",
    category: 'coloring',
    price: '$120.00+',
    duration: '150 mins',
    description: 'Custom coloring artistry including gorgeous hand-painted Balayage, full highlights, or soft lowlights to give your hair dimension and glow.',
    image: IMAGES.hairColoring
  },
  {
    id: 'single-process-color',
    name: "Single Process All-Over Color",
    category: 'coloring',
    price: '$75.00+',
    duration: '90 mins',
    description: 'Full root retouch or rich all-over permanent color using high-quality, conditioning formulas that maximize shine and color longevity.',
    image: IMAGES.hairColoring
  },
  {
    id: 'blowout-styling',
    name: "Signature Blowout & Style",
    category: 'styling',
    price: '$35.00+',
    duration: '40 mins',
    description: 'Professional shampoo and condition followed by a masterfully sculpted blowout. Choose from sleek & straight, voluminous body, or bouncy curls.',
    image: IMAGES.womenStyling
  },
  {
    id: 'updo-styling',
    name: "Special Event Updo / Styling",
    category: 'styling',
    price: '$65.00+',
    duration: '60 mins',
    description: 'Elegant updos, half-ups, braids, or glamorous waves tailored for weddings, proms, and special celebrations.',
    image: IMAGES.womenStyling
  },
  {
    id: 'keratin-treatment',
    name: "Luxury Keratin Smoother",
    category: 'treatments',
    price: '$150.00+',
    duration: '120 mins',
    description: 'Advanced smoothing treatment that infuses natural keratin deep into the hair cuticle, eliminating frizz and cutting styling time in half.',
    image: IMAGES.hairTreatment
  },
  {
    id: 'scalp-therapy',
    name: "Deep Hydration & Scalp Therapy",
    category: 'treatments',
    price: '$45.00+',
    duration: '45 mins',
    description: 'Nourishing botanical hair mask paired with therapeutic steam mist, focusing on root rejuvenation, dry ends, and stress-melting head massage.',
    image: IMAGES.hairTreatment
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: 'lizette',
    name: "Lizette Ramirez",
    role: "Owner & Lead Hair Master",
    specialties: ["Balayage Artistry", "Precision Cuts", "Color Transformations"],
    rating: 4.9,
    image: IMAGES.womenStyling,
    bio: "With over 12 years of styling experience in Texas, Lizette founded the salon with a vision of premium but accessible beauty. She specializes in hand-painted balayage and detailed texturized hair design."
  },
  {
    id: 'rossie',
    name: "Rossie Hernandez",
    role: "Senior Stylist & Grooming Expert",
    specialties: ["Sharp Men Fades", "Signature Blowouts", "Kids Friendly Styling"],
    rating: 4.7,
    image: IMAGES.menGrooming,
    bio: "Rossie is celebrated for her exceptional detail and precision, particularly in sharp low fades and vibrant, high-energy kids styles. She takes time to ensure every detail of her customer’s vision is realized."
  },
  {
    id: 'sofia',
    name: "Sofia Alvarez",
    role: "Color Specialist",
    specialties: ["Vibrant Vivids", "Keratin Treatments", "Deep Conditioning"],
    rating: 4.8,
    image: IMAGES.hairColoring,
    bio: "Sofia is our resident alchemist when it comes to vivid colors and complex highlights. She is passionate about hair health and excels at luxurious scalp and restorative hair treatments."
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: "Raul Reyes",
    rating: 5,
    comment: "First time I cut my hair in 10 months. As soon as I walk in no waiting on a Thursday (late afternoon) the owner was really polite and kind. Excellent service!!!! Great reviews, plenty of 5 stars.",
    relativeTime: "5 years ago",
    source: "Google"
  },
  {
    id: 'rev-2',
    author: "Negriis Ramirez",
    rating: 4,
    comment: "The haircut was done quickly and with amazing attention to detail. My son got a clean low fade and we love how professional the styling was. Definitely returning!",
    relativeTime: "a year ago",
    source: "Google"
  },
  {
    id: 'rev-3',
    author: "Haltom Local Guide",
    rating: 5,
    comment: "Excellent service! Visited Lizette's Hair Salon after trying a few places in Haltom City, and I am highly impressed. Friendly staff, great environment, very affordable prices.",
    relativeTime: "8 months ago",
    source: "Google"
  },
  {
    id: 'rev-4',
    author: "Teach Now",
    rating: 4,
    comment: "Highly professional styling and friendly environment. They put extreme care and focus into styling. The results look incredible and last long!",
    relativeTime: "2 years ago",
    source: "Google"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Stylists",
    description: "Our artists bring years of industry expertise, keeping up with the latest styles and techniques to give you a flawless look."
  },
  {
    title: "Friendly Environment",
    description: "Step into a cozy, positive space where everyone feels welcome, pampered, and completely at home."
  },
  {
    title: "Affordable Prices",
    description: "We offer top-tier, luxury beauty results without the premium designer price tag, giving you unmatched value."
  },
  {
    title: "Quality Products",
    description: "We exclusively use healthy, conditioning, professional-grade hair products to protect and nourish your hair."
  },
  {
    title: "Excellent Customer Service",
    description: "From a warm initial greeting to specialized styling adjustments, your satisfaction is our highest priority."
  }
];

export const GALLERY_ITEMS = [
  { id: 'gal-1', url: IMAGES.hero, title: "Our Modern Salon Space", category: "salon" },
  { id: 'gal-2', url: IMAGES.womenStyling, title: "Blonde Balayage & Blowout", category: "women" },
  { id: 'gal-3', url: IMAGES.menGrooming, title: "Sharp Modern Men's Fade", category: "men" },
  { id: 'gal-4', url: IMAGES.hairColoring, title: "Precision Foil Coloring", category: "coloring" },
  { id: 'gal-5', url: IMAGES.kidsHaircut, title: "Kids Professional Styling", category: "kids" },
  { id: 'gal-6', url: IMAGES.hairTreatment, title: "Scalp Hydration & Steam Therapy", category: "treatments" },
];
