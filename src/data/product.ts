export const PRODUCT = {
  id: "citrus-wood-10kg-kinnow-crate",
  slug: "citrus-wood-10kg-kinnow-crate",
  name: "Signature 10kg Sargodha Kinnow Crate",
  shortName: "Citrus Wood 10kg Kinnow Crate",
  subtitle: "Exclusively 10kg Petti / Crate — Hand-Picked, Washed & Polished Sargodha Kinnow",
  description:
    "At Citrus Wood, we do one thing and do it to perfection: our signature 10 kg Sargodha Kinnow Crate. Every crate holds a guaranteed 10 kg gross weight of uniformly graded, hygienically washed, and naturally polished 48/54 export-grade Kinnows — never mixed with lower grades and never packed in oversized or under-filled boxes.",
  crateWeightKg: 10,
  advanceUnitPrice: 3400,
  codUnitPrice: 4500,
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
      alt: "Citrus Wood 10kg Sargodha Kinnow Crate — Front Open View",
    },
    {
      src: "/images/product-box-2.jpg",
      alt: "Citrus Wood 10kg Kinnow Crate with Fresh Halved Juicy Kinnow",
    },
    {
      src: "/images/product-box-3.jpg",
      alt: "Citrus Wood 10kg Kinnow Crate — Elevated Orchard View",
    },
    {
      src: "/images/compare-citruswood.jpg",
      alt: "Citrus Wood Polished Export-Grade 10kg Kinnow Crate",
    },
    {
      src: "/images/hero-bg.jpg",
      alt: "Citrus Wood Sargodha Orchard Harvest 10kg Crates",
    },
  ],
};

export function calculateCratePricing(crates: number) {
  const safeCrates = Math.max(1, Math.floor(crates));
  const advancePerCrate = PRODUCT.advanceUnitPrice;
  const codPerCrate = PRODUCT.codUnitPrice;
  const advanceTotal = advancePerCrate * safeCrates;
  const codTotal = codPerCrate * safeCrates;
  const advanceSavings = codTotal - advanceTotal;
  const discountPercent = Math.round((advanceSavings / codTotal) * 100);

  return {
    crates: safeCrates,
    weightKg: safeCrates * PRODUCT.crateWeightKg,
    advancePerCrate,
    codPerCrate,
    advanceTotal,
    codTotal,
    advanceSavings,
    discountPercent,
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
    story: "Packed exclusively in our signature 10kg protective matte-black crate.",
    image: "/images/step-4-packing.jpg",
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
    text: "Ordered a 10kg Citrus Wood Kinnow crate for my family in DHA Lahore. Every single Kinnow was spotless, shiny, and bursting with sweet Sargodha juice — zero bruised pieces!",
  },
  {
    name: "Ayesha Siddiqui",
    city: "Islamabad",
    initials: "AS",
    text: "The signature 10kg crate looks so refined that we sent it as corporate winter gifts to our clients. Everyone asked where we ordered these Kinnows from.",
  },
  {
    name: "Usman Farooq",
    city: "Karachi",
    initials: "UF",
    text: "Honestly skeptical about ordering Kinnow all the way to Karachi, but the 10kg crate arrived fresh and intact within 48 hours. Advance payment discount made it even better.",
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
    text: "Love that they specialize strictly in 10kg Kinnow crates — you can tell the quality control is razor-focused. My parents loved every single piece in the box.",
  },
  {
    name: "Bilal Ahmed",
    city: "Multan",
    initials: "BA",
    text: "Fast WhatsApp support, smooth JazzCash advance checkout, and the exact 10kg farm-fresh crate promised. Best polished Sargodha Kinnow I have tasted in years.",
  },
];

export const CONTACT_INFO = {
  brand: "Citrus Wood",
  tagline: "Exclusively 10kg Sargodha Kinnow Crates",
  phoneDisplay: "03396159800",
  phoneHref: "tel:+923396159800",
  whatsappNumber: "923396159800",
  whatsappHref:
    "https://wa.me/923396159800?text=Assalam%20o%20Alaikum%20Citrus%20Wood!%20I%20want%20to%20order%20your%2010kg%20Kinnow%20Crate.",
  email: "orders@citruswood.pk",
  location: "Bhalwal & Sargodha Orchards, Punjab, Pakistan",
};
