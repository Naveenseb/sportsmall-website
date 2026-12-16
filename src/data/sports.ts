import catalogData from "./catalog.json";

export type ProductGroup = "equipment" | "footwear" | "apparel";

export interface SportFaq {
  question: string;
  answer: string;
}

export interface CatalogItem {
  brand: string;
  name: string;
  subCategory: string;
  variants: string[];
  skuCount: number;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export interface SubCategoryImageInfo {
  image: string;
  width: number;
  height: number;
}

export interface SportCatalog {
  totalModels: number;
  totalSkus: number;
  subCategories: string[];
  subCategoryImages?: Record<string, SubCategoryImageInfo>;
  brands: string[];
  items: CatalogItem[];
}

export interface SportCategory {
  number: string;
  slug: string;
  name: string;
  tagline: string;
  landingTagline?: string;
  groups: ProductGroup[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  featuredOnLandingRange?: boolean;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  highlights: string[];
  audienceNote: string;
  faqs: SportFaq[];
}

export const STORE_INFO = {
  name: "Sports Mall",
  legalName: "Sports Mall Kottayam",
  tagline: "For Good, For Future",
  status: "SPORTS MALL · KOTTAYAM",
  phoneDisplay: "+91 97780 12116",
  phoneE164: "+919778012116",
  phoneHref: "tel:+919778012116",
  whatsappNumber: "919778012116",
  whatsappUrl:
    "https://wa.me/919778012116?text=Hi%20Sports%20Mall%20Kottayam%2C%20I%20would%20like%20to%20enquire%20about%20sports%20gear.",
  email: "",
  instagramUrl: "https://www.instagram.com/sportsmall_ktm/",
  linkedinUrl: "https://www.linkedin.com/company/sports-mallktm/",
  youtubeUrl: "",
  facebookUrl: "https://www.facebook.com/profile.php?id=61597065669683",
  domain: "sportsmallktm.in",
  siteUrl: "https://sportsmallktm.in",
  addressLine1: "Lal Bahadur Shastri Rd",
  addressLine2: "Baker Hill",
  addressCity: "Kottayam, Keralam 686001",
  fullAddress: "Lal Bahadur Shastri Rd, Baker Hill, Kottayam, Keralam 686001",
  geo: {
    latitude: 9.5920896,
    longitude: 76.5253165,
  },
  mapsShareUrl: "https://share.google/TgLFAyaJHI45yNttz",
  mapsUrl:
    "https://www.google.com/maps/place/SPORTS+MALL/@9.5920896,76.5253165,17z/data=!3m1!4b1!4m6!3m5!1s0x3b062ba456d1c84b:0x1726fc7225a23145!8m2!3d9.5920896!4d76.5253165!16s%2Fg%2F11zyj7p6y_",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=9.5920896,76.5253165+(SPORTS+MALL,+Kottayam)&ll=9.5920896,76.5253165&z=17&output=embed",
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "21:00",
      label: "Mon–Sat: 9:00 AM – 9:00 PM",
    },
    {
      days: ["Sunday"],
      opens: "11:00",
      closes: "17:00",
      label: "Sun: 11:00 AM – 5:00 PM",
    },
  ],
} as const;

export function getSportWhatsAppUrl(sportName: string): string {
  const message = `Hi Sports Mall Kottayam, I would like to enquire about ${sportName} gear.`;
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppUrl(brand: string, modelName: string): string {
  const label = brand === "Store Selection" ? modelName : `${brand} ${modelName}`;
  const message = `Hi Sports Mall Kottayam, please share price & availability for ${label}.`;
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface SocialChannel {
  id: "instagram" | "linkedin" | "youtube" | "facebook";
  name: string;
  label: string;
  url: string;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  { id: "instagram", name: "Instagram", label: "Reels, new drops & store updates", url: STORE_INFO.instagramUrl },
  { id: "linkedin", name: "LinkedIn", label: "Institutional, school & club partnerships", url: STORE_INFO.linkedinUrl },
  { id: "youtube", name: "YouTube", label: "Gear walkthroughs & product guides", url: STORE_INFO.youtubeUrl },
  { id: "facebook", name: "Facebook", label: "Community news & store announcements", url: STORE_INFO.facebookUrl },
];

const typedCatalog = catalogData as Record<string, SportCatalog>;

export function getSportCatalog(slug: string): SportCatalog {
  return (
    typedCatalog[slug] ?? {
      totalModels: 0,
      totalSkus: 0,
      subCategories: [],
      brands: [],
      items: [],
    }
  );
}

export const SPORTS_CATEGORIES: SportCategory[] = [
  {
    number: "01",
    slug: "cricket",
    name: "Cricket",
    tagline: "Bats, protective gear, balls & cricket footwear.",
    landingTagline: "From the nets to match day.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/cricket-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    featuredOnLandingRange: true,
    seoTitle: "Cricket Bats, Gear & Footwear in Kottayam | Sports Mall",
    seoDescription:
      "Shop SG, BDM, Hundred, Nivia & Vixen cricket bats, helmets, pads, gloves, leather & tennis balls, and cricket shoes at Sports Mall, Baker Hill, Kottayam.",
    intro:
      "From SG and BDM English & Kashmir willow bats to helmets, gloves, leather and tennis balls, kit bags, and Hundred & Nivia cricket shoes—stocked for nets and tournaments in Kottayam.",
    highlights: [
      "SG, BDM, GLS & Vixen cricket bats, sets, and wooden knocking hammers",
      "SG, Campus & RSD batting gloves, wicketkeeping gloves, helmets, and pads",
      "BDM & SG leather balls plus Vicky, Sixit, Guru, Nivia & Cosco tennis balls",
      "Hundred Hyperturf & Pitch Force plus Nivia Bounce, Crick-500 & Yorker cricket shoes",
    ],
    audienceNote: "Built for school teams, club nets, coaching academies, and weekend players in Kottayam.",
    faqs: [
      {
        question: "Do you stock both leather-ball and tennis-ball cricket gear?",
        answer:
          "Yes. We stock SG and BDM willow bats and leather match balls alongside soft/hard scoop bats and Vicky, Sixit, Guru, and Nivia light/heavy tennis balls.",
      },
      {
        question: "Which cricket shoe brands are available?",
        answer:
          "We carry Hundred (Hyperturf, Pitch Force) and Nivia (Bounce, Crick-500 2.0, Yorker 2.0) cricket footwear in adult and kids sizes.",
      },
    ],
  },
  {
    number: "02",
    slug: "football",
    name: "Football",
    tagline: "Footballs, ground studs, turf shoes & keeper gear.",
    landingTagline: "For the love of the game.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/football-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    featuredOnLandingRange: true,
    seoTitle: "Footballs, Studs & Turf Shoes in Kottayam | Sports Mall",
    seoDescription:
      "Shop Nivia, Felo, Puks, Spika & Anza football studs, artificial turf shoes, match footballs, goalkeeper gloves and shin guards at Sports Mall Kottayam.",
    intro:
      "Clearly organized by surface and position: match footballs, molded ground studs, artificial-turf (TF) shoes for 5s/7s pitches, goalkeeper gloves, shin guards, and grip socks.",
    highlights: [
      "Football Studs (Ground): Felo Genesis/Focus/King, Puks Delta/HI-9/Bruyne, Spika, Anza & Nivia",
      "Turf Football Shoes (TF): Nivia Encounter 12, Ashtang 3.0, Safari 2.0, Aura & Carbonite 8.0",
      "Footballs: Nivia Dominator 3.0, Kross World, Trainer, Kaizen & Captain Premier",
      "Nivia goalkeeper gloves, shin guards, Anza grip socks & goal nets",
    ],
    audienceNote: "Organized separately for ground studs vs artificial turf shoes across Kottayam.",
    faqs: [
      {
        question: "How do I choose between Football Studs and Turf Shoes (TF)?",
        answer:
          "Choose Football Studs (Felo, Puks, Spika, Anza, Nivia Stud) for natural grass/mud grounds, and Turf Shoes (Nivia TF models) for 5s/7s artificial turf courts.",
      },
      {
        question: "Which boot sizes are stocked in Felo, Puks, Spika, and Anza?",
        answer:
          "We stock kids and junior sizes starting from Size 1–5 up to adult Sizes 6–10 across models. Tap WhatsApp on any boot model to confirm your exact size.",
      },
    ],
  },
  {
    number: "03",
    slug: "badminton",
    name: "Badminton",
    tagline: "Yonex, Li-Ning & Hundred racquets, shoes & strings.",
    landingTagline: "Find your next rally.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/badminton-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    featuredOnLandingRange: true,
    seoTitle: "Yonex, Li-Ning & Hundred Badminton Gear in Kottayam | Sports Mall",
    seoDescription:
      "Shop Yonex Astrox/Nanoflare, Li-Ning Halbertec/Axforce & Hundred badminton racquets, non-marking shoes, BG65/No.1 strings, shuttles & kit bags in Kottayam.",
    intro:
      "Our deepest racquet range: Yonex (Astrox, Nanoflare, Voltric, Arcsaber), Li-Ning (Halbertec, Axforce, Windstorm, G-Force), and Hundred racquets, paired with court shoes, strings, shuttles, and thermo bags.",
    highlights: [
      "Yonex Astrox Pro/Game/Play, Li-Ning Halbertec/Axforce & Hundred Powertek racquets",
      "Hundred (Bladelite II, Quantum Boom, Raze Pro) & Nivia non-marking court shoes",
      "Yonex Mavis shuttles, Li-Ning Bolt Neo/AN01 & BG65/BG66 Ultimax/No.1 Boost strings",
      "Yonex Sunr & Ace2 bags, Li-Ning thermal bags & Hundred Meridian 6-in-1 kit bags",
    ],
    audienceNote: "For indoor stadium regulars, coaching centres, and competitive players in Kottayam.",
    faqs: [
      {
        question: "Do you carry Yonex Pro and Game series frames alongside beginner racquets?",
        answer:
          "Yes. We stock Yonex Astrox Lite/Voltric Lite starter racquets through Play, Game, and Pro series frames including Astrox 99 Pro, 88D Pro, and Nanoflare 1000Z.",
      },
      {
        question: "Which badminton court shoe brands are in stock?",
        answer:
          "We stock Hundred court shoes (Bladelite II, Quantum Boom, Court Shield, Raze Pro, Court Star Pro) as well as Nivia and Graftex non-marking shoes.",
      },
    ],
  },
  {
    number: "04",
    slug: "tennis",
    name: "Tennis, Pickleball & Padel",
    tagline: "Tennis, pickleball paddles, balls & padel gear.",
    groups: ["equipment", "footwear"],
    image: "/images/tennis-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Tennis, Pickleball & Padel Gear in Kottayam | Sports Mall",
    seoDescription:
      "Shop Nivia Pickleball paddles & balls, Padel gear, Cosco All-Court tennis balls and tennis racquets at Sports Mall, Baker Hill, Kottayam.",
    intro:
      "Racquet court essentials covering tennis racquets, Cosco All-Court tennis balls, Nivia K-500/K-1200 Pickleball paddles, outdoor pickleball packs, and Nivia Padel Pro gear.",
    highlights: [
      "Nivia Pickleball K-500 & K-1200 paddles",
      "Nivia Pickleball 40 Pro Outdoor & Zpro ball packs",
      "Nivia Padel Pro gear (Sizes S & M)",
      "Cosco All-Court tennis balls & VXT-1050 full tennis racquet",
    ],
    audienceNote: "Suited for tennis clubs, emerging pickleball & padel courts, and recreational players.",
    faqs: [
      {
        question: "Do you stock Pickleball paddles and balls in Kottayam?",
        answer:
          "Yes. We carry Nivia K-500 and K-1200 Pickleball paddles along with 40 Pro Outdoor and Zpro pickleball packs.",
      },
      {
        question: "Are Padel and All-Court tennis balls available?",
        answer:
          "Yes, Nivia Padel Pro and Cosco All-Court balls are stocked in-store.",
      },
    ],
  },
  {
    number: "05",
    slug: "table-tennis",
    name: "Table Tennis",
    tagline: "GKI & Vixen paddles and 2-star/3-star match balls.",
    groups: ["equipment"],
    image: "/images/table-tennis-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "GKI & Vixen Table Tennis Bats & Balls in Kottayam | Sports Mall",
    seoDescription:
      "Buy GKI Kung Fu, Euro Fasto, Ace Shot bats and Vixen 2-star/3-star table tennis paddles & balls at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Fast-response GKI and Vixen table tennis bats paired with GKI and Vixen 3-star match balls for schools, clubs, hostels, and home tables across Kottayam.",
    highlights: [
      "GKI Kung Fu, Euro Fasto, Fasto, Hit Back & Ace Shot-520 TT bats",
      "Vixen 2-Star, 3-Star & Hobby Play table tennis bats",
      "GKI G-Star XX, Kungfu X & Superb XXX table tennis balls",
      "Vixen XXX Star Regular & Top TT balls",
    ],
    audienceNote: "Great for school sports rooms, hostel recreation halls, and club players.",
    faqs: [
      {
        question: "Which GKI table tennis bats do you carry?",
        answer:
          "We carry GKI Kung Fu, Euro Fasto, Fasto, Hit Back, and Ace Shot-520 models alongside Vixen 2-Star and 3-Star paddles.",
      },
      {
        question: "Are 3-star match balls available?",
        answer:
          "Yes — GKI Superb XXX and Vixen XXX Star Regular balls are stocked.",
      },
    ],
  },
  {
    number: "06",
    slug: "basketball",
    name: "Basketball",
    tagline: "Nivia & Cosco basketballs, shoes & court nets.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/basketball-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Basketballs & Basketball Shoes in Kottayam | Sports Mall",
    seoDescription:
      "Shop Nivia & Cosco Size 5/6/7 basketballs, Nivia Street Art, Combat 2.0, Skyrush & Starliner basketball shoes and nets at Sports Mall Kottayam.",
    intro:
      "Complete basketball lineup featuring Nivia and Cosco balls in Sizes 5, 6, and 7, high-traction Nivia adult & kids basketball shoes, and woven terylene hoop nets.",
    highlights: [
      "Nivia Top, Engraver, Pro Touch, Europa, Legacy & Home Play basketballs (No. 5, 6, 7)",
      "Cosco Super basketballs in Size 6 & Size 7",
      "Nivia Street Art, Combat 2.0, Skyrush, Starliner & kids Panther/Warrior shoes",
      "Nivia 50cm thick & thin woven terylene basketball nets",
    ],
    audienceNote: "Trusted by school and college basketball courts across Kottayam.",
    faqs: [
      {
        question: "Which basketball sizes and models are available?",
        answer:
          "We stock Sizes 5, 6, and 7 across Nivia (Top, Engraver, Pro Touch, Europa, Legacy) and Cosco Super basketballs.",
      },
      {
        question: "Do you carry kids and adult basketball shoes?",
        answer:
          "Yes — Nivia Street Art, Combat 2.0, Skyrush, and Starliner for adults, plus Warrior 2.0 and Panther 4.0 for kids.",
      },
    ],
  },
  {
    number: "07",
    slug: "volleyball",
    name: "Volleyball",
    tagline: "Nivia & Cosco volleyballs, nets & court shoes.",
    landingTagline: "Rise for the spike.",
    groups: ["equipment", "footwear"],
    image: "/images/volleyball-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    featuredOnLandingRange: true,
    seoTitle: "Volleyballs, Nets & Court Shoes in Kottayam | Sports Mall",
    seoDescription:
      "Find Nivia Spikesters, Kross World, G-2020 & Cosco Conquer/Super Volley balls, volleyball nets, antennas and Onyx court shoes at Sports Mall Kottayam.",
    intro:
      "Match and training volleyballs from Nivia and Cosco, tournament nets and 1.8m antennas, plus Nivia Onyx low-ankle volleyball shoes.",
    highlights: [
      "Nivia Spikesters, Kross World, Air Strike, Vayu, G-2020/G-2026 & Trainer volleyballs",
      "Cosco Conquer & Super Volley balls",
      "Nivia Volleyball Net & 1.8m Volleyball Antenna set",
      "Nivia Onyx Volleyball Shoe (Low Ankle Black/White)",
    ],
    audienceNote: "Designed for local clubs, panchayat grounds, and school volleyball teams.",
    faqs: [
      {
        question: "Do you carry pasted and molded volleyballs?",
        answer:
          "Yes — we carry pasted models (Nivia Spikesters, Air Strike, Vayu) and PU molded models (G-2020, G-2026).",
      },
      {
        question: "Are volleyball nets and antennas stocked?",
        answer:
          "Yes, Nivia volleyball nets and 1.8m antennas are available in-store.",
      },
    ],
  },
  {
    number: "08",
    slug: "hockey",
    name: "Hockey",
    tagline: "Alfa hockey sticks & Dita/Suprem turf balls.",
    groups: ["equipment"],
    image: "/images/hockey-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Alfa Hockey Sticks & Turf Balls in Kottayam | Sports Mall",
    seoDescription:
      "Shop Alfa Platino & Carbonex hockey sticks and Dita Dimple, Dita Smooth, Suprem Alfa & Vicky hockey balls at Sports Mall, Baker Hill, Kottayam.",
    intro:
      "Performance Alfa hockey sticks paired with smooth and dimpled turf hockey balls for school teams, academy drills, and match play.",
    highlights: [
      "Alfa Platino & Alfa Carbonex hockey sticks",
      "Dita Dimple & Dita Smooth match hockey balls",
      "Suprem Alfa hockey balls",
      "Vicky Hybrid Training hockey balls",
    ],
    audienceNote: "Supporting school hockey teams, college squads, and academy players.",
    faqs: [
      {
        question: "Which hockey stick models are in stock?",
        answer:
          "We carry Alfa Platino and Alfa Carbonex hockey sticks. Message us on WhatsApp to confirm stick weight and bow details.",
      },
      {
        question: "Do you stock dimpled astro-turf hockey balls?",
        answer:
          "Yes — Dita Dimple, Dita Smooth, Suprem Alfa, and Vicky Hybrid training balls are stocked.",
      },
    ],
  },
  {
    number: "09",
    slug: "running-athletics",
    name: "Running & Athletics",
    tagline: "Track spikes, throws, hurdles, cones & agility.",
    groups: ["footwear", "equipment"],
    image: "/images/running-athletics-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Track Spikes, Throws & Athletics Gear in Kottayam | Sports Mall",
    seoDescription:
      "Shop Nivia Zion-1, Spirit 2.0 & Stride 3.0 running spikes, Nelco hammers, Cougar discus, relay batons, speed hurdles & cones at Sports Mall Kottayam.",
    intro:
      "Complete track, field, and agility equipment: Nivia running spikes and replacement spike pins, Nelco & Hindu throws, relay batons, hurdles, ladders, and cones for school meets and conditioning.",
    highlights: [
      "Nivia Zion-1, Spirit 2.0 & Stride 3.0 running spikes + replacement spike pins & keys",
      "Nelco hammer throws, Cougar & Hindu steel discus (1kg, 1.5kg, 1.75kg)",
      "Cougar & Hytex plastic relay batons",
      "Nivia speed hurdles (6\", 9\", 12\"), agility sticks, ladders, passing arcs & cones",
    ],
    audienceNote: "Built for morning runners, athletics coaches, and school/college meets.",
    faqs: [
      {
        question: "Do you stock track spikes and spare spike pins for school meets?",
        answer:
          "Yes. We stock Nivia Zion-1, Spirit 2.0, and Stride 3.0 running spikes plus 14-piece replacement spike packs and spike keys.",
      },
      {
        question: "Can schools order discus, relay batons, hurdles, and cones together?",
        answer:
          "Yes — message +91 97780 12116 on WhatsApp with your school sports meet or coaching list for quick availability and bulk pricing.",
      },
    ],
  },
  {
    number: "10",
    slug: "fitness-gym",
    name: "Fitness & Gym",
    tagline: "Mats, dumbbells, bands, rollers & jump ropes.",
    groups: ["equipment"],
    image: "/images/fitness-gym-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Yoga Mats, Dumbbells & Home Gym Gear in Kottayam | Sports Mall",
    seoDescription:
      "Shop Nivia Spark yoga mats (4–10mm), dumbbells, medicine balls, resistance bands, Airavat/Monzo foam rollers & jump ropes at Sports Mall Kottayam.",
    intro:
      "Everything for home workouts and strength conditioning: Nivia Spark yoga mats (4mm to 10mm), dumbbell sets (1–5kg), medicine balls, anti-burst gym balls, resistance bands, foam rollers, and jump ropes.",
    highlights: [
      "Nivia Spark Yoga Mats in 4mm, 6mm, 8mm & 10mm across 5 colors",
      "Nivia Dumbbell Sets (1kg–5kg) & Pro Medicine Balls (1kg–5kg)",
      "Nivia & VectorX stretch/loop bands, Vixen/Sai power grips & push-up bars",
      "Airavat & Monzo foam rollers, Nivia anti-burst gym balls (65–95cm) & speed ropes",
    ],
    audienceNote: "For home workouts, yoga practitioners, strength athletes, and fitness studios.",
    faqs: [
      {
        question: "What thicknesses are available in Nivia Spark Yoga Mats?",
        answer:
          "We carry Nivia Spark Yoga Mats in 4mm, 6mm, 8mm, and 10mm thicknesses across Bottle Green, Navy Blue, Olive Green, Teal Blue, and Wine.",
      },
      {
        question: "Which dumbbell and medicine ball weights are in stock?",
        answer:
          "Nivia Dumbbell Sets and Pro Medicine Balls are stocked from 1kg through 5kg.",
      },
    ],
  },
  {
    number: "11",
    slug: "swimming",
    name: "Swimming",
    tagline: "Goggles, silicone caps, swimwear & kickboards.",
    groups: ["equipment", "apparel"],
    image: "/images/swimming-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Swimming Goggles, Caps & Swimwear in Kottayam | Sports Mall",
    seoDescription:
      "Buy Nivia swimming goggles, silicone caps, kickboards, pullbuoys & VectorX/Captain swimwear at Sports Mall, Baker Hill, Kottayam.",
    intro:
      "Pool-ready gear for kids and adult lap swimmers: 15+ Nivia goggle styles (clear & mirror), silicone caps, ear plugs/nose clips, VectorX & Captain swimsuits, plus kickboards and pullbuoys.",
    highlights: [
      "Nivia Viper, Unicore, Eliminator, Visor, Pro Mask & Kids swimming goggles + Pro Dive set",
      "Nivia Pro & Classic adult silicone caps + earplugs & nose clips (VectorX, Nivia, Konex)",
      "VectorX Zagger / Splasher & Captain swimming costumes",
      "Nivia Kickboards, Speedboards, Pullbuoys & Eazy Floats",
    ],
    audienceNote: "Great for learn-to-swim batches, school pools, and lap swimmers.",
    faqs: [
      {
        question: "Do you stock kids’ swimming goggles, floats, and swimwear?",
        answer:
          "Yes. We stock Nivia Kiddies Jr., Splash Jr., Scool Jr., Unimask Jr. goggles, Eazy Floats, kickboards, and VectorX Splasher costumes.",
      },
      {
        question: "Are mirrored and prescription-style clear goggles available?",
        answer:
          "We stock both clear (Viper 2.0, Visor, Sportz) and mirror-tinted (Viper 2.0-M, Unicore 2.0-M) swimming goggles.",
      },
    ],
  },
  {
    number: "12",
    slug: "skating",
    name: "Skating & Skateboards",
    tagline: "Inline skates, roller skates, skateboards & helmets.",
    groups: ["equipment", "footwear"],
    image: "/images/skating-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Inline Skates, Roller Skates & Skateboards in Kottayam | Sports Mall",
    seoDescription:
      "Shop Kamachi, Konex, Jonex, KBF & Nivia inline skates, shoe skates, skateboards, kick scooters, 4-in-1 skating kits & helmets at Sports Mall Kottayam.",
    intro:
      "Complete skating lineup for beginners to speed skaters: inline skates, quad/shoe skates, 4-in-1 skating kits, skateboards, kick scooters, helmets, and knee pads.",
    highlights: [
      "Kamachi (K800, K906, K-700), Konex (CLS-990/991/992/1014–1016), Jonex & Nivia skates",
      "Kamachi PE-11/PE-33/PE-66/PE-77 & KBF 4-in-1 skating combo kits",
      "Nivia, Jonex, Kamachi & VectorX skateboards + Konex kick scooters",
      "Kamachi, Laser, KBF & Nivia Protex skating helmets + Chinar padded kneecaps",
    ],
    audienceNote: "Popular for kids’ skating academies, beginner rollers, and street riders.",
    faqs: [
      {
        question: "Do you have complete 4-in-1 skating kits with helmets and pads?",
        answer:
          "Yes — Kamachi and KBF 4-in-1 kits (covering XS through L sizes) plus standalone helmets and Chinar padded kneecaps are in stock.",
      },
      {
        question: "Are both inline skates and 4-wheel roller/shoe skates available?",
        answer:
          "Yes. We carry inline skates (Kamachi, Konex, Nivia) as well as beginner roller skates and adjustable shoe skates.",
      },
    ],
  },
  {
    number: "13",
    slug: "martial-arts-boxing",
    name: "Martial Arts & Boxing",
    tagline: "USI & RXN gloves, hand wraps, mouthguards & kits.",
    groups: ["equipment", "apparel"],
    image: "/images/martial-arts-boxing-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Boxing Gloves, Wraps & Mouthguards in Kottayam | Sports Mall",
    seoDescription:
      "Shop USI, RXN & Lite Contest boxing & punching gloves, Captain/RXN hand wraps, mouthguards and USI boxing dress at Sports Mall Kottayam.",
    intro:
      "Combat training essentials from USI, RXN, Captain, SSS, and Lite Contest: boxing & bag-punching gloves, 4.5m/5m hand wraps, gel & single mouthguards, and USI boxing uniforms.",
    highlights: [
      "RXN BG-7, Lite Contest 12oz boxing gloves & USI Bounce/Bouncer punching gloves",
      "Captain 4.5m & RXN 5m cotton boxing hand wraps + boxing tapes",
      "USI & SSS gel, neon insta & classic mouthguards (Junior & Senior)",
      "USI Boxing Dress (Sizes 32–40)",
    ],
    audienceNote: "Ideal for boxing gyms, fitness kickboxing, and school/college combat sports.",
    faqs: [
      {
        question: "Do you carry both junior and senior mouthguards and wraps?",
        answer:
          "Yes — USI and SSS mouthguards are stocked in Junior and Senior sizes along with Captain 4.5m and RXN 5m wraps.",
      },
      {
        question: "Which boxing gloves are available for bag work vs sparring?",
        answer:
          "We carry USI Bounce/Bouncer punching gloves for bag/pad work plus RXN BG-7 and Lite Contest 12oz boxing gloves.",
      },
    ],
  },
  {
    number: "14",
    slug: "indoor-games",
    name: "Indoor Games",
    tagline: "Carrom boards, chess sets, magnetic darts & ludo.",
    groups: ["equipment"],
    image: "/images/indoor-games-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Carrom Boards, Chess Sets & Indoor Games in Kottayam | Sports Mall",
    seoDescription:
      "Shop Mallet & Blackcat carrom boards, Asmi/Vixen strikers, Vixen chess sets, magnetic dartboards, snooker & ludo at Sports Mall Kottayam.",
    intro:
      "Over 50 indoor and tabletop games: carrom boards, stands, coins, strikers & boric powder, tournament & magnetic chess sets, magnetic dartboards, baby snooker, dominoes, and ludo.",
    highlights: [
      "Mallet & Blackcat carrom boards, SEI/10-Star stands, Asmi/Vixen strikers & SSS/Disco powder",
      "Vixen VX-100/VX-300, Chanakya, King & magnetic/challenger chess sets",
      "Magnetic dartboards in medium, large, blister & pin styles",
      "Baby Snooker, Ratnas Dominoes, Housie, Crossword & Snake & Ladder/Ludo sets",
    ],
    audienceNote: "Popular for homes, schools, clubs, and hostel recreation lounges.",
    faqs: [
      {
        question: "Do you sell carrom strikers, coins, powder, and stands separately?",
        answer:
          "Yes — Asmi, Dizitel, and Vixen strikers, wooden/club coins, Disco & SSS powder, and SEI carrom stands are all sold individually.",
      },
      {
        question: "Are magnetic travel chess and ludo boards available?",
        answer:
          "Yes, we carry magnetic chess sets as well as magnetic travelling Snake & Ladder/Ludo boards.",
      },
    ],
  },
  {
    number: "15",
    slug: "team-sports",
    name: "Handball, Netball & Rugby",
    tagline: "Nivia handballs & netballs plus Sui rugby ball.",
    groups: ["equipment"],
    image: "/images/team-sports-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Handballs, Netballs & Rugby Balls in Kottayam | Sports Mall",
    seoDescription:
      "Buy Nivia Trainer, Synthetic & Ultima handballs (Men/Women/Sub-Jr), Nivia netballs and Sui Legend rugby ball at Sports Mall Kottayam.",
    intro:
      "Dedicated court and field balls for colleges, schools, and clubs: Nivia Men, Women, and Sub-Junior handballs, Nivia Synthetic Netballs, and Sui Legend Rugby Ball.",
    highlights: [
      "Nivia Ultima, Trainer & Synthetic Handballs (Men, Women & Sub-Junior)",
      "Nivia Synthetic Netballs (Blue & Floro Pink)",
      "Sui Legend Rugby Ball",
    ],
    audienceNote: "Stocked for school/college physical education departments and club tournaments.",
    faqs: [
      {
        question: "Do you carry handballs in Men’s, Women’s, and Sub-Junior sizes?",
        answer:
          "Yes — Nivia Trainer, Synthetic, and Ultima handballs are available across Men’s, Women’s, and Sub-Junior sizes.",
      },
      {
        question: "Can PE departments order netballs and rugby balls in bulk?",
        answer:
          "Yes, call or WhatsApp +91 97780 12116 for institutional orders.",
      },
    ],
  },
  {
    number: "16",
    slug: "coaching-referee",
    name: "Coaching & Referee Gear",
    tagline: "Fox 40 & Acme whistles, stopwatches, flags & cards.",
    groups: ["equipment"],
    image: "/images/coaching-referee-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Fox 40 Whistles, Stopwatches & Referee Gear in Kottayam | Sports Mall",
    seoDescription:
      "Shop Fox 40 Micro, Acme Tornado & Dolfin whistles, Nivia JS-307 digital stopwatches, referee flags, cards & frisbees at Sports Mall Kottayam.",
    intro:
      "Match-official and coaching essentials trusted by Kottayam referees and PE teachers: Fox 40, Acme, and Dolfin Molten whistles, Nivia digital stopwatches, referee flags, cards, and frisbees.",
    highlights: [
      "Fox 40 Micro & Imported Mix, Acme Tornado & Dolfin Molten whistles",
      "Nivia JS-307 Digital Stopwatch",
      "Nivia Referee Cards, Referee Flags & Ball Inflator Needles",
      "Nivia Large & Small Frisbees",
    ],
    audienceNote: "Essential kit for match referees, PE coaches, and tournament organizers.",
    faqs: [
      {
        question: "Do you stock original Fox 40 and Acme Tornado pealess whistles?",
        answer:
          "Yes — Fox 40 Micro, Fox 40 Imported Mix, Acme Tornado, and Dolfin Molten whistles are all in stock.",
      },
      {
        question: "Are referee cards, flags, and digital stopwatches available?",
        answer:
          "Yes, Nivia JS-307 digital stopwatches, referee flags, and card sets are kept ready in-store.",
      },
    ],
  },
  {
    number: "17",
    slug: "sportswear-accessories",
    name: "Sportswear & Accessories",
    tagline: "Compression wear, shorts, socks, bags, bottles & supports.",
    groups: ["apparel", "equipment"],
    image: "/images/sportswear-accessories-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Compression Wear, Shorts, Socks & Bags in Kottayam | Sports Mall",
    seoDescription:
      "Shop Captain compression wear, Spoton & Captain shorts, Nivia/Li-Ning/Captain socks, duffel bags, sippers & knee/ankle supports at Sports Mall Kottayam.",
    intro:
      "Full athletic apparel, recovery supports, and everyday carry: Captain compression wear & shorts, Spoton shorts, Nivia/Li-Ning/Captain socks, duffel & trekking bags, shakers, microfiber towels, and joint supports.",
    highlights: [
      "Captain Compression tees, tights, 3/4ths, shorts, UV arm sleeves, bibs & Airoswift/Metro shorts",
      "Spoton Shorts (S–XXL) plus Nivia, Li-Ning & Captain crew, ankle & bamboo no-skid socks",
      "Captain duffel/trekking bags, Li-Ning backpacks, Camo round bags, 750ml bottles & shakers",
      "Captain 3D knee supports, Pro-09 pairs, elbow & ankle caps + microfiber towels",
    ],
    audienceNote: "Built for everyday training, travel teams, and active lifestyles in Kottayam.",
    faqs: [
      {
        question: "What compression wear and shorts sizes are stocked?",
        answer:
          "Captain compression wear and Spoton/Captain outer shorts are available across standard S to XXL sizes. Tap WhatsApp to check exact fit availability.",
      },
      {
        question: "Do you stock knee, elbow, and ankle supports?",
        answer:
          "Yes — Captain 3D Knee Supporters, Pro-09 Knee Supports, Wonder Kneecaps, Elbow Comfort, and Ankle Caps are in stock.",
      },
    ],
  },
  {
    number: "18",
    slug: "cycling",
    name: "Cycling",
    tagline: "Cycle pumps & riding accessories.",
    groups: ["equipment"],
    image: "/images/cycling-equipment.webp",
    imageWidth: 1152,
    imageHeight: 864,
    seoTitle: "Cycling Pumps & Riding Accessories in Kottayam | Sports Mall",
    seoDescription:
      "Shop Vixen Go Air cycle pumps and hydration bottles/riding accessories at Sports Mall, Baker Hill, Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Keep your tires inflated and stay hydrated on Kottayam’s morning rides with Vixen Go Air cycle pumps alongside sports bottles, microfiber towels, and UV arm sleeves.",
    highlights: [
      "Vixen Go Air portable cycle pumps",
      "Sports hydration bottles & sippers (Nivia & Captain)",
      "Captain UV Pro arm sleeves for sun protection on rides",
      "Compact backpacks (10Ltr) & microfiber towels",
    ],
    audienceNote: "Useful essentials for daily commuters and weekend riders in Kottayam.",
    faqs: [
      {
        question: "Do you carry portable cycle pumps and riding bottles?",
        answer:
          "Yes — Vixen Go Air cycle pumps and Nivia/Captain hydration bottles are stocked in-store.",
      },
      {
        question: "Can I check upcoming cycling helmets or accessories via WhatsApp?",
        answer:
          "Yes, message +91 97780 12116 on WhatsApp and our team can confirm current cycling accessories and special requests.",
      },
    ],
  },
];
