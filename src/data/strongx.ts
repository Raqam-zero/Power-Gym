export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  href: string;
  image: ImageAsset;
}

export interface TransformationSlide {
  id: string;
  name: string;
  age: number;
  duration: string;
  beforeWeight: number;
  afterWeight: number;
  beforeBodyFat: number;
  afterBodyFat: number;
  beforeImage: ImageAsset;
  afterImage: ImageAsset;
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: ImageAsset;
  socials: {
    x: string;
    instagram: string;
    linkedin: string;
  };
}

export interface BranchItem {
  id: string;
  name: string;
  phone: string;
  address: string;
  fullAddress: string;
  lat: number;
  lng: number;
  image: ImageAsset;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: ImageAsset;
}

export type ServiceOption = "Gym" | "Yoga" | "Kickfit" | "Group-X" | "Swimming";

export interface PricingTier {
  title: string;
  price: string;
  unit: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  highlighted?: boolean;
}

export interface BlogPostItem {
  slug: string;
  category: string;
  categoryColor: string;
  title: string;
  date: string;
  author: string;
  authorAvatar: ImageAsset;
  coverImage: ImageAsset;
  excerpt: string;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_BG: ImageAsset = {
  src: "/images/mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg",
  width: 3028,
  height: 2010,
  alt: "StrongX athlete training with cable machine",
};

export const SERVICES: ServiceCardItem[] = [
  {
    id: "gym",
    title: "GYM",
    href: "#pricing",
    image: {
      src: "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
      width: 2000,
      height: 1334,
      alt: "Gym strength training at StrongX",
    },
  },
  {
    id: "yoga",
    title: "YOGA",
    href: "#pricing",
    image: {
      src: "/images/LqURARtPkDasnz8xNZRw6V7LVc.png",
      width: 989,
      height: 1033,
      alt: "Yoga mindfulness practice at StrongX",
    },
  },
  {
    id: "kickfit",
    title: "KICKFIT",
    href: "#pricing",
    image: {
      src: "/images/ZiSz1ONCwWlZSSTVgpW4sZm1hI.png",
      width: 714,
      height: 1200,
      alt: "Kickfit boxing conditioning at StrongX",
    },
  },
  {
    id: "group-x",
    title: "GROUP-X",
    href: "#pricing",
    image: {
      src: "/images/H2mFADPlDeJZEZVhsqozg6Yc0.jpg",
      width: 836,
      height: 865,
      alt: "Group-X energetic studio class at StrongX",
    },
  },
  {
    id: "swimming",
    title: "SWIMMING",
    href: "#pricing",
    image: {
      src: "/images/JrDw3jtgKjcQOYfgKW5tggM5U.jpg",
      width: 1902,
      height: 3000,
      alt: "Swimming lap pool training at StrongX",
    },
  },
];

export const STATS = [
  { value: "+100K", label: "Clients" },
  { value: "80", label: "Expert trainers" },
  { value: "8", label: "Branchs" },
  { value: "10", label: "Year of experience" },
];

export const FEATURE_1_SLIDES: ImageAsset[] = [
  {
    src: "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
    width: 2000,
    height: 1334,
    alt: "StrongX strength workout training",
  },
  {
    src: "/images/xi1UY2Vgw6DC8jegvqw9EfQio.png",
    width: 3876,
    height: 2792,
    alt: "StrongX functional fitness training",
  },
  {
    src: "/images/jkmyDBHwY4QKHAcbt9zzaXIFQA.png",
    width: 2000,
    height: 1333,
    alt: "StrongX modern equipment floor",
  },
];

export const FEATURE_2_BG: ImageAsset = {
  src: "/images/2AmDHmcEtUuynT8pV9nsBLAMYeU.png",
  width: 4000,
  height: 1854,
  alt: "StrongX gym background",
};

export const FEATURE_2_ITEMS = [
  {
    icon: "equipment" as const,
    text: "Modern facilities with full equipment. Spacious and comfortable space.",
  },
  {
    icon: "shower" as const,
    text: "Including showers, sauna & smart locker to enhance your post-exercise tranquility.",
  },
  {
    icon: "locker" as const,
    text: "Smart lockers keep your personal belongings safe and secure.",
  },
];

export const FEATURE_2_SLIDES: ImageAsset[] = [
  {
    src: "/images/ZRkgdTk7bfC1Hb0kDHPt7vPLqOk.png",
    width: 1280,
    height: 853,
    alt: "5-star modern weight room",
  },
  {
    src: "/images/LBvpiw960P7eEQsfPGn4gM6p5s.png",
    width: 1440,
    height: 1080,
    alt: "Luxury locker and shower lounge",
  },
  {
    src: "/images/hhJrVbRqcHPwU6qm1bxtCr1NuXY.png",
    width: 3000,
    height: 2250,
    alt: "Premium cardio and barbell area",
  },
];

export const TRANSFORMATIONS: TransformationSlide[] = [
  {
    id: "david",
    name: "David",
    age: 32,
    duration: "9 weeks",
    beforeWeight: 84,
    afterWeight: 75,
    beforeBodyFat: 27,
    afterBodyFat: 15,
    beforeImage: {
      src: "/images/C1L73jv5kSygRY7CLsvDz5CD8.png",
      width: 1536,
      height: 1536,
      alt: "David before transformation",
    },
    afterImage: {
      src: "/images/6SCzegXOUU039IxoWekc8Npd0A.png",
      width: 1536,
      height: 1536,
      alt: "David after transformation",
    },
  },
  {
    id: "johnathan",
    name: "Johnathan",
    age: 25,
    duration: "36 weeks",
    beforeWeight: 85,
    afterWeight: 74,
    beforeBodyFat: 35,
    afterBodyFat: 15,
    beforeImage: {
      src: "/images/62A7xQmdViJaqb0zdQf0alCGBgE.png",
      width: 1453,
      height: 1536,
      alt: "Johnathan before transformation",
    },
    afterImage: {
      src: "/images/DfZVAWUharKP1TLVdrdGLWV1Y.png",
      width: 1536,
      height: 1536,
      alt: "Johnathan after transformation",
    },
  },
  {
    id: "jimmy",
    name: "Jimmy",
    age: 28,
    duration: "24 weeks",
    beforeWeight: 80,
    afterWeight: 78,
    beforeBodyFat: 25,
    afterBodyFat: 12,
    beforeImage: {
      src: "/images/1Qo2J0STBFnLSCmgXzgjSyQTF4.png",
      width: 1384,
      height: 1536,
      alt: "Jimmy before transformation",
    },
    afterImage: {
      src: "/images/BmR2bK2QlcPCdG2Y7zi5uwQweIo.png",
      width: 1424,
      height: 1536,
      alt: "Jimmy after transformation",
    },
  },
];

export const TRAINERS_BG: ImageAsset = {
  src: "/images/A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg",
  width: 1707,
  height: 2560,
  alt: "StrongX trainers background",
};

export const TRAINERS: TrainerItem[] = [
  {
    id: "liam-daniel",
    name: "Liam Daniel",
    role: "Gym Trainer",
    bio: "Liam is a gym trainer with 15 years of experience, holds an ISSA-CPT certification, and has helped hundreds of students transform their bodies.",
    image: {
      src: "/images/0cLxYA4WrWZauEbVxzvhnZnEeMA.jpg",
      width: 2000,
      height: 3000,
      alt: "Liam Daniel - Gym Trainer",
    },
    socials: {
      x: "https://twitter.com",
      instagram: "https://www.instagram.com",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    id: "amelia-rose",
    name: "Amelia Rose",
    role: "Yoga Trainer",
    bio: "Amelia is a yoga teacher with 8 years of experience, holds a C-IYTY certification, and has taught hundreds of yoga classes at StrongX.",
    image: {
      src: "/images/BkUA7IDTw1F9XeejipAbrAOqMU.jpg",
      width: 928,
      height: 1111,
      alt: "Amelia Rose - Yoga Trainer",
    },
    socials: {
      x: "https://twitter.com",
      instagram: "https://www.instagram.com",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    id: "william-garcia",
    name: "William Garcia",
    role: "Kickfit Trainer",
    bio: "William is a kickfit instructor with over 10 years of experience, ISSA-CPT certified, and has successfully trained thousands of students.",
    image: {
      src: "/images/CjTKhc1hqRGghfDwFauIOmxorlk.jpg",
      width: 2000,
      height: 3000,
      alt: "William Garcia - Kickfit Trainer",
    },
    socials: {
      x: "https://twitter.com",
      instagram: "https://www.instagram.com",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    id: "evelyn-clarke",
    name: "Evelyn Clarke",
    role: "Group-X Trainer",
    bio: "Evelyn Clarke is a Group-X instructor with over 8 years of experience, holds a Les Mills Master Trainer certification, and has taught thousands of Group-X classes in various formats.",
    image: {
      src: "/images/jzrHysSekMuteP7XfXiBXwbPvBI.png",
      width: 1652,
      height: 1500,
      alt: "Evelyn Clarke - Group-X Trainer",
    },
    socials: {
      x: "https://twitter.com",
      instagram: "https://www.instagram.com",
      linkedin: "https://www.linkedin.com",
    },
  },
];

export const BRANCHES: BranchItem[] = [
  {
    id: "new-york",
    name: "StrongX New York",
    phone: "+259 (0) 256 215",
    address: "159 Pioneer St, Brooklyn",
    fullAddress: "159 Pioneer St, Brooklyn, NY",
    lat: 40.679614,
    lng: -74.012148,
    image: {
      src: "/images/W1L5fI4RpqurtydbmGY5crv0ItM.jpg",
      width: 2500,
      height: 1666,
      alt: "StrongX New York branch",
    },
  },
  {
    id: "washington",
    name: "StrongX Washington",
    phone: "+259 (0) 256 215",
    address: "2801 14th St NW, Washington",
    fullAddress: "2801 14th St NW, Washington, DC 20009",
    lat: 38.926159,
    lng: -77.032097,
    image: {
      src: "/images/LsEJrnNgbBAk08pLHwNcDRF4oLo.jpeg",
      width: 2000,
      height: 1334,
      alt: "StrongX Washington branch",
    },
  },
  {
    id: "california",
    name: "StrongX California",
    phone: "+259 (0) 256 215",
    address: "28345 Industrial Blvd, Hayward",
    fullAddress: "28345 Industrial Blvd, Hayward, CA 94545",
    lat: 37.616924,
    lng: -122.093851,
    image: {
      src: "/images/LMf0H8b1MNKO0RwpkoYqfCtUaOg.jpeg",
      width: 2750,
      height: 1833,
      alt: "StrongX California branch",
    },
  },
  {
    id: "montana",
    name: "StrongX Montana",
    phone: "+259 (0) 256 215",
    address: "1921 Wichman Rd, Moore",
    fullAddress: "1921 Wichman Rd, Moore, MT 59464",
    lat: 47.022858,
    lng: -109.675552,
    image: {
      src: "/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg",
      width: 1000,
      height: 667,
      alt: "StrongX Montana branch",
    },
  },
  {
    id: "arizona",
    name: "StrongX Arizona",
    phone: "+259 (0) 256 215",
    address: "2043 S 3rd Dr, Phoenix",
    fullAddress: "2043 S 3rd Dr, Phoenix, AZ 85003",
    lat: 33.428547,
    lng: -112.07816,
    image: {
      src: "/images/LCCMMGLq0ltGKumFa9u0MHb5o.jpg",
      width: 2121,
      height: 1414,
      alt: "StrongX Arizona branch",
    },
  },
  {
    id: "new-mexico",
    name: "StrongX New Mexico",
    phone: "+259 (0) 256 215",
    address: "HC 77 Box 1A, Budville",
    fullAddress: "HC 77 Box 1A, Budville, NM 87007",
    lat: 35.069906,
    lng: -107.52571,
    image: {
      src: "/images/PGAbUTA6vfEEZzEnxTdQDESoOU.png",
      width: 1500,
      height: 1000,
      alt: "StrongX New Mexico branch",
    },
  },
  {
    id: "colorado",
    name: "StrongX Colorado",
    phone: "+259 (0) 256 215",
    address: "1050 W Hampden Ave Ste 100",
    fullAddress: "1050 W Hampden Ave Ste 100, Englewood, CO 80110",
    lat: 39.650486,
    lng: -104.999573,
    image: {
      src: "/images/DOzktr1SJvtZ2JWlN1robGanA.jpg",
      width: 2121,
      height: 1414,
      alt: "StrongX Colorado branch",
    },
  },
  {
    id: "texas",
    name: "StrongX Texas",
    phone: "+259 (0) 256 215",
    address: "V368+53 Las Colinas, Irving",
    fullAddress: "V368+53 Las Colinas, Irving, TX 75039",
    lat: 32.860593,
    lng: -96.93484,
    image: {
      src: "/images/HJRDzDi84uefoHHZYsokhFiak.png",
      width: 1920,
      height: 1170,
      alt: "StrongX Texas branch",
    },
  },
];

export const TESTIMONIALS_BG: ImageAsset = {
  src: "/images/yttWCBVmkuYjgs1AdJTHGUhN1Ho.png",
  width: 2560,
  height: 1704,
  alt: "StrongX athlete background",
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "angelia",
    name: "Angelia Jolie",
    role: "Model",
    quote:
      "Amazing gym! Knowledgeable trainers, top-notch facilities, fun classes. I've seen great results and love the strongX community.",
    image: {
      src: "/images/MtoElK2exgWNp9dzR0JkQYBjE.png",
      width: 256,
      height: 296,
      alt: "Angelia Jolie",
    },
  },
  {
    id: "michael",
    name: "Michael Field",
    role: "Software engineer",
    quote:
      "Overcame gym intimidation with strongX's friendly atmosphere. Personalized training plan helped me reach my fitness goals. Feeling stronger and more confident!",
    image: {
      src: "/images/JeJN77ttZoOUDbe5pEfbUU9Vsi0.png",
      width: 255,
      height: 274,
      alt: "Michael Field",
    },
  },
  {
    id: "david-leo",
    name: "David Leo",
    role: "Designer",
    quote:
      "Tried many diets and workouts, but nothing worked like strongX. Finally in the shape I've always wanted to be!",
    image: {
      src: "/images/YLe9Kg9K38qGqirQAuXQXBV6Xs.png",
      width: 980,
      height: 1233,
      alt: "David Leo",
    },
  },
];

export function getPricingTiers(
  service: ServiceOption,
  isAnnual: boolean
): PricingTier[] {
  const fullServices: PricingTier = {
    title: "FULL SERVICES",
    price: isAnnual ? "$48" : "$64",
    unit: "/month",
    features: [
      "Use the gym equipment",
      "Use the swimming pool",
      "Take Group-X classes",
      "Take Yoga classes",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
    ctaText: "Choose this plan",
    ctaHref: "#sign-up",
    highlighted: true,
  };

  const singleServiceMap: Record<
    Exclude<ServiceOption, "Kickfit">,
    { priceAnnual: string; priceMonthly: string; accessLabel: string }
  > = {
    Gym: {
      priceAnnual: "$24",
      priceMonthly: "$30",
      accessLabel: "Use the gym equipment",
    },
    Yoga: {
      priceAnnual: "$20",
      priceMonthly: "$25",
      accessLabel: "Take Yoga classes",
    },
    "Group-X": {
      priceAnnual: "$16",
      priceMonthly: "$20",
      accessLabel: "Take Group-X classes",
    },
    Swimming: {
      priceAnnual: "$15",
      priceMonthly: "$20",
      accessLabel: "Use the swimming pool",
    },
  };

  const ptPriceMap: Record<ServiceOption, string> = {
    Gym: "$20+",
    Yoga: "$18+",
    Kickfit: "$16+",
    "Group-X": "$18+",
    Swimming: "$16+",
  };

  const ptFeaturesMap: Record<ServiceOption, string[]> = {
    Gym: [
      "Personalize exercises",
      "Use the swimming pool",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
    Yoga: [
      "Personalize exercises",
      "Use the swimming pool",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
    Kickfit: [
      "Personalize exercises",
      "Use the swimming pool",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
    "Group-X": [
      "Personalize exercises",
      "Use the swimming pool",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
    Swimming: [
      "Personalize exercises",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  };

  const personalTrainer: PricingTier = {
    title: "PERSONAL TRAINER",
    price: ptPriceMap[service],
    unit: "/session",
    features: ptFeaturesMap[service],
    ctaText: "Book a call",
    ctaHref: "https://calendly.com/hello-truonghuy/personal-trainer-at-strongx",
  };

  if (service === "Kickfit") {
    return [fullServices, personalTrainer];
  }

  const single = singleServiceMap[service];
  const singleTier: PricingTier = {
    title: service.toUpperCase(),
    price: isAnnual ? single.priceAnnual : single.priceMonthly,
    unit: "/month",
    features: [
      single.accessLabel,
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
    ctaText: "Choose this plan",
    ctaHref: "#sign-up",
  };

  return [singleTier, fullServices, personalTrainer];
}

export const BLOG_POSTS: BlogPostItem[] = [
  {
    slug: "conquering-consistency-how-to-make-exercise-a-habit-you-love",
    category: "Excersice",
    categoryColor: "#d9383a",
    title: "Conquering Consistency: How to Make Exercise a Habit You Love",
    date: "Jun 28, 2024",
    author: "Benjamin",
    authorAvatar: {
      src: "/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg",
      width: 24,
      height: 24,
      alt: "Benjamin",
    },
    coverImage: {
      src: "/images/M5XUWRiN6b0DnOOtZSIYrDN5TQ.jpg",
      width: 3000,
      height: 2088,
      alt: "Runners on treadmills at StrongX",
    },
    excerpt:
      "Discover how to break the cycle of waning motivation and turn movement into a lasting daily habit you genuinely enjoy.",
    sections: [
      {
        paragraphs: [
          "We all know the drill. The new year rolls around, resolutions are made, and gym memberships skyrocket. But then, slowly but surely, motivation dwindles, and those once-packed gyms become ghost towns.",
          "So, what's the secret to breaking the cycle and making exercise a consistent part of your life? Here's the truth: it's not about sheer willpower (although that can help!). It's about building habits you actually enjoy and that fit seamlessly into your lifestyle.",
        ],
      },
      {
        heading: "Finding Your Exercise Sweet Spot:",
        paragraphs: [
          "Forget forcing yourself onto a treadmill if you hate running. The key is finding activities you genuinely enjoy. Do you crave the outdoors? Explore hiking, biking, or team sports. Love the energy of a group setting? Group fitness classes or dance workouts might be your jam. Experiment and discover what sparks joy –– movement shouldn't feel like punishment!",
        ],
      },
      {
        heading: "Small Steps, Big Results:",
        paragraphs: [
          "Don't overwhelm yourself by trying to overhaul your entire routine overnight. Start small and gradually increase the duration and intensity of your workouts. Aim for just 15-20 minutes of exercise a few times a week, and build from there. Consistency is key, so focus on making those shorter sessions a regular habit.",
        ],
      },
      {
        heading: "The Power of Planning:",
        paragraphs: [
          "Treat your workouts like important appointments. Schedule them into your calendar, and stick to them just as you would a doctor's visit or work meeting. Having a plan eliminates decision fatigue and makes it easier to prioritize exercise.",
        ],
      },
      {
        heading: "The Buddy System:",
        paragraphs: [
          "Enlist a workout buddy! Having someone to exercise with adds accountability and makes workouts more enjoyable. Push each other, celebrate successes together, and make fitness a social activity.",
        ],
      },
      {
        heading: "Listen to Your Body:",
        paragraphs: [
          "Rest and recovery are just as important as exercise itself. Don't ignore signs of fatigue or pain. Schedule rest days to allow your body to repair and rebuild. Pushing yourself too hard can lead to burnout and injury, derailing your consistency efforts.",
        ],
      },
    ],
  },
  {
    slug: "weight-loss-a-sustainable-approach-for-a-healthier-you",
    category: "Weight loss",
    categoryColor: "#e66a1f",
    title: "Weight Loss: A Sustainable Approach for a Healthier You",
    date: "Jun 26, 2024",
    author: "Jessica",
    authorAvatar: {
      src: "/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg",
      width: 20,
      height: 30,
      alt: "Jessica",
    },
    coverImage: {
      src: "/images/1truMc5QP39C9H84qQJEuMaH3M.jpg",
      width: 2048,
      height: 1152,
      alt: "Healthy lifestyle weight loss at StrongX",
    },
    excerpt:
      "Leave crash diets behind and build sustainable nutrition and training habits that deliver lasting body composition changes.",
    sections: [
      {
        paragraphs: [
          "Let's talk about weight loss! It's a common goal for many, but navigating the world of fad diets and unrealistic expectations can be discouraging. This blog post aims to shed light on a sustainable approach to weight loss, focusing on healthy habits that empower you to reach your goals and transform your relationship with food and exercise.",
        ],
      },
      {
        heading: "Shifting Your Mindset:",
        paragraphs: [
          "Weight loss is more than just a number on the scale. It's about creating a healthier lifestyle that promotes long-term well-being. Focus on feeling good, gaining energy, and building sustainable habits, rather than striving for quick fixes.",
        ],
      },
      {
        heading: "Fueling Your Body, Not Depriving It:",
        paragraphs: [
          "Ditch the restrictive diets! Sustainable weight loss involves nourishing your body with wholesome foods. Prioritize fruits, vegetables, whole grains, lean proteins, and healthy fats. These provide essential nutrients to keep you energized and feeling satisfied.",
        ],
      },
      {
        heading: "The Power of Movement:",
        paragraphs: [
          "Exercise is a vital component of weight loss and overall health. Find activities you enjoy, whether it's brisk walking, swimming, dancing, or strength training. Aim for at least 150 minutes of moderate-intensity exercise or 75 minutes of vigorous-intensity exercise each week.",
        ],
      },
      {
        heading: "Celebrate Non-Scale Victories:",
        paragraphs: [
          "Weight loss isn't linear. Celebrate non-scale victories like increased energy levels, improved sleep, stronger muscles, and clothes fitting better. These are all signs of a healthier you!",
        ],
      },
    ],
  },
  {
    slug: "fuel-your-fitness-a-guide-to-nutrition-for-peak-performance",
    category: "Nutrition",
    categoryColor: "#3fa637",
    title: "Fuel Your Fitness: A Guide to Nutrition for Peak Performance",
    date: "Jun 23, 2024",
    author: "David",
    authorAvatar: {
      src: "/images/G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg",
      width: 20,
      height: 20,
      alt: "David",
    },
    coverImage: {
      src: "/images/AwxeZHpMMezuJ65PAsOHYslnNg.jpg",
      width: 2048,
      height: 1536,
      alt: "Nutritious meal prep and dumbbells",
    },
    excerpt:
      "Learn how to balance macronutrients, pre-workout energy, and post-workout recovery meals to maximize every gym session.",
    sections: [
      {
        paragraphs: [
          "You hit the gym, you push yourself hard, but the results seem elusive. The missing piece? Nutrition! Food is the fuel that powers your workouts and fuels your recovery. In this blog post, we'll explore how to leverage nutrition to optimize your fitness journey.",
        ],
      },
      {
        heading: "Building Your Macro Plate:",
        paragraphs: [
          "Macronutrients, or macros for short, are the three main categories of nutrients your body needs: carbohydrates, protein, and fat. Each plays a crucial role in performance and recovery. Aim to personalize your macro intake based on your fitness goals and activity level.",
          "Carbohydrates: Provide readily available energy for your workouts. Focus on complex carbs like whole grains, fruits, and vegetables, which offer sustained energy and essential fiber.",
          "Protein: The building blocks of muscle! Protein is essential for muscle repair and growth. Include lean protein sources like chicken, fish, beans, and lentils in your diet.",
          "Healthy Fats: Don't fear fat! Healthy fats like those found in avocados, nuts, and olive oil support hormone production, cell function, and satiety.",
        ],
      },
      {
        heading: "Pre-Workout Power & Post-Workout Replenish:",
        paragraphs: [
          "Fuel your body 1-2 hours before exercise with balanced complex carbs and moderate protein. Within 45 minutes post-training, replenish glycogen stores and support muscle protein synthesis with lean protein and nutrient-dense carbs.",
        ],
      },
      {
        heading: "Hydration Hero:",
        paragraphs: [
          "Consistent hydration regulates body temperature, lubricates joints, and keeps energy high throughout intense sessions.",
        ],
      },
    ],
  },
];

export const ADDITIONAL_BLOG_TITLES = [
  {
    title: "Ignite Your Fitness Journey: Exercise Essentials for Everyone",
    date: "Jun 22, 2024",
    category: "Excersice",
    categoryColor: "#d9383a",
    slug: "conquering-consistency-how-to-make-exercise-a-habit-you-love",
    image: {
      src: "/images/GNv045KLQUmm54874W7zwDbBFk.jpg",
      width: 2048,
      height: 1152,
      alt: "Exercise essentials",
    },
  },
  {
    title: "Fuel Your Fitness: Power Up Your Performance with Nutrition",
    date: "Jun 20, 2024",
    category: "Nutrition",
    categoryColor: "#3fa637",
    slug: "fuel-your-fitness-a-guide-to-nutrition-for-peak-performance",
    image: {
      src: "/images/6w5911MbruGlBZfNprvqg9AvlHc.png",
      width: 2251,
      height: 1500,
      alt: "Nutrition performance",
    },
  },
  {
    title: "Shedding Pounds, Gaining Strength: A Fitness-Focused Weight Loss Blog",
    date: "Jun 19, 2024",
    category: "Weight loss",
    categoryColor: "#e66a1f",
    slug: "weight-loss-a-sustainable-approach-for-a-healthier-you",
    image: {
      src: "/images/7PJVGnY09RfKBhhKU3JYZnlkuU.png",
      width: 2560,
      height: 1200,
      alt: "Strength and weight loss",
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "I need consultation about the prices of StrongX's services?",
    answer:
      "For consultation regarding StrongX's service prices, please visit our website's pricing section or contact our membership services directly for detailed information.",
  },
  {
    question:
      "As a beginner, how can I find out which workout program is right for me?",
    answer:
      "As a beginner, you can find the right workout program at StrongX by scheduling a consultation with one of our fitness experts. They can assess your fitness level and goals to recommend the most suitable program for you.",
  },
  {
    question:
      "Is my membership card valid for use at all StrongX facilities?",
    answer:
      "Your membership card at StrongX is typically valid for use at all our facilities. However, please check with our membership services or refer to your membership agreement for specific details.",
  },
  {
    question: "What are StrongX's operating hours?",
    answer:
      "StrongX's operating hours vary by location. Please visit our website or contact your nearest StrongX facility directly for current operating hours.",
  },
  {
    question: "Does StrongX offer childcare services?",
    answer:
      "Yes, StrongX offers childcare services at select locations. Please inquire at your preferred facility or check our website for availability and details regarding childcare options.",
  },
];

export const SIGNUP_BG: ImageAsset = {
  src: "/images/kmAvjr5zErm9krQKCtONNEZmxI4.png",
  width: 2000,
  height: 1333,
  alt: "StrongX gym floor",
};

export const SUPPORT_DOCS: Record<
  string,
  {
    title: string;
    effectiveDate: string;
    intro: string;
    sections: { heading: string; bullets: string[] }[];
  }
> = {
  "privacy-policy": {
    title: "Privacy Policy",
    effectiveDate: "Effective Date: Mar 20, 2020",
    intro:
      "At StrongX, we are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and protect your information when you visit our website and use our services.",
    sections: [
      {
        heading: "1. Information We Collect",
        bullets: [
          "Personal Information: Name, email address, phone number, billing address, and shipping address.",
          "Payment Information: Credit card details and other payment information processed securely.",
          "Usage Information: Information about how you use our website, such as IP address, browser type, pages visited, and time spent on the site.",
          "Cookies and Tracking Technologies: Information collected through cookies and similar technologies to improve your browsing experience.",
        ],
      },
      {
        heading: "2. How We Use Your Information",
        bullets: [
          "Provide, operate, and maintain StrongX memberships, trial bookings, and coaching schedules.",
          "Communicate updates, class changes, and support responses.",
          "Improve facility experience and website security.",
        ],
      },
      {
        heading: "3. Security & Your Rights",
        bullets: [
          "We apply administrative, technical, and physical safeguards to protect member data.",
          "You may request access, correction, or deletion of your personal data anytime by emailing contact@strongx.com.",
        ],
      },
    ],
  },
  "refund-policy": {
    title: "Refund Policy",
    effectiveDate: "Effective Date: Mar 20, 2020",
    intro:
      "At StrongX, we are committed to providing you with the best possible experience. If you are not satisfied with your purchase, our Refund Policy outlines the conditions under which you may request a refund.",
    sections: [
      {
        heading: "1. Eligibility for Refunds",
        bullets: [
          "Memberships and Subscriptions: Refunds for memberships and subscriptions are available within the first 14 days of purchase.",
          "Classes and Training Sessions: Refunds for individual classes or personal training sessions must be requested at least 24 hours before the scheduled session.",
          "Products: Physical products such as supplements, apparel, and gear can be returned within 30 days if unused and in original packaging.",
        ],
      },
      {
        heading: "2. How to Request a Refund",
        bullets: [
          "Email our support team at contact@strongx.com with your order details and reason for the refund request.",
          "Approved refunds are returned to your original payment method within 5–7 business days.",
        ],
      },
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    effectiveDate: "Effective Date: March 20, 2020",
    intro:
      "Welcome to StrongX! By accessing or using our website and the services provided by StrongX, you agree to comply with and be bound by the following Terms of Service.",
    sections: [
      {
        heading: "1. Acceptance & Use of Services",
        bullets: [
          "By using our website and fitness facilities, you agree to these Terms of Service and our Privacy Policy.",
          "You agree to follow posted facility safety guidelines and trainer instructions at all StrongX locations.",
        ],
      },
      {
        heading: "2. Memberships, Billing & Cancellations",
        bullets: [
          "Memberships renew according to your selected Monthly or Annual billing cycle unless canceled prior to renewal.",
          "Trial memberships are limited to one 7-day trial pass per new member.",
        ],
      },
      {
        heading: "3. Contact Us",
        bullets: [
          "For questions regarding these terms, reach out to contact@strongx.com or call +259 (0) 256 215.",
        ],
      },
    ],
  },
};
