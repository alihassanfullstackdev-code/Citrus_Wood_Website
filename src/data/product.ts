export const PRODUCT = {
  id: "citrus-wood-10kg-kinnow-crate",
  slug: "citrus-wood-10kg-kinnow-crate",
  name: "Signature 10kg Sargodha Kinnow Crate",
  shortName: "Citrus Wood 10kg Kinnow Crate",
  subtitle: "Exclusively 10kg Crate — Natural & Fresh Sargodha Kinnow (Premium Organic Harvest)",
  description:
    "At Citrus Wood, we specialize exclusively in our signature 10 kg Sargodha Kinnow Crate. Every carton holds a guaranteed 10 kg weight of uniformly graded, hygienically washed, and naturally polished 48/54 export-grade Kinnows. Order 1 Crate for Rs 4,200 or grab 2 Crates for Rs 8,000 (Save Rs 400).",
  crateWeightKg: 10,
  singleCratePrice: 4200,
  bundleTwoCratePrice: 8000,
  bulkUnitPrice: 4000, // 2 or more crates = Rs 4,000 per crate (2 crates = Rs 8,000)
  rating: 5,
  reviewCount: 418,
  specs: [
    { label: "Packaging", value: "10 Kg Crate Only" },
    { label: "Sizes", value: "48 / 54 Kinnow" },
    { label: "Delivery", value: "Across Pakistan" },
  ],
  images: [
    {
      src: "/images/product-box-1.jpg",
      alt: "Citrus Wood 10kg Natural & Fresh Kinnow Box — Official Packaging",
    },
    {
      src: "/images/product-box-2.jpg",
      alt: "Citrus Wood 10kg Kinnow Box — Open Orchard Angle",
    },
    {
      src: "/images/product-box-3.jpg",
      alt: "Citrus Wood 10kg Kinnow Boxes — Side & Front Stacked View",
    },
    {
      src: "/images/hero-bg.jpg",
      alt: "Citrus Wood Sargodha Orchard Harvest 10kg Crates",
    },
    {
      src: "/images/bottom-cta.jpg",
      alt: "Citrus Wood 10kg Premium Organic Harvest Kinnow Box",
    },
  ],
};

export function calculateCratePricing(crates: number) {
  const safeCrates = Math.max(1, Math.floor(crates));
  const regularTotal = PRODUCT.singleCratePrice * safeCrates;
  // 1 Crate = Rs 4,200 | 2 Crates = Rs 8,000 (Rs 4,000/crate for 2+ crates)
  const unitPrice =
    safeCrates >= 2 ? PRODUCT.bulkUnitPrice : PRODUCT.singleCratePrice;
  const total = unitPrice * safeCrates;
  const bundleSavings = regularTotal - total;

  return {
    crates: safeCrates,
    weightKg: safeCrates * PRODUCT.crateWeightKg,
    unitPrice,
    regularTotal,
    total,
    bundleSavings,
    // Keep backwards-compatible keys cleanly aligned with unified pricing
    advancePerCrate: unitPrice,
    codPerCrate: unitPrice,
    advanceTotal: total,
    codTotal: total,
    advanceSavings: bundleSavings,
    discountPercent: regularTotal > 0 ? Math.round((bundleSavings / regularTotal) * 100) : 0,
  };
}

export function formatPKR(amount: number): string {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Orchard Selection",
    story: "Only sunlit Sargodha groves at peak winter Brix sweetness make the cut.",
    image: "/images/step-1-orchard.jpg",
  },
  {
    step: 2,
    title: "Hand Harvesting",
    story: "Clipped gently with gloved hands so the thin peel stays completely unbruised.",
    image: "/images/step-2-harvest.jpg",
  },
  {
    step: 3,
    title: "Field Collection",
    story: "Carried in shaded wicker baskets straight from the trees within hours.",
    image: "/images/step-5-collection.jpg",
  },
  {
    step: 4,
    title: "Hygienic Washing",
    story: "Clean mist-washed and naturally polished for a spotless, radiant finish.",
    image: "/images/step-3-washing.jpg",
  },
  {
    step: 5,
    title: "Sorting & Grading",
    story: "Precision-graded to uniform 48/54 export size — zero bruised or tiny fruit.",
    image: "/images/step-6-grading.jpg",
  },
  {
    step: 6,
    title: "10kg Crate Packing",
    story: "Packed exclusively in our signature 10kg green Citrus Wood protective carton.",
    image: "/images/product-box-1.jpg",
  },
  {
    step: 7,
    title: "Careful Dispatch",
    story: "Loaded neatly without crushing stacks for temperature-safe transit.",
    image: "/images/step-7-dispatch.jpg",
  },
  {
    step: 8,
    title: "Doorstep Delivery",
    story: "Delivered orchard-fresh to homes & offices across Pakistan.",
    image: "/images/step-8-delivery.jpg",
  },
];

export const CUSTOMER_REVIEWS = [
  {
    name: "Hamza Tariq",
    city: "Lahore",
    initials: "HT",
    text: "Ordered two 10kg Citrus Wood Kinnow crates for Rs 8,000 for my family in DHA Lahore. Every single Kinnow was spotless, shiny, and bursting with sweet Sargodha juice!",
  },
  {
    name: "Ayesha Siddiqui",
    city: "Islamabad",
    initials: "AS",
    text: "The forest-green 10kg box looks so premium that we sent crates as corporate winter gifts to our clients. Everyone asked where we ordered these Kinnows from.",
  },
  {
    name: "Usman Farooq",
    city: "Karachi",
    initials: "UF",
    text: "Honestly skeptical about ordering Kinnow all the way to Karachi, but the 10kg crate arrived fresh and intact within 48 hours. Zero bruised pieces!",
  },
  {
    name: "Sanaullah Khan",
    city: "Rawalpindi",
    initials: "SK",
    text: "Far superior to local mandi peti. Uniform 48/54 size, super thin peel, and genuinely sweet without sourness. Citrus Wood is now our permanent winter Kinnow supplier.",
  },
  {
    name: "Zainab Malik",
    city: "Faisalabad",
    initials: "ZM",
    text: "Love that they specialize strictly in 10kg Kinnow crates — you can tell the quality control is razor-focused. The 2-crate bundle deal for Rs 8,000 is unbeatable.",
  },
  {
    name: "Bilal Ahmed",
    city: "Multan",
    initials: "BA",
    text: "Fast WhatsApp support on 0304 6113923, smooth checkout, and the exact 10kg farm-fresh crate promised. Best polished Sargodha Kinnow I have tasted in years.",
  },
];

export const SOCIAL_LINKS = {
  facebookPage: "https://www.facebook.com/share/1QstVWdqss/",
  facebookProfile: "https://www.facebook.com/share/1Dn7y3BSMq/",
  instagram: "https://www.instagram.com/citruswood__?hvrq=cjJ2aWk5NWx0bnRs",
  tiktok: "https://www.tiktok.com/@citrus.wood?_r=1&_t=ZS-9C2BV7Nk9ll",
};

export const CONTACT_INFO = {
  brand: "Citrus Wood",
  tagline: "Exclusively 10kg Sargodha Kinnow Crates",
  phoneDisplay: "0304 6113923",
  phoneRaw: "03046113923",
  phoneHref: "tel:+923046113923",
  whatsappNumber: "923046113923",
  whatsappHref:
    "https://wa.me/923046113923?text=Assalam%20o%20Alaikum%20Citrus%20Wood!%20I%20want%20to%20order%20your%2010kg%20Kinnow%20Crate.",
  email: "Citruswoodorganicfarms@gmail.com",
  location: "Bhalwal & Sargodha Orchards, Punjab, Pakistan",
};
