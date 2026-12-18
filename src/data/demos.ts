export type Demo = {
  slug: string;
  industry: string;
  brand: string;
  city: string;
  country: string;
  summary: string;
  tier: "Signature" | "Essential";
  tags: string[];
  sections: string[];
  palette: string[];
  fonts: string;
  /** Unsplash id used for cards until real screenshots exist */
  image: string;
  imageAlt: string;
  /**
   * Set for demos hosted as their own website. /demos/<slug> shows that site full-screen inside this one,
   * so the demo bar (Exit demo, other demos, WhatsApp) stays available.
   */
  embedUrl?: string;
  /** A real website built for a real person (not a fictional demo). Shown first and labelled "Real website". */
  real?: boolean;
};

export const demos: Demo[] = [
  {
    slug: "commonplace-book",
    industry: "personal-brands",
    brand: "The Commonplace Book",
    city: "Indore",
    country: "India",
    summary: "A real, live poetry and stories site built for published poet Vandana Basnet, with falling pressed petals, a hand-drawn ink title, a 3D bookshelf of her writing and a private writing desk she posts from.",
    tier: "Signature",
    tags: ["3D bookshelf", "Private writing desk", "Dark mode"],
    sections: ["Petal hero", "What I write", "Bookshelf", "Published book", "Featured pieces", "Journal postcards", "About", "Contact"],
    palette: ["#E8DDF0", "#F7DCCB", "#2A2A4A", "#FBF6EF"],
    fonts: "Dancing Script & Courier Prime",
    image: "/previews/commonplace-book.jpg",
    imageAlt: "The Commonplace Book poetry site with a lavender and peach hero and falling petals",
    embedUrl: "https://thecommonplacebook.in/",
    real: true,
  },
  {
    slug: "restaurant",
    industry: "restaurants",
    brand: "Tamarind & Smoke",
    city: "Indore",
    country: "India",
    summary: "A modern Indian grill, café and delivery kitchen with a cinematic video hero, tabbed menu and WhatsApp ordering cart.",
    tier: "Signature",
    tags: ["4K video hero", "WhatsApp cart", "Table booking"],
    sections: ["Video hero", "Signature dishes", "Tabbed menu", "Order cart", "Gallery", "Reviews", "Reservations", "Location & hours"],
    palette: ["#12372A", "#E3A21A", "#B3261E", "#FFFFFF"],
    fonts: "Playfair Display SC & Karla",
    image: "1585937421612-70a008356fbe",
    imageAlt: "Curry dishes served in copper bowls",
  },
  {
    slug: "salon",
    industry: "salons",
    brand: "Velvet Rooms",
    city: "Indore",
    country: "India",
    summary: "A soft, rounded beauty studio site with tabbed prices, offers, team profiles and a 3-step booking flow.",
    tier: "Essential",
    tags: ["3-step booking", "Price tabs", "Offers"],
    sections: ["Hero", "Offers", "Services & prices", "Team", "Gallery", "Booking", "Reviews", "Location"],
    palette: ["#FDF2F8", "#831843", "#BE185D", "#6D4FC2"],
    fonts: "Marcellus & DM Sans",
    image: "1633681926022-84c23e8cb2d6",
    imageAlt: "Salon interior with mirrors and black chairs",
  },
  {
    slug: "brightloop",
    industry: "agencies",
    brand: "Brightloop",
    city: "Indore",
    country: "India",
    summary: "A social media and creative agency site with animated phone mockups, a swipeable reels strip, services, a 3-step process and a discovery-call booking flow.",
    tier: "Signature",
    tags: ["Animated reels hero", "Swipeable reels", "Discovery call"],
    sections: ["Phone mockup hero", "Recent reels", "How it works", "Services", "Results", "Testimonials", "FAQ", "Book a call"],
    palette: ["#140B0F", "#E8CF8B", "#E8467C", "#F5EFE9"],
    fonts: "Syne & Manrope",
    image: "/previews/brightloop.jpg",
    imageAlt: "Brightloop social media agency site with two phone mockups",
    embedUrl: "https://creativewebsite-ten.vercel.app/",
  },
  {
    slug: "home-services",
    industry: "home-services",
    brand: "FixRight Home Services",
    city: "Indore",
    country: "India",
    summary: "A fast, conversion-first home services site with a PIN code checker, upfront prices and a quote form.",
    tier: "Essential",
    tags: ["PIN code checker", "Sticky call bar", "Quote form"],
    sections: ["Hero + coverage checker", "Services", "How it works", "Trust", "Coverage areas", "Pricing", "Reviews", "Quote form", "Contact"],
    palette: ["#1E40AF", "#C2410C", "#EFF6FF", "#0F172A"],
    fonts: "Barlow Condensed & Barlow",
    image: "1676210134188-4c05dd172f89",
    imageAlt: "Plumber fixing a pipe",
  },
  {
    slug: "dental",
    industry: "clinics",
    brand: "Pearl & Pine Dental",
    city: "Bhopal",
    country: "India",
    summary: "A calm, premium dental clinic with treatment prices, dentist profiles and a real appointment scheduler with live time slots.",
    tier: "Essential",
    tags: ["Appointment scheduler", "Dentist profiles", "Treatment prices"],
    sections: ["Hero", "Treatments & fees", "Book an appointment", "Our dentists", "Why patients stay", "Insurance & payment", "Contact & hours", "FAQ"],
    palette: ["#1F4D45", "#3BA58B", "#F2F7F6", "#0B1F1C"],
    fonts: "Newsreader & Lexend",
    image: "1489278353717-f64c6ee8a4d2",
    imageAlt: "A woman smiling",
  },
  {
    slug: "coaching",
    industry: "coaching",
    brand: "Apex Academy",
    city: "Kota",
    country: "India",
    summary: "A bold Swiss-style coaching institute site with course filters, batch timetable, faculty and admission enquiries.",
    tier: "Essential",
    tags: ["Course filters", "Timetable", "Admission form"],
    sections: ["Hero", "Courses", "Timetable", "Faculty", "Results", "Testimonials", "Admission steps", "Enquiry", "FAQ"],
    palette: ["#1C1917", "#D97706", "#FFFFFF", "#15803D"],
    fonts: "Outfit & Work Sans",
    image: "1509062522246-3755977927d7",
    imageAlt: "Students attentive in a classroom",
  },
  {
    slug: "real-estate",
    industry: "real-estate",
    brand: "Harbourline Estates",
    city: "Kochi",
    country: "India",
    summary: "A residential developer site with a drone video hero, 3D floor picker, filterable listings and EMI calculator.",
    tier: "Signature",
    tags: ["Drone video", "3D floor picker", "EMI calculator"],
    sections: ["Video hero + search", "Featured projects", "3D floor picker", "Listings", "Floor plans", "Amenities", "Gallery", "EMI calculator", "Site visit"],
    palette: ["#0B2540", "#0F766E", "#E6F4F1", "#FFFFFF"],
    fonts: "Cinzel & Manrope",
    image: "1545324418-cc1a3fa10c00",
    imageAlt: "Modern apartment tower against the sky",
  },
  {
    slug: "interior",
    industry: "interiors",
    brand: "Studio Neem",
    city: "Pune",
    country: "India",
    summary: "A calm, minimal interior and architecture practice with project case studies and a before/after slider.",
    tier: "Essential",
    tags: ["Before/after slider", "Project modals", "Consultation booking"],
    sections: ["Statement hero", "Projects", "Services", "Design process", "Materials", "Consultation"],
    palette: ["#FFFFFF", "#171717", "#E7E5E1", "#5B6B3A"],
    fonts: "Josefin Sans & Lora",
    image: "1724582586529-62622e50c0b3",
    imageAlt: "Minimal living room with soft daylight",
  },
  {
    slug: "photography",
    industry: "photographers",
    brand: "Kohl & Gold Studio",
    city: "Jaipur",
    country: "India",
    summary: "A dark, image-led wedding studio site with a 4K showreel, filterable portfolio and package enquiries.",
    tier: "Signature",
    tags: ["4K showreel", "Portfolio lightbox", "Packages"],
    sections: ["Showreel hero", "About", "Portfolio", "Featured story", "Packages", "Process", "Testimonials", "Enquiry"],
    palette: ["#121212", "#F2EFEA", "#C9A3A0", "#8A8580"],
    fonts: "Cormorant Infant & Jost",
    image: "1722952934708-749c22eb2e58",
    imageAlt: "Bride and groom portrait with warm lights",
  },
  {
    slug: "fashion",
    industry: "fashion",
    brand: "Maison Ira",
    city: "Delhi",
    country: "India",
    summary: "An editorial womenswear label with a video lookbook, horizontal scroll collection, quick view and WhatsApp checkout.",
    tier: "Signature",
    tags: ["Video lookbook", "Quick view", "Bag checkout"],
    sections: ["Video hero", "Collections", "Horizontal lookbook", "New arrivals", "Quick view", "Shopping bag", "Brand story", "Newsletter"],
    palette: ["#FFFFFF", "#0A0A0A", "#BE185D", "#FCE7F3"],
    fonts: "Bodoni Moda & Archivo",
    image: "1727430228383-aa1fb59db8bf",
    imageAlt: "Model in a silk saree with gold jewellery",
  },
  {
    slug: "furniture",
    industry: "furniture",
    brand: "Woodgrain & Co.",
    city: "Jodhpur",
    country: "India",
    summary: "A solid-wood furniture maker with a live 3D chair configurator, workshop film, catalogue and quote list.",
    tier: "Signature",
    tags: ["3D configurator", "Workshop film", "Quote list"],
    sections: ["Hero", "3D configurator", "Collections", "Catalogue", "Quote list", "Room inspiration", "Craft film", "Catalogue download", "Showroom"],
    palette: ["#F5F5F4", "#1C1917", "#6B4226", "#A3B18A"],
    fonts: "Fraunces & Nunito Sans",
    image: "1658211312038-4293c7bdd37e",
    imageAlt: "Wooden lounge chair in a dim room",
  },
  {
    slug: "manufacturer",
    industry: "manufacturing",
    brand: "Forgeline Industries",
    city: "Ludhiana",
    country: "India",
    summary: "A B2B fastener manufacturer with a 3D exploded part viewer, searchable spec catalogue and bulk enquiry form.",
    tier: "Signature",
    tags: ["3D part viewer", "Spec catalogue", "Bulk enquiry"],
    sections: ["Hero", "Company profile", "3D part viewer", "Catalogue", "Capabilities", "Certifications", "Quality process", "Export", "Bulk enquiry"],
    palette: ["#0F172A", "#334155", "#0369A1", "#FACC15"],
    fonts: "Plus Jakarta Sans & IBM Plex Mono",
    image: "1717386255773-1e3037c81788",
    imageAlt: "Industrial machinery inside a factory",
  },
  {
    slug: "portfolio",
    industry: "personal-brands",
    brand: "Kai Varma",
    city: "Bengaluru",
    country: "India",
    summary: "A futuristic creative-developer portfolio with an interactive 3D scene, cursor-reactive objects, tilt cards and bold transitions.",
    tier: "Signature",
    tags: ["Interactive 3D hero", "Tilt project cards", "Scroll transitions"],
    sections: ["3D hero", "Marquee", "Selected work", "3D skills orbit", "Timeline", "Contact"],
    palette: ["#07070B", "#8B5CF6", "#22D3EE", "#F472B6"],
    fonts: "Unbounded & Sora",
    image: "/previews/portfolio.jpg",
    imageAlt: "Kai Varma portfolio with glowing 3D shapes",
  },
  {
    slug: "energy-drink",
    industry: "beverages",
    brand: "FIZZBOLT Energy",
    city: "Mumbai",
    country: "India",
    summary: "A loud, funky energy drink launch site with a 3D can you can spin, flavour switching, floating ingredients and pack ordering.",
    tier: "Signature",
    tags: ["3D can", "Flavour switcher", "Floating ingredients"],
    sections: ["3D can hero", "Flavours", "Scroll-spin can", "Ingredients", "Order packs", "Stockists"],
    palette: ["#FF5A1F", "#FFD400", "#7C3AED", "#00C2A8"],
    fonts: "Bungee & Familjen Grotesk",
    image: "/previews/energy-drink.jpg",
    imageAlt: "FIZZBOLT energy drink can floating with fruit",
  },
];

/** Real screenshot of the demo, captured with Playwright (see docs/ASSETS.md). */
/** WebP screenshot (JPEG originals are kept alongside for social images). */
export const demoPreview = (slug: string) => `/previews/${slug}.webp`;

/**
 * Demos that are no longer listed anywhere, but whose pages still exist under /demos/<slug>
 * (so old links keep working). Hotwire Studio was replaced by Brightloop in October 2026.
 */
const retiredDemos: Demo[] = [
  {
    slug: "agency",
    industry: "agencies",
    brand: "Hotwire Studio",
    city: "Indore",
    country: "India",
    summary: "A multi-page creative and marketing agency site with a cursor-reactive 3D hero, filterable case studies, team, journal and a full project brief form.",
    tier: "Signature",
    tags: ["Interactive 3D hero", "Case studies", "Brief form"],
    sections: ["3D hero", "Services", "Work + case studies", "About", "Team", "Journal + articles", "Project brief", "Contact"],
    palette: ["#000000", "#FF2E93", "#D8FF3C", "#F5F1F3"],
    fonts: "Anybody & Schibsted Grotesk",
    image: "/previews/agency.jpg",
    imageAlt: "Hotwire Studio agency site with a glowing pink 3D wire",
  },
];

export const demoBySlug = (slug: string) => demos.find((d) => d.slug === slug) ?? retiredDemos.find((d) => d.slug === slug);

/** Where a demo card links. Every demo, embedded ones included, lives at /demos/<slug>. */
export const demoHref = (d: Demo) => `/demos/${d.slug}`;

/** Props for a link to a demo (kept as a helper so the link target can change in one place). */
export const demoLinkProps = (d: Demo) => ({ href: demoHref(d) });
export const demosForIndustry = (industry: string) => demos.filter((d) => d.industry === industry);
