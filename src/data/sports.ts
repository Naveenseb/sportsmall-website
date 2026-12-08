export type ProductGroup = "equipment" | "footwear" | "apparel";

export interface SportFaq {
  question: string;
  answer: string;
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
  instagramUrl: "",
  facebookUrl: "",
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

export const SPORTS_CATEGORIES: SportCategory[] = [
  {
    number: "01",
    slug: "cricket",
    name: "Cricket",
    tagline: "From the first net session to match day.",
    landingTagline: "From the nets to match day.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/cricket-gear.webp",
    imageWidth: 672,
    imageHeight: 594,
    featuredOnLandingRange: true,
    seoTitle: "Cricket Gear, Bats & Kits in Kottayam | Sports Mall",
    seoDescription:
      "Shop cricket bats, balls, pads, gloves, helmets and spikes at Sports Mall on Lal Bahadur Shastri Rd, Baker Hill, Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "From junior plastic and Kashmir willow starter bats to match-ready English willow blades, protective gear, and turf spikes, our cricket section equips net sessions and weekend tournaments across Kottayam.",
    highlights: [
      "English willow & Kashmir willow cricket bats across junior and senior sizes",
      "Leather match balls, practice balls, and tennis cricket balls",
      "Batting pads, wicketkeeping gloves, helmets, and abdominal/thigh guards",
      "Kit bags, cricket spikes, grips, and team match whites",
    ],
    audienceNote: "Built for school teams, club nets, coaching academies, and weekend players in Kottayam.",
    faqs: [
      {
        question: "Do you carry junior cricket bat sizes and starter kits in Kottayam?",
        answer:
          "Yes. We stock junior sizes (Size 3 through Harrow) as well as full-size SH bats, along with complete starter protective kits for academy players.",
      },
      {
        question: "Can schools or clubs place bulk cricket kit orders?",
        answer:
          "Yes. Call or WhatsApp +91 97780 12116 with your team list and sizing needs for school, college, and club cricket orders.",
      },
    ],
  },
  {
    number: "02",
    slug: "football",
    name: "Football",
    tagline: "Gear for your game.",
    landingTagline: "For the love of the game.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/football-gear.webp",
    imageWidth: 672,
    imageHeight: 594,
    featuredOnLandingRange: true,
    seoTitle: "Football Boots, Balls & Kits in Kottayam | Sports Mall",
    seoDescription:
      "Find football boots, turf studs, match balls, shin guards and goalkeeper gloves at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Built for Kottayam’s turf courts and full-size grounds. Whether you need firm-ground studs, artificial-turf trainers, hand-stitched match balls, or goalkeeper gear, our football section covers every position.",
    highlights: [
      "Firm-ground studs, artificial turf (TF) boots, and indoor futsal shoes",
      "Size 3, Size 4, and Size 5 training and match footballs",
      "Goalkeeper gloves, shin guards, ankle sleeves, and training cones",
      "Jerseys, shorts, football socks, and team training bibs",
    ],
    audienceNote: "Ideal for 5s/7s turf players, school football squads, and club academies.",
    faqs: [
      {
        question: "Do you have football boots suited for artificial turf grounds?",
        answer:
          "Yes. We stock both artificial-turf (TF/AG) rubber-stud boots for 5s/7s turf pitches and firm-ground (FG) cleats for grass fields.",
      },
      {
        question: "Can I check boot sizes before visiting the store?",
        answer:
          "Yes — message us on WhatsApp or call +91 97780 12116 with your UK/EU boot size and preferred surface, and our team will confirm stock.",
      },
    ],
  },
  {
    number: "03",
    slug: "badminton",
    name: "Badminton",
    tagline: "Explore our badminton range.",
    landingTagline: "Find your next rally.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/badminton-gear.webp",
    imageWidth: 672,
    imageHeight: 594,
    featuredOnLandingRange: true,
    seoTitle: "Badminton Rackets, Shuttles & Shoes in Kottayam | Sports Mall",
    seoDescription:
      "Shop badminton rackets, feather & nylon shuttles, non-marking court shoes, grips and kit bags at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "From lightweight graphite rackets for quick net play to non-marking indoor court shoes and durable shuttle tubes, our badminton range supports casual evening rallies and competitive club training.",
    highlights: [
      "Graphite and aluminium badminton rackets for beginners, intermediates, and club players",
      "Feather and nylon shuttlecock tubes in multiple speed grades",
      "Non-marking indoor court shoes built for lateral grip",
      "Overgrips, replacement strings, wristbands, and thermo kit bags",
    ],
    audienceNote: "For indoor stadium regulars, coaching centres, and home court players in Kottayam.",
    faqs: [
      {
        question: "Do you stock non-marking badminton shoes for indoor wooden and synthetic courts?",
        answer:
          "Yes. Our footwear range includes non-marking gum-rubber court shoes designed specifically for indoor badminton courts.",
      },
      {
        question: "How can I enquire about racket models and shuttle brands?",
        answer:
          "Reach us on WhatsApp or call +91 97780 12116 and tell us your playing level or preferred weight/balance.",
      },
    ],
  },
  {
    number: "04",
    slug: "tennis",
    name: "Tennis",
    tagline: "Rackets, tennis balls and court essentials.",
    groups: ["equipment", "footwear"],
    image: "/images/tennis-gear.svg",
    imageWidth: 800,
    imageHeight: 720,
    seoTitle: "Tennis Rackets, Balls & Court Gear in Kottayam | Sports Mall",
    seoDescription:
      "Explore tennis rackets, pressurized tennis balls, grips and court footwear at Sports Mall on Lal Bahadur Shastri Rd, Baker Hill, Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Equip your baseline and net game with balanced tennis rackets, pressurized match balls, vibration dampeners, and supportive hard-court footwear for players of every age.",
    highlights: [
      "Junior and adult tennis rackets across starter and intermediate frame weights",
      "Pressurized match tennis balls and multi-ball practice packs",
      "Overgrips, dampeners, sweatbands, and tennis backpacks",
      "Durable hard-court and all-court tennis shoes",
    ],
    audienceNote: "Suited for club tennis members, junior coaching batches, and recreational players.",
    faqs: [
      {
        question: "What grip sizes and junior tennis racket lengths do you carry?",
        answer:
          "We carry junior frame lengths as well as standard adult grip sizes. Call or WhatsApp +91 97780 12116 for current availability.",
      },
      {
        question: "Are pressurized cans and practice balls available?",
        answer:
          "Yes, both 3-ball pressurized cans and practice tubes are part of our tennis range.",
      },
    ],
  },
  {
    number: "05",
    slug: "table-tennis",
    name: "Table Tennis",
    tagline: "Paddles, match balls, nets and indoor gear.",
    groups: ["equipment"],
    image: "/images/table-tennis-gear.svg",
    imageWidth: 800,
    imageHeight: 720,
    seoTitle: "Table Tennis Bats, Balls & Nets in Kottayam | Sports Mall",
    seoDescription:
      "Buy table tennis paddles, 3-star balls, net sets and indoor accessories at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116 for stock and institution orders.",
    intro:
      "Fast-response table tennis rackets, 40+ ABS match balls, clip-on net posts, and edge tapes for clubs, schools, colleges, and home rec rooms in Kottayam.",
    highlights: [
      "Pre-assembled table tennis paddles from recreational to 5-star club rubbers",
      "40+ ABS 3-star match balls and multi-pack training balls",
      "Clip-on and clamp table tennis net & post sets",
      "Bat cases, rubber cleaners, and protective edge tapes",
    ],
    audienceNote: "Great for school sports rooms, hostel recreation halls, and club players.",
    faqs: [
      {
        question: "Can schools and offices order multiple TT paddles and ball boxes?",
        answer:
          "Yes. Contact us on WhatsApp or phone (+91 97780 12116) for institutional sets of paddles, balls, and replacement nets.",
      },
      {
        question: "Do you stock 40+ ABS 3-star table tennis balls?",
        answer:
          "Yes, we carry 40+ ABS training and 3-star tournament balls.",
      },
    ],
  },
  {
    number: "06",
    slug: "basketball",
    name: "Basketball",
    tagline: "Own your court.",
    groups: ["equipment", "footwear", "apparel"],
    image: "/images/basketball-card.webp",
    imageWidth: 800,
    imageHeight: 640,
    seoTitle: "Basketballs, Shoes & Court Kits in Kottayam | Sports Mall",
    seoDescription:
      "Shop outdoor & indoor basketballs, high-grip basketball shoes, hoops and jerseys at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Built for concrete outdoor courts and indoor wooden floors alike. Find durable rubber and composite-leather basketballs, ankle-supportive court shoes, and breathable team jerseys.",
    highlights: [
      "Size 5, Size 6, and Size 7 outdoor rubber & indoor composite basketballs",
      "Supportive high-top and mid-top basketball shoes with herringbone traction",
      "Replacement basketball nets, ball pumps, and inflating needles",
      "Sleeveless jerseys, shorts, shooting sleeves, and knee pads",
    ],
    audienceNote: "Trusted by school and college basketball courts across Kottayam.",
    faqs: [
      {
        question: "Which basketball size should I buy for school vs senior men/women?",
        answer:
          "Size 5 fits youth players, Size 6 is standard for women’s and junior boys’ play, and Size 7 is official men’s size. Our staff can guide you in-store or over WhatsApp.",
      },
      {
        question: "Do you sell ball pumps and replacement rim nets?",
        answer:
          "Yes, hand pumps, needles, and heavy-duty nylon rim nets are available.",
      },
    ],
  },
  {
    number: "07",
    slug: "volleyball",
    name: "Volleyball",
    tagline: "Match volleyballs, nets and protective pads.",
    groups: ["equipment"],
    image: "/images/volleyball-gear.svg",
    imageWidth: 800,
    imageHeight: 720,
    seoTitle: "Volleyballs, Nets & Knee Pads in Kottayam | Sports Mall",
    seoDescription:
      "Find stitched & molded volleyballs, court nets, knee pads and ankle supports at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "From Kerala’s evening club courts to inter-school tournaments, explore soft-touch stitched and laminated volleyballs, tournament-grade nets, and protective knee and elbow pads.",
    highlights: [
      "Stitched leather and laminated composite match & practice volleyballs",
      "Heavy-duty nylon volleyball nets with steel cable and boundary ropes",
      "Padded knee guards, elbow sleeves, and finger support tapes",
      "Team jerseys, ball bags, and inflation pumps",
    ],
    audienceNote: "Designed for local clubs, panchayat grounds, and school volleyball teams.",
    faqs: [
      {
        question: "Do you supply complete volleyball net and ball sets for clubs?",
        answer:
          "Yes. You can call or WhatsApp +91 97780 12116 to check stock for club nets, poles, and match balls.",
      },
      {
        question: "Are knee pads available in different sizes?",
        answer:
          "Yes, we stock junior and adult padded knee guards for court protection.",
      },
    ],
  },
  {
    number: "08",
    slug: "hockey",
    name: "Hockey",
    tagline: "Composite sticks, turf balls and shin protection.",
    groups: ["equipment", "footwear"],
    image: "/images/hockey-gear.webp",
    imageWidth: 800,
    imageHeight: 597,
    seoTitle: "Field Hockey Sticks, Balls & Turf Gear in Kottayam | Sports Mall",
    seoDescription:
      "Shop field hockey sticks, dimpled turf balls, shin guards and turf shoes at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Wooden and composite field hockey sticks, dimpled turf hockey balls, high-impact shin guards, and grip tapes engineered for school grounds and astro-turf sessions.",
    highlights: [
      "Composite and reinforced wooden hockey sticks in junior and senior lengths",
      "Smooth and dimpled match hockey balls for grass and astro-turf",
      "Hard-shell hockey shin guards, mouthguards, and stick grips",
      "Turf shoes, hockey socks, and stick carry bags",
    ],
    audienceNote: "Supporting school hockey teams, college squads, and academy players.",
    faqs: [
      {
        question: "How do I choose the right hockey stick length?",
        answer:
          "Standard senior sticks are 36.5 to 37.5 inches, while junior sizes range from 28 to 35 inches depending on height. Call or message us for guidance.",
      },
      {
        question: "Do you stock dimpled astro-turf hockey balls?",
        answer:
          "Yes, both smooth practice balls and dimpled turf balls are included in our hockey range.",
      },
    ],
  },
  {
    number: "09",
    slug: "running-athletics",
    name: "Running & Athletics",
    tagline: "Explore footwear and athletics gear.",
    landingTagline: "For every pace and distance.",
    groups: ["footwear", "apparel", "equipment"],
    image: "/images/running-card.webp",
    imageWidth: 800,
    imageHeight: 640,
    featuredOnLandingRange: true,
    seoTitle: "Running Shoes & Athletics Gear in Kottayam | Sports Mall",
    seoDescription:
      "Find cushioned running shoes, track spikes, hydration gear and breathable activewear at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Whether you are logging morning kilometres in Kottayam, training for 10K road races, or competing in school track & field events, get cushioned running footwear, track spikes, and lightweight apparel.",
    highlights: [
      "Daily road-running shoes, cushioned trainers, and track spikes",
      "Moisture-wicking singlets, running shorts, and anti-blister socks",
      "Relay batons, stopwatches, agility hurdles, and speed ladders",
      "Waist belts, hydration flasks, caps, and reflective armbands",
    ],
    audienceNote: "Built for morning runners, marathon clubs, and school athletics meets.",
    faqs: [
      {
        question: "Do you carry track spikes for school and college athletic meets?",
        answer:
          "Yes. Track spikes along with daily cushioned running shoes are part of our Running & Athletics footwear range.",
      },
      {
        question: "Can athletics coaches order hurdles, cones, and relay batons?",
        answer:
          "Yes. Call or WhatsApp +91 97780 12116 for school and academy track-training kits.",
      },
    ],
  },
  {
    number: "10",
    slug: "fitness-gym",
    name: "Fitness & Gym",
    tagline: "For your next training session.",
    groups: ["equipment", "apparel", "footwear"],
    image: "/images/fitness-gym.webp",
    imageWidth: 1200,
    imageHeight: 834,
    seoTitle: "Gym Accessories, Dumbbells & Fitness Gear in Kottayam | Sports Mall",
    seoDescription:
      "Shop dumbbells, kettlebells, yoga mats, resistance bands, gym gloves and training apparel at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Build strength at home or at the gym with hex dumbbells, kettlebells, resistance bands, anti-slip yoga mats, lifting belts, and breathable training shoes and apparel.",
    highlights: [
      "Rubber hex dumbbells, kettlebells, and adjustable home weight sets",
      "Resistance bands, pull-up bars, skipping ropes, and ab rollers",
      "TPE & NBR yoga mats, foam rollers, and wrist/lifting straps",
      "Gym training gloves, shaker bottles, duffle bags, and cross-trainers",
    ],
    audienceNote: "For home workouts, strength athletes, and local fitness studios.",
    faqs: [
      {
        question: "Do you stock home-gym essentials like yoga mats and resistance bands?",
        answer:
          "Yes. We carry yoga mats, resistance bands, skipping ropes, push-up bars, dumbbells, and kettlebells.",
      },
      {
        question: "Are lifting belts and wrist wraps available?",
        answer:
          "Yes, gym gloves, wrist wraps, and lifting support accessories are available in-store.",
      },
    ],
  },
  {
    number: "11",
    slug: "swimming",
    name: "Swimming",
    tagline: "Goggles, caps, swimwear and pool training aids.",
    groups: ["equipment", "apparel"],
    image: "/images/swimming-gear.webp",
    imageWidth: 800,
    imageHeight: 597,
    seoTitle: "Swimming Goggles, Caps & Swimwear in Kottayam | Sports Mall",
    seoDescription:
      "Buy anti-fog swimming goggles, silicone swim caps, chlorine-resistant swimwear and kickboards at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Lap-ready essentials for beginners and competitive swimmers: anti-fog UV-protected goggles, comfortable silicone swim caps, chlorine-resistant jammers and suits, plus kickboards and pull buoys.",
    highlights: [
      "Anti-fog clear and tinted swimming goggles for kids and adults",
      "Tear-resistant silicone and fabric swim caps",
      "Chlorine-resistant swim trunks, jammers, and one-piece swimwear",
      "Kickboards, pull buoys, earplugs, nose clips, and waterproof pouches",
    ],
    audienceNote: "Great for learn-to-swim batches, school pools, and lap swimmers.",
    faqs: [
      {
        question: "Do you carry kids’ swimming goggles and kickboards?",
        answer:
          "Yes. We carry junior-fit goggles, silicone caps, and beginner floatation kickboards.",
      },
      {
        question: "Can I check swimwear sizes over WhatsApp?",
        answer:
          "Yes — message +91 97780 12116 with age or waist/chest size and our team will share available options.",
      },
    ],
  },
  {
    number: "12",
    slug: "cycling",
    name: "Cycling",
    tagline: "Helmets, gloves, hydration and riding gear.",
    groups: ["equipment", "apparel"],
    image: "/images/cycling-gear.webp",
    imageWidth: 800,
    imageHeight: 597,
    seoTitle: "Cycling Helmets, Gloves & Riding Accessories in Kottayam | Sports Mall",
    seoDescription:
      "Shop ventilated cycling helmets, padded gloves, bike lights, locks and hydration bottles at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Stay safe and comfortable on Kottayam’s morning rides with lightweight ventilated helmets, gel-padded cycling gloves, rechargeable LED bike lights, bottle cages, and multi-tools.",
    highlights: [
      "Lightweight ventilated road and MTB cycling helmets",
      "Gel-padded fingerless and full-finger riding gloves",
      "Squeeze water bottles, alloy cages, and portable frame pumps",
      "USB-rechargeable bike lights, heavy-duty locks, and cycling shorts",
    ],
    audienceNote: "Built for morning riders, commuters, and weekend cycling clubs.",
    faqs: [
      {
        question: "Do you stock adjustable helmets for both adults and kids?",
        answer:
          "Yes. Our helmets feature dial-fit sizing systems covering youth and adult head circumferences.",
      },
      {
        question: "Are cycling lights, bells, and locks available?",
        answer:
          "Yes, essential safety accessories including front/rear lights, locks, and bottle cages are stocked.",
      },
    ],
  },
  {
    number: "13",
    slug: "martial-arts-boxing",
    name: "Martial Arts & Boxing",
    tagline: "Boxing gloves, wraps, pads and combat gear.",
    groups: ["equipment", "apparel"],
    image: "/images/boxing-gear.svg",
    imageWidth: 800,
    imageHeight: 720,
    seoTitle: "Boxing Gloves, Hand Wraps & Martial Arts Gear in Kottayam | Sports Mall",
    seoDescription:
      "Find boxing gloves, cotton hand wraps, focus pads, kicking shields and martial arts gear at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Train harder with shock-absorbing leather and PU boxing gloves, breathable cotton hand wraps, curved focus mitts, kicking pads, mouthguards, and martial arts uniforms.",
    highlights: [
      "8 oz to 16 oz training, bag, and sparring boxing gloves",
      "Cotton hand wraps, gel inner gloves, and boil-and-bite mouthguards",
      "Curved focus mitts, Muay Thai kick pads, and heavy punching bags",
      "Karate & taekwondo uniforms, belts, and shin-instep guards",
    ],
    audienceNote: "Ideal for boxing gyms, fitness kickboxing, and martial arts dojos.",
    faqs: [
      {
        question: "Which boxing glove weight (oz) is right for bag work vs sparring?",
        answer:
          "10–12 oz gloves are common for bag work and fitness classes, while 14–16 oz gloves provide extra padding for sparring. Our team can help you pick the right fit.",
      },
      {
        question: "Do you sell focus pads and hand wraps separately?",
        answer:
          "Yes, cotton hand wraps, mouthguards, and coach focus pads are available individually.",
      },
    ],
  },
  {
    number: "14",
    slug: "indoor-games",
    name: "Indoor Games",
    tagline: "Chess, carrom, dartboards and recreational kits.",
    groups: ["equipment"],
    image: "/images/indoor-games-gear.svg",
    imageWidth: 800,
    imageHeight: 720,
    seoTitle: "Carrom Boards, Chess Sets & Indoor Games in Kottayam | Sports Mall",
    seoDescription:
      "Shop tournament carrom boards, chess sets, dartboards and indoor recreation gear at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Classic indoor competition and family recreation: waterproof ply carrom boards, tournament Staunton chess boards and clocks, bristle dartboards, and indoor recreation sets.",
    highlights: [
      "Club and tournament ply carrom boards, coins, strikers, and boric powder",
      "Roll-up vinyl & wooden tournament chess sets with weighted pieces",
      "Magnetic and bristle dartboards with brass-tipped darts",
      "Skipping ropes, ludo, and school indoor-room game packs",
    ],
    audienceNote: "Popular for homes, schools, clubs, and corporate recreation lounges.",
    faqs: [
      {
        question: "Do you carry full-size tournament carrom boards?",
        answer:
          "Yes. We stock full-size ply carrom boards along with acrylic tournament strikers and coin sets.",
      },
      {
        question: "Are roll-up school tournament chess boards available?",
        answer:
          "Yes, FIDE-size vinyl roll-up chess mats and weighted Staunton pieces are available.",
      },
    ],
  },
  {
    number: "15",
    slug: "sportswear-accessories",
    name: "Sportswear & Accessories",
    tagline: "Apparel and accessories for every game.",
    groups: ["apparel", "footwear"],
    image: "/images/sportswear-tee.webp",
    imageWidth: 672,
    imageHeight: 594,
    seoTitle: "Sportswear, Jerseys & Athletic Accessories in Kottayam | Sports Mall",
    seoDescription:
      "Explore breathable dry-fit t-shirts, track pants, shorts, sports socks, caps and kit bags at Sports Mall Kottayam. Call or WhatsApp +91 97780 12116.",
    intro:
      "Stay cool in Kerala’s climate with lightweight dry-fit tees, breathable shorts, tracksuits, cushioned athletic socks, duffle bags, caps, and stainless hydration bottles.",
    highlights: [
      "Moisture-wicking dry-fit t-shirts, polos, and sleeveless training tops",
      "Four-way stretch athletic shorts, track pants, and compression tights",
      "Cushioned crew & ankle sports socks, sweatbands, and sports caps",
      "Gym duffle bags, drawstring sacks, shoe bags, and insulated flasks",
    ],
    audienceNote: "Built for everyday training, travel teams, and active lifestyles in Kottayam.",
    faqs: [
      {
        question: "Can schools or clubs order matching team jerseys and tracksuits?",
        answer:
          "Yes. Call or WhatsApp +91 97780 12116 with your team quantity and size breakdown.",
      },
      {
        question: "What sizes are stocked in dry-fit tees and shorts?",
        answer:
          "We carry youth sizes through adult XXL across training tops, shorts, and track pants.",
      },
    ],
  },
];
