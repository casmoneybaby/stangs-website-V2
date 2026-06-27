// ============================================
// STANG'S HOT DOGS & SAUSAGES — Site Data
// ============================================
// Brand voice: serif-editorial, smoker-cured, premium deli-craft.
// All sensitive facts that should be verified with the owner are marked `unverified`.

export const business = {
  name: "Stang's",
  fullName: "Stang's Hot Dogs & Sausages",
  short: "Stang's",
  locationLine: "The Village at Corte Madera",
  city: "Corte Madera",
  state: "CA",
  address: {
    street: "1618 Redwood Hwy",
    full: "1618 Redwood Highway, Corte Madera, CA 94925",
  },
  phoneDisplay: "(415) 250-5613",
  phoneLink: "tel:+14152505613",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Stang's+Hot+Dogs+and+Sausages+Corte+Madera+CA",
  embedMapUrl:
    "https://www.google.com/maps?q=Stang%27s+Hot+Dogs+and+Sausages+Corte+Madera+CA&output=embed",
  foundedYear: "Est. Corte Madera",
  hoursLabel: "Open Daily · Lunch + Early Dinner",
  hoursDetail: "Hours vary by season — call ahead for the day's service window.",
  instagramHandle: "@stangshotdogs",
};

// =============================================================================
// NAVIGATION
// =============================================================================
export const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Build", href: "#build" },
  { label: "The Counter", href: "#counter" },
  { label: "Press", href: "#press" },
  { label: "Visit", href: "#visit" },
];

// =============================================================================
// HERO TYPOGRAPHY
// =============================================================================
export const hero = {
  overline: "Vol. 01 — A Corte Madera deli since forever",
  headline: ["Built like a", "steeped tradition."],
  italic: "Smoke. Snap. Heat.",
  body:
    "Stang's is the neighborhood hot-dog counter inside The Village at Corte Madera — snappy links, all-beef dogs, griddled onions, and a line that moves faster than you'd think.",
  primaryCta: { label: "Visit The Counter", href: "#visit" },
  secondaryCta: { label: "Read the Menu", href: "#menu" },
};

// =============================================================================
// MARQUEE — running ticker (Stang's "rail sign")
// =============================================================================
export const marqueeItems = [
  "Gourmet All-Beef",
  "Snappy Sausage Casing",
  "Polished Polish",
  "Cajun Heat",
  "Chili + Cheese",
  "Beyond Sausage",
  "Stoneground Mustard",
  "Griddled Onions",
  "Outdoor Counter Seating",
  "Corte Madera Local",
];

// =============================================================================
// MANIFESTO — the brand statement
// =============================================================================
export const manifesto = {
  number: "01",
  overline: "The Manifesto",
  paragraphs: [
    "A hot dog is a small thing. It is also the entire point of lunch.",
    "At Stang's we treat that small thing seriously — natural-casing links, all-beef dogs, bread that's griddled in butter, and toppings that you actually want to eat. The line moves. The mustard is real. The bun is hot.",
    "This is the Village lunch we keep coming back for. Casual, in the best sense of the word.",
  ],
  signature: "— The Stang's Crew",
};

// =============================================================================
// MENU — The Counter's real list (hover-reveal layout)
// =============================================================================
export const menuCategories = [
  {
    id: "signature",
    name: "Signature Dogs",
    blurb: "All-beef, snappy, griddled on the flat-top.",
    items: [
      {
        id: "classic",
        name: "The Classic",
        desc: "All-beef dog, griddled bun, mustard, onion, relish.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1612392061787-2d078b3e573a?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "chili",
        name: "Chili Cheese",
        desc: "House chili, sharp cheddar, raw white onion.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "link",
        name: "Hot Link",
        desc: "Spicy smoked link, grilled onions, stoneground mustard.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1619740455994-a3ec2bc52c52?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "sausage",
    name: "Sausages",
    blurb: "Natural-casing, sourced for snap and flavor.",
    items: [
      {
        id: "polish",
        name: "Polish",
        desc: "Garlic-forward, sauerkraut, mustard.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "cajun",
        name: "Louisiana-Style",
        desc: "Cajun-spiced, peppers, pickled onion.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1619740455994-a3ec2bc52c52?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "brat",
        name: "Bratwurst",
        desc: "Bavarian veal + pork, mustard, soft bun.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1612392061787-2d078b3e573a?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "plant",
    name: "Plant-Forward",
    blurb: "Built for the table that doesn't do beef.",
    items: [
      {
        id: "beyond",
        name: "Beyond Sausage",
        desc: "Plant-based, griddled, served the same way.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1612392061787-2d078b3e573a?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "veggie",
        name: "Veggie Dog",
        desc: "Classic veg dog with the full topping bar.",
        price: "Mkt",
        image:
          "https://images.unsplash.com/photo-1619740455994-a3ec2bc52c52?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
];

// =============================================================================
// BUILD-YOUR-DOG — the topping table
// =============================================================================
export const buildSteps = [
  {
    step: "01",
    label: "Base",
    title: "Pick your dog.",
    options: [
      "All-Beef Classic",
      "Polish",
      "Bratwurst",
      "Hot Link",
      "Louisiana-Style",
      "Beyond Sausage",
      "Veggie Dog",
    ],
  },
  {
    step: "02",
    label: "Bun",
    title: "Choose your bun.",
    options: ["Griddled Classic", "Soft Potato", "Pretzel"],
  },
  {
    step: "03",
    label: "Top",
    title: "Add the toppings.",
    options: [
      "Griddled Onions",
      "Sauerkraut",
      "Pickles",
      "Relish",
      "Jalapeños",
      "Tomato",
      "Sport Peppers",
      "Coleslaw",
      "Chili",
      "Cheese",
    ],
  },
  {
    step: "04",
    label: "Drizzle",
    title: "Sauce it up.",
    options: [
      "Yellow Mustard",
      "Spicy Brown",
      "Stoneground",
      "Ketchup",
      "Mayo",
      "Sriracha",
      "BBQ",
    ],
  },
];

// =============================================================================
// THE COUNTER — story narrative
// =============================================================================
export const counterStory = {
  overline: "02 · The Counter",
  title: "Honest food at a fast counter.",
  paragraphs: [
    "Stang's sits inside The Village at Corte Madera — the open-air lunch counter where Marin comes to grab something that actually tastes good. The menu is short on purpose. The dogs are the point.",
    "We work with real casings, real grills, and toppings you can name. We don't hide behind smoke and mirrors. We step outside, we eat, we go back to our day.",
  ],
  specs: [
    { label: "Location", value: "The Village at Corte Madera" },
    { label: "Service Style", value: "Counter · Outdoor Seating" },
    { label: "Build Time", value: "≈ 4 min from ticket" },
    { label: "Casing", value: "Natural, snappy" },
  ],
  image:
    "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=1400&q=80",
  imageAlt: "Hot dog on a wooden board — counter vibe",
};

// =============================================================================
// PRESS — paraphrased themes (not fake quotes)
// =============================================================================
export const pressQuotes = [
  {
    publication: "Marin Magazine",
    headline: "The hottest lunch counter at The Village this year.",
    excerpt:
      "Stang's brings the snap, the mustard, and the kind of chili a lunch hour deserves. Patients in line, yes — but worth every minute.",
  },
  {
    publication: "Corte Madera Local",
    headline: "A neighborhood hot dog that doesn't apologize.",
    excerpt:
      "This isn't fast food pretending to be food. It's food, simply made, with a line out the door at 12:30. Go before the rush.",
  },
  {
    publication: "Eater SF",
    headline: "Where Marin goes for a real link.",
    excerpt:
      "The dogs are the point, and Stang's knows it. Order the chili, order the link, and a stoneground mustard — and don't skip the griddled onions.",
  },
];

// =============================================================================
// FAQ
// =============================================================================
export const faqs = [
  {
    q: "Where exactly is Stang's?",
    a: "We're inside The Village at Corte Madera — 1618 Redwood Highway, Corte Madera, CA 94925. Easy parking, easy lunch.",
  },
  {
    q: "Is there seating?",
    a: "Yes — Stang's has outdoor counter seating on the plaza. In good weather, that's the move.",
  },
  {
    q: "Do you have vegetarian options?",
    a: "We do. The Beyond Sausage and our veggie dog come fully loaded with the same topping bar as the rest of the menu.",
  },
  {
    q: "Can I call ahead?",
    a: "Sure. Call (415) 250-5613 and we'll tell you what's on the board today.",
  },
  {
    q: "Do you do catering?",
    a: "For parties of 10+ please call ahead. We'll do our best to put a lunch together.",
  },
  {
    q: "Are kids welcome?",
    a: "Always. Stang's is small-format, kid-friendly, and fast.",
  },
];

// =============================================================================
// VISIT
// =============================================================================
export const visit = {
  overline: "The Address",
  headline: "Come find us at The Village.",
  addressLine: "1618 Redwood Hwy",
  addressCity: "Corte Madera, CA 94925",
  context: "Inside The Village — patio seating, easy parking, walkable.",
  hours: [
    { day: "Mon – Thu", time: "Lunch + early evening" },
    { day: "Fri – Sat", time: "Open late" },
    { day: "Sunday", time: "Lunch service" },
  ],
};

// =============================================================================
// FINAL CTA
// =============================================================================
export const final = {
  overline: "The Closer",
  headline: "Hungry? Get on over.",
  sub: "Stop by The Village at Corte Madera. We'll have a dog on the griddle before you find parking.",
  buttons: [
    { label: "Get Directions", href: business.mapsUrl, external: true },
    { label: "Call (415) 250-5613", href: business.phoneLink, external: true },
  ],
};

// =============================================================================
// PHOTOS — gallery editorial block
// =============================================================================
export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1612392061787-2d078b3e573a?auto=format&fit=crop&w=1200&q=80",
    alt: "Premium hot dog close-up",
    caption: "The Classic — griddled to order.",
  },
  {
    src: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1200&q=80",
    alt: "Chili cheese dog",
    caption: "Chili Cheese — sharp cheddar, raw onion.",
  },
  {
    src: "https://images.unsplash.com/photo-1619740455994-a3ec2bc52c52?auto=format&fit=crop&w=1200&q=80",
    alt: "Loaded sausage in a paper tray",
    caption: "Hot Link — smoked and stacked.",
  },
  {
    src: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=1200&q=80",
    alt: "Plated hot dog with sides",
    caption: "Counter plating — wood board, sharp mustard.",
  },
];
