export const siteConfig = {
  name: "Christine Waters",
  title: "Retail Consulting | Christine Waters",
  description:
    "Retail consulting specializing in product development, merchandising, sourcing, marketplace strategy and e-commerce growth.",
  url: "https://christinewaters.com",
  linkedInUrl: "#",
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
] as const;

export const hero = {
  headline: "Build Products That Sell. Scale Retail Businesses That Last.",
  copy: `Whether you're launching your first product, expanding into new retail channels, optimizing your e-commerce business, or building a marketplace strategy, Christine Waters brings 14+ years of hands-on experience helping brands grow.

Having worked with companies including Goop, TikTok Shop, Temu, Verishop, Forever 21, Casa Zuma and Neighborhood Goods, Christine combines strategic thinking with execution to help businesses move faster, reduce costly mistakes and build profitable retail operations.`,
  primaryCta: "Book Your Consultation",
  secondaryCta: "View Services",
  secondaryHref: "/services",
} as const;

export const trustBarBrands = [
  "Goop",
  "TikTok Shop",
  "Temu",
  "Forever 21",
  "Neighborhood Goods",
  "Casa Zuma",
  "Verishop",
] as const;

export const problem = {
  headline: "Great Products Don't Build Successful Retail Businesses.",
  copy: `Successful brands require much more than a beautiful product.

You need the right sourcing partners. The right pricing. The right merchandising. The right marketplace strategy. The right retail relationships.

That's where Christine comes in.`,
} as const;

export const services = [
  {
    slug: "product-development",
    title: "Product Development",
    summary: "Turn ideas into market-ready products.",
    items: [
      "Product concepting",
      "Product design direction",
      "Supplier sourcing",
      "Manufacturing",
      "Production oversight",
      "Packaging",
      "Launch planning",
    ],
  },
  {
    slug: "buying-merchandising",
    title: "Buying & Merchandising",
    summary: "Create collections customers actually buy.",
    items: [
      "Assortment planning",
      "Vendor selection",
      "Pricing strategy",
      "Promotional planning",
      "Retail merchandising",
      "Category optimization",
    ],
  },
  {
    slug: "marketplace-social-commerce",
    title: "Marketplace & Social Commerce",
    summary: "Grow on today's fastest retail platforms.",
    items: [
      "TikTok Shop",
      "TEMU",
      "Amazon",
      "Marketplace launch",
      "Creator commerce",
      "Live shopping",
      "Channel strategy",
    ],
  },
  {
    slug: "brand-partnerships",
    title: "Brand Partnerships",
    summary: "Create collaborations customers remember.",
    items: [
      "Strategic partnerships",
      "Co-branded collections",
      "Sponsorships",
      "Retail activations",
      "Events",
    ],
  },
  {
    slug: "ecommerce-diagnostics",
    title: "E-Commerce Diagnostics",
    summary: "Identify what's holding growth back.",
    items: [
      "Margins",
      "Operations",
      "Merchandising",
      "Conversion opportunities",
      "Product assortment",
      "Profitability",
    ],
  },
] as const;

export const whyChristine = {
  headline: "14+ Years Building Retail Businesses",
  copy: "Instead of generic consulting advice, clients receive practical guidance built from years inside high-growth consumer brands.",
  highlights: [
    "Product Development",
    "Buying & Merchandising",
    "Marketplace Growth",
    "Brand Partnerships",
    "Retail Activations",
    "Vendor Relationships",
    "E-commerce Operations",
  ],
} as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "Business goals and current challenges",
  },
  {
    step: "02",
    title: "Strategy",
    description: "Roadmap, opportunities, and timeline",
  },
  {
    step: "03",
    title: "Build",
    description: "Products, suppliers, marketplace, operations",
  },
  {
    step: "04",
    title: "Launch",
    description: "Go-to-market execution and activation",
  },
  {
    step: "05",
    title: "Scale",
    description: "Sustainable growth and optimization",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Placeholder for founder testimonial. Christine's strategic guidance helped us launch faster and with greater confidence.",
    author: "Founder Name",
    role: "Consumer Brand",
  },
  {
    quote:
      "Placeholder for brand leader testimonial. Her merchandising expertise transformed our assortment strategy.",
    author: "Brand Leader",
    role: "Retail Company",
  },
  {
    quote:
      "Placeholder for marketplace testimonial. Practical, hands-on support that delivered measurable results.",
    author: "E-Commerce Director",
    role: "Marketplace Brand",
  },
] as const;

export const pricing = [
  {
    title: "Fractional Retail Partner",
    price: "Starting at $4,000/month",
    description:
      "Ideal for growing brands requiring ongoing strategic support.",
    cta: "Apply to Work Together",
    featured: true,
  },
  {
    title: "Project Engagement",
    price: "$2,000–$6,000+",
    description:
      "Perfect for launches, sourcing projects, marketplace strategy or merchandising.",
    cta: "Apply to Work Together",
    featured: false,
  },
] as const;

export const about = {
  headline: "About Christine Waters",
  paragraphs: [
    "Christine Waters has spent over fourteen years helping consumer brands transform ideas into profitable products and scalable retail businesses.",
    "Her experience spans startups, global retailers and marketplace leaders, allowing her to bridge product development, merchandising, sourcing, partnerships and digital commerce.",
    "Today she partners directly with founders and leadership teams to help brands launch smarter, grow faster and build stronger retail businesses.",
  ],
} as const;

export const faq = [
  {
    question: "Who do you work with?",
    answer:
      "Early-stage founders, consumer brands, retailers and marketplace businesses.",
  },
  {
    question: "Can you help before we launch?",
    answer: "Yes.",
  },
  {
    question: "Can you help after launch?",
    answer: "Yes.",
  },
  {
    question: "Do you work remotely?",
    answer: "Yes.",
  },
] as const;

export const finalCta = {
  headline: "Ready to Build Your Next Growth Chapter?",
  copy: "Let's discuss your business, identify your biggest opportunities and build a roadmap for growth.",
  cta: "Schedule a Strategy Call",
} as const;

export const contact = {
  headline: "Let's Talk Growth",
  copy: "Book a strategy call to discuss your business goals, current challenges, and how Christine can help you build a profitable retail operation.",
} as const;

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  results: string[];
  gallery: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "casa-zuma",
    title: "Casa Zuma",
    summary:
      "Product development and launch strategy for a lifestyle brand entering competitive retail channels.",
    challenge:
      "Casa Zuma needed to translate a strong brand vision into a cohesive product assortment with reliable sourcing partners and a clear go-to-market plan.",
    approach:
      "Christine led product concepting, supplier evaluation, and launch sequencing—aligning design direction with margin targets and retail positioning.",
    results: [
      "Streamlined product development timeline",
      "Established vetted supplier relationships",
      "Launch-ready assortment with clear pricing strategy",
    ],
    gallery: [
      "/images/case-studies/casa-zuma/gallery-1.svg",
      "/images/case-studies/casa-zuma/gallery-2.svg",
      "/images/case-studies/casa-zuma/gallery-3.svg",
    ],
  },
  {
    slug: "goop",
    title: "Goop",
    summary:
      "Merchandising and assortment strategy for a premium wellness and lifestyle retailer.",
    challenge:
      "The brand required refined category planning and vendor partnerships to maintain premium positioning while scaling product offerings.",
    approach:
      "Christine optimized assortment architecture, vendor selection, and promotional planning to strengthen category performance across channels.",
    results: [
      "Improved category margin performance",
      "Stronger vendor partnership framework",
      "Enhanced promotional and merchandising strategy",
    ],
    gallery: [
      "/images/case-studies/goop/gallery-1.svg",
      "/images/case-studies/goop/gallery-2.svg",
      "/images/case-studies/goop/gallery-3.svg",
    ],
  },
  {
    slug: "verishop",
    title: "Verishop",
    summary:
      "Marketplace growth and brand curation for a premium e-commerce platform.",
    challenge:
      "Verishop needed to expand its curated brand portfolio while maintaining quality standards and strong conversion across categories.",
    approach:
      "Christine supported vendor onboarding, category optimization, and merchandising strategy to drive marketplace growth.",
    results: [
      "Expanded high-quality brand portfolio",
      "Optimized category conversion opportunities",
      "Strengthened marketplace merchandising playbook",
    ],
    gallery: [
      "/images/case-studies/verishop/gallery-1.svg",
      "/images/case-studies/verishop/gallery-2.svg",
      "/images/case-studies/verishop/gallery-3.svg",
    ],
  },
  {
    slug: "andpup",
    title: "ANDPUP",
    summary:
      "Brand partnership and product launch support for a consumer pet brand.",
    challenge:
      "ANDPUP sought to build memorable brand collaborations and a scalable product launch strategy in a competitive category.",
    approach:
      "Christine developed partnership opportunities, co-branded collection strategy, and retail activation plans to accelerate brand awareness.",
    results: [
      "Partnership roadmap with strategic collaborators",
      "Co-branded collection launch framework",
      "Retail activation plan for key channels",
    ],
    gallery: [
      "/images/case-studies/andpup/gallery-1.svg",
      "/images/case-studies/andpup/gallery-2.svg",
      "/images/case-studies/andpup/gallery-3.svg",
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
