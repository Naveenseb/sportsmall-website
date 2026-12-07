export type ProductGroup = "equipment" | "footwear" | "apparel";

export interface SportCategory {
  number: string;
  slug: string;
  name: string;
  tagline: string;
  landingTagline?: string;
  groups: ProductGroup[];
  image?: string;
  featuredOnProducts?: boolean;
  featuredOnLandingRange?: boolean;
}

export const STORE_INFO = {
  name: "Sports Mall",
  tagline: "For Good, For Future",
  status: "OPENING SOON IN KOTTAYAM",
  phoneDisplay: "+91 97780 12116",
  phoneHref: "tel:+919778012116",
  domain: "sportsmallktm.in",
  addressLine1: "13/1399A, Thachethu Building",
  addressLine2: "Near Kottayam Public Library",
  addressCity: "Kottayam, Kerala 686001",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=13%2F1399A+Thachethu+Building+Near+Kottayam+Public+Library+Kottayam+Kerala+686001",
} as const;

export const SPORTS_CATEGORIES: SportCategory[] = [
  {
    number: "01",
    slug: "cricket",
    name: "Cricket",
    tagline: "From the first net session to match day.",
    landingTagline: "From the nets to match day.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/cricket-gear.jpg",
    featuredOnProducts: true,
    featuredOnLandingRange: true,
  },
  {
    number: "02",
    slug: "football",
    name: "Football",
    tagline: "Gear for your game.",
    landingTagline: "For the love of the game.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/football-gear.jpg",
    featuredOnProducts: true,
    featuredOnLandingRange: true,
  },
  {
    number: "03",
    slug: "badminton",
    name: "Badminton",
    tagline: "Explore our badminton range.",
    landingTagline: "Find your next rally.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/badminton-gear.jpg",
    featuredOnProducts: true,
    featuredOnLandingRange: true,
  },
  {
    number: "04",
    slug: "tennis",
    name: "Tennis",
    tagline: "Rackets, tennis balls and court essentials.",
    groups: ["equipment", "footwear"],
  },
  {
    number: "05",
    slug: "table-tennis",
    name: "Table Tennis",
    tagline: "Paddles, match balls, nets and indoor gear.",
    groups: ["equipment"],
  },
  {
    number: "06",
    slug: "basketball",
    name: "Basketball",
    tagline: "Own your court.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/basketball-card.jpg",
  },
  {
    number: "07",
    slug: "volleyball",
    name: "Volleyball",
    tagline: "Match volleyballs, nets and protective pads.",
    groups: ["equipment"],
  },
  {
    number: "08",
    slug: "hockey",
    name: "Hockey",
    tagline: "Composite sticks, turf balls and shin protection.",
    groups: ["equipment", "footwear"],
  },
  {
    number: "09",
    slug: "running-athletics",
    name: "Running & Athletics",
    tagline: "Explore footwear and athletics gear.",
    landingTagline: "For every pace and distance.",
    groups: ["footwear", "apparel", "equipment"],
    image: "/images/running-card.jpg",
    featuredOnProducts: true,
    featuredOnLandingRange: true,
  },
  {
    number: "10",
    slug: "fitness-gym",
    name: "Fitness & Gym",
    tagline: "For your next training session.",
    groups: ["equipment", "apparel", "footwear"],
    image: "/images/fitness-gym.jpg",
    featuredOnProducts: true,
  },
  {
    number: "11",
    slug: "swimming",
    name: "Swimming",
    tagline: "Goggles, caps, swimwear and pool training aids.",
    groups: ["equipment", "apparel"],
  },
  {
    number: "12",
    slug: "cycling",
    name: "Cycling",
    tagline: "Helmets, gloves, hydration and riding gear.",
    groups: ["equipment", "apparel"],
  },
  {
    number: "13",
    slug: "martial-arts-boxing",
    name: "Martial Arts & Boxing",
    tagline: "Boxing gloves, wraps, pads and combat gear.",
    groups: ["equipment", "apparel"],
  },
  {
    number: "14",
    slug: "indoor-games",
    name: "Indoor Games",
    tagline: "Chess, carrom, dartboards and recreational kits.",
    groups: ["equipment"],
  },
  {
    number: "15",
    slug: "sportswear-accessories",
    name: "Sportswear & Accessories",
    tagline: "Apparel and accessories for every game.",
    groups: ["apparel", "footwear"],
    image: "/images/sportswear-tee.jpg",
    featuredOnProducts: true,
  },
];
