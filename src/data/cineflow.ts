export type ServiceCategory =
  | "Video Editing"
  | "Website Development"
  | "Thumbnail Design"
  | "Social Media Management";

export interface ServiceItem {
  id: string;
  number: string;
  title: ServiceCategory;
  shortTag: string;
  description: string;
  deliverables: string[];
  iconName: "film" | "globe" | "image" | "share";
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ServiceCategory;
  label: "Concept Project";
  format: string;
  summary: string;
  creativeDirection: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: string;
  title: "Discover" | "Strategize" | "Create" | "Deliver";
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: "CineFlow",
  tagline: "Your Vision. Our Edit.",
  email: "Cineflowstudio01@gmail.com",
  whatsappDisplay: "+91 7977824229",
  whatsappUrl: "https://wa.me/917977824229",
  instagramHandle: "@cineflow.agency",
  instagramUrl: "https://www.instagram.com/cineflow.agency/",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "video-editing",
    number: "01",
    title: "Video Editing",
    shortTag: "Narrative & Post-Production",
    description:
      "Precision pacing, cinema-grade colour, and sculpted sound design crafted to hold attention from the first frame to the final cut.",
    deliverables: [
      "YouTube long-form editing",
      "Shorts and Reels",
      "Promotional and advertisement videos",
      "Cinematic editing",
      "Colour grading and sound design",
    ],
    iconName: "film",
  },
  {
    id: "website-development",
    number: "02",
    title: "Website Development",
    shortTag: "Digital Architecture & Code",
    description:
      "Fast, responsive, editorial-grade websites and custom web applications engineered to convert visitors into enquiries.",
    deliverables: [
      "Business websites",
      "Landing pages",
      "Portfolio websites",
      "E-commerce websites",
      "Custom web applications",
    ],
    iconName: "globe",
  },
  {
    id: "thumbnail-design",
    number: "03",
    title: "Thumbnail Design",
    shortTag: "Visual Hooks & Creatives",
    description:
      "High-contrast, composition-driven visuals designed to earn the click and keep your brand unmistakable across feeds.",
    deliverables: [
      "YouTube thumbnails",
      "Social media graphics",
      "Promotional creatives",
      "Advertisement creatives",
      "Branded visual designs",
    ],
    iconName: "image",
  },
  {
    id: "social-media-management",
    number: "04",
    title: "Social Media Management",
    shortTag: "Presence & Consistency",
    description:
      "End-to-end editorial planning, cohesive publishing, and structured reporting so your brand shows up with intent every week.",
    deliverables: [
      "Social media strategy",
      "Content planning",
      "Content scheduling",
      "Account management",
      "Performance tracking and reporting",
    ],
    iconName: "share",
  },
];

export const PORTFOLIO_CATEGORIES: Array<"All Projects" | ServiceCategory> = [
  "All Projects",
  "Video Editing",
  "Website Development",
  "Thumbnail Design",
  "Social Media Management",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // Video Editing (3)
  {
    id: "ve-monolith-doc",
    title: "Monolith: Brutalist Spaces",
    category: "Video Editing",
    label: "Concept Project",
    format: "YouTube Long-Form Documentary",
    summary:
      "An architectural video essay concept exploring quiet concrete spaces through deliberate pacing, archival soundscapes, and film-inspired colour grading.",
    creativeDirection:
      "Warm ivory highlights paired with deep charcoal shadows, measured J-cuts, and ambient spatial foley to sustain viewer immersion.",
    deliverables: [
      "22-minute narrative edit",
      "Custom LUT & colour grade",
      "Sound design & dialogue mix",
    ],
    image: "/images/portfolio-video-1.svg",
    imageAlt:
      "Concept project still showing sunlit brutalist gallery interior in warm ivory and muted gold colour grading",
  },
  {
    id: "ve-santal-noir-reels",
    title: "Santal Noir Fragrance Launch",
    category: "Video Editing",
    label: "Concept Project",
    format: "Shorts & Reels Campaign",
    summary:
      "A vertical short-form launch sequence concept built for luxury fragrance storytelling with rhythmic percussive cuts and tactile macro transitions.",
    creativeDirection:
      "9:16 editorial framing, beat-synced speed ramps, and restrained gold-toned highlights tailored for social feeds.",
    deliverables: [
      "3 vertical Reels cuts",
      "Sound-reactive pacing",
      "Clean motion title cards",
    ],
    image: "/images/portfolio-video-2.svg",
    imageAlt:
      "Concept project still of a sculptural glass perfume bottle lit in warm ivory and muted gold on dark slate",
  },
  {
    id: "ve-chronos-film",
    title: "Atelier Chronos — Craft Film",
    category: "Video Editing",
    label: "Concept Project",
    format: "Promotional & Advertisement Video",
    summary:
      "A 45-second commercial spot concept highlighting mechanical watchmaking through macro cinematography, subtle foley, and understated typography.",
    creativeDirection:
      "Chiaroscuro lighting, unhurried macro reveals, and crisp mechanical sound design without visual clutter.",
    deliverables: [
      "45s hero commercial cut",
      "15s paid social cutdown",
      "Cinema colour & audio master",
    ],
    image: "/images/portfolio-video-3.svg",
    imageAlt:
      "Concept project macro film still of a matte black mechanical timepiece on warm ivory linen",
  },

  // Website Development (3)
  {
    id: "wd-kuro-architecture",
    title: "Kuro & Partners Studio",
    category: "Website Development",
    label: "Concept Project",
    format: "Portfolio & Business Website",
    summary:
      "A minimalist architectural practice website concept featuring asymmetric editorial grids, smooth scroll transitions, and rapid image delivery.",
    creativeDirection:
      "Pure black and warm ivory surfaces with refined serif headlines, generous negative space, and effortless project filtering.",
    deliverables: [
      "Responsive Next.js architecture",
      "Interactive project archive",
      "Enquiry flow integration",
    ],
    image: "/images/portfolio-web-1.svg",
    imageAlt:
      "Concept project laptop mockup displaying a minimalist architecture portfolio website in black and warm ivory",
  },
  {
    id: "wd-atelier-botanica",
    title: "Atelier Botanica Storefront",
    category: "Website Development",
    label: "Concept Project",
    format: "E-Commerce Website",
    summary:
      "A luxury skincare e-commerce concept designed around tactile product storytelling, friction-free cart drawers, and mobile-first checkout clarity.",
    creativeDirection:
      "Warm ivory canvas, editorial lookbook sections, and clean product specification drawers.",
    deliverables: [
      "Custom storefront UI",
      "Collection & variant filtering",
      "Mobile-optimized checkout UX",
    ],
    image: "/images/portfolio-web-2.svg",
    imageAlt:
      "Concept project editorial e-commerce storefront mockup in warm ivory and charcoal tones",
  },
  {
    id: "wd-verve-platform",
    title: "Verve AI Workspace",
    category: "Website Development",
    label: "Concept Project",
    format: "Landing Page & Web App",
    summary:
      "A conversion-focused SaaS landing page and interactive product showcase concept built for an early-stage creative technology startup.",
    creativeDirection:
      "Charcoal surfaces, structured feature matrices, and subtle muted gold state indicators for instant clarity.",
    deliverables: [
      "High-converting landing page",
      "Interactive product preview",
      "Accessible lead capture form",
    ],
    image: "/images/portfolio-web-3.svg",
    imageAlt:
      "Concept project SaaS landing page and web application interface mockup in dark charcoal and muted gold",
  },

  // Thumbnail Design (3)
  {
    id: "td-silent-studio",
    title: "Inside the Silent Studio",
    category: "Thumbnail Design",
    label: "Concept Project",
    format: "YouTube Thumbnail",
    summary:
      "A documentary-style YouTube thumbnail concept crafted to communicate intrigue at mobile scale using three clear visual focal points.",
    creativeDirection:
      "Dramatic key-light portrait separation, restrained two-word curiosity hook, and balanced negative space.",
    deliverables: [
      "1280×720 master artwork",
      "A/B composition variant",
      "Mobile feed legibility check",
    ],
    image: "/images/portfolio-thumb-1.svg",
    imageAlt:
      "Concept project YouTube thumbnail design featuring dramatic studio portrait lighting and editorial framing",
  },
  {
    id: "td-cinema-rig",
    title: "Minimal Cinema Rig Breakdown",
    category: "Thumbnail Design",
    label: "Concept Project",
    format: "YouTube Thumbnail",
    summary:
      "A creator gear-review thumbnail concept pairing crisp hardware isolation with clean callout hierarchy for instant feed recognition.",
    creativeDirection:
      "Matte charcoal backdrop, warm rim lighting on the camera body, and minimal muted gold framing.",
    deliverables: [
      "High-contrast hero thumbnail",
      "Channel-consistent badge system",
      "Layered source template",
    ],
    image: "/images/portfolio-thumb-2.svg",
    imageAlt:
      "Concept project creator gear review thumbnail aesthetic with matte cinema camera and warm gold rim light",
  },
  {
    id: "td-founder-series",
    title: "Founder Briefing — Ad Suite",
    category: "Thumbnail Design",
    label: "Concept Project",
    format: "Promotional & Ad Creative",
    summary:
      "A multi-format promotional creative concept for an executive podcast and paid acquisition campaign across LinkedIn, Instagram, and YouTube.",
    creativeDirection:
      "Editorial magazine typography, monochrome portraiture, and sharp muted gold rules that stand apart from noisy ad feeds.",
    deliverables: [
      "16:9, 1:1 & 4:5 ad creatives",
      "Branded visual lockups",
      "Typography hierarchy system",
    ],
    image: "/images/portfolio-thumb-3.svg",
    imageAlt:
      "Concept project promotional creative suite in luxury minimalist black, ivory, and muted gold",
  },

  // Social Media Management (3)
  {
    id: "sm-maison-grid",
    title: "Maison Solis — Visual Grid",
    category: "Social Media Management",
    label: "Concept Project",
    format: "Social Strategy & Grid Direction",
    summary:
      "A cohesive Instagram grid and carousel storytelling concept designed to give a boutique hospitality brand an unmistakable editorial rhythm.",
    creativeDirection:
      "Alternating architectural photography, typographic quote cards, and warm ivory carousel templates.",
    deliverables: [
      "Monthly content pillars",
      "9-grid visual cohesion system",
      "Carousel & story templates",
    ],
    image: "/images/portfolio-social-1.svg",
    imageAlt:
      "Concept project Instagram grid and carousel layout mockup in warm ivory and charcoal",
  },
  {
    id: "sm-vela-calendar",
    title: "Vela Objects — Launch Cadence",
    category: "Social Media Management",
    label: "Concept Project",
    format: "Content Planning & Scheduling",
    summary:
      "A structured 30-day content planning and publishing workflow concept coordinating Reels, static essays, and product launch teasers.",
    creativeDirection:
      "Clear weekly narrative arcs balancing educational posts, behind-the-scenes craft, and product spotlights.",
    deliverables: [
      "30-day editorial calendar",
      "Caption & hook copywriting",
      "Scheduled multi-format queue",
    ],
    image: "/images/portfolio-social-2.svg",
    imageAlt:
      "Concept project content calendar and brand campaign visual system mockup",
  },
  {
    id: "sm-exec-presence",
    title: "Executive Brand Briefing",
    category: "Social Media Management",
    label: "Concept Project",
    format: "Account Management & Reporting",
    summary:
      "An executive personal-brand management concept combining consistent weekly publishing with clear, jargon-free monthly performance reporting.",
    creativeDirection:
      "Minimalist insight cards, active community stewardship, and structured monthly review decks.",
    deliverables: [
      "Weekly publishing & curation",
      "Audience engagement workflow",
      "Monthly performance report",
    ],
    image: "/images/portfolio-social-3.svg",
    imageAlt:
      "Concept project executive social brand visual suite and performance report layout mockup",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Creative Approach",
    description:
      "Every frame, layout, and visual hook is designed with editorial restraint so your brand feels intentional rather than templated.",
  },
  {
    number: "02",
    title: "Attention to Detail",
    description:
      "From frame-accurate sound design to accessible typography and responsive spacing, we refine the details audiences feel immediately.",
  },
  {
    number: "03",
    title: "Reliable Communication",
    description:
      "Clear checkpoints, direct WhatsApp and email access, and transparent updates keep every project moving without guesswork.",
  },
  {
    number: "04",
    title: "Goal-Aligned Solutions",
    description:
      "We tailor deliverables to your actual business stage—whether you are a solo creator scaling output or a brand launching a flagship site.",
  },
  {
    number: "05",
    title: "Unified Under One Agency",
    description:
      "Video editing, web development, thumbnail design, and social media management work together seamlessly under one creative roof.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We learn about your brand, audience, references, and objectives so every creative decision starts from context.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "We define the scope, visual direction, technical architecture, and production plan tailored to your goals.",
  },
  {
    step: "03",
    title: "Create",
    description:
      "Our team executes the edit, build, or design system with disciplined craft and clear milestone previews.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "We refine through structured feedback, run final quality checks, and hand over production-ready assets.",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-services",
    question: "What services does CineFlow offer?",
    answer:
      "CineFlow specializes in four core disciplines: Video Editing (YouTube long-form, Shorts & Reels, promotional videos, colour grading, and sound design), Website Development (business sites, landing pages, portfolios, e-commerce, and custom web apps), Thumbnail Design (YouTube thumbnails, social graphics, and ad creatives), and Social Media Management (strategy, planning, scheduling, account management, and reporting).",
  },
  {
    id: "faq-start",
    question: "How can I start a project?",
    answer:
      "You can submit the enquiry form below with your project details, or message us directly on WhatsApp at +91 7977824229. We review your brief and follow up to align on scope, direction, and next steps.",
  },
  {
    id: "faq-pricing",
    question: "How does your pricing work?",
    answer:
      "Pricing is scoped per project or monthly retainer based on deliverables, complexity, and turnaround requirements. Share your target service and budget range in the enquiry form and we will prepare a clear, tailored proposal.",
  },
  {
    id: "faq-custom",
    question: "Can I request a custom package?",
    answer:
      "Yes. Many creators and businesses combine services—such as pairing long-form video editing with thumbnail design, or launching a new website alongside social media management. We build custom packages around what you actually need.",
  },
  {
    id: "faq-revisions",
    question: "How do revisions work?",
    answer:
      "Every project includes structured review rounds where you can share consolidated feedback on pacing, visuals, or copy. We agree on the revision scope upfront so the process stays smooth and predictable.",
  },
  {
    id: "faq-timeline",
    question: "How long does a project take?",
    answer:
      "Timelines depend on the service and scope—a thumbnail set or short-form edit moves much faster than a custom web application or multi-page website. Once we review your brief, we share a realistic schedule before work begins.",
  },
];
