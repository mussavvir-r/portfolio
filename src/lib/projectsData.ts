export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  tags: string[];
  gradient: string;
  category: string;
  image: string;
  images: string[];
  year: string;
  role: string;
  duration: string;
}

export const projects: Project[] = [
  {
    id: "fintrack",
    title: "Banking App",
    tagline: "Reimagining personal finance for the mobile generation",
    description:
      "A clean, intuitive mobile banking experience redesigned from scratch. Reduced user drop-off by 42% through streamlined onboarding and clear visual hierarchy.",
    challenge:
      "The original app had a 68% drop-off rate during onboarding due to cluttered screens, confusing navigation, and a lack of trust signals. Users found it difficult to understand their financial status at a glance.",
    solution:
      "We restructured the information architecture around three core user goals: check balance, send money, track spending. A progressive onboarding flow with inline micro-copy reduced cognitive load. A card-first dashboard gave instant financial clarity.",
    outcome:
      "42% reduction in onboarding drop-off. Average session time increased by 2.3 minutes. App Store rating improved from 3.1 to 4.7 stars within 60 days of launch.",
    tags: ["Mobile UI", "Fintech", "User Research", "Figma"],
    gradient: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    category: "Mobile",
    image: "/project_fintrack.png",
    images: ["/project_fintrack.png"],
    year: "2024",
    role: "Lead UI/UX Designer",
    duration: "4 months",
  },
  {
    id: "healo",
    title: "Health Platform",
    tagline: "Patient-centered care, beautifully designed",
    description:
      "Patient-centered health dashboard for monitoring vitals and scheduling appointments. Designed with accessibility-first principles for diverse user demographics.",
    challenge:
      "Healthcare apps are notoriously difficult to use, especially for elderly users. The client needed a platform that served patients aged 18–80 equally well, met WCAG 2.1 AA standards, and felt reassuring rather than clinical.",
    solution:
      "We ran contextual interviews with 24 patients across age groups. The result was a high-contrast, large-target-area interface with adjustable text sizing, a calm teal/indigo palette, and guided appointment booking that required zero prior tech experience.",
    outcome:
      "WCAG 2.1 AA compliance achieved. Appointment no-show rate dropped by 31%. Patient satisfaction score: 4.9/5 in post-launch surveys.",
    tags: ["Web App", "Healthcare", "Accessibility", "Prototyping"],
    gradient: "linear-gradient(135deg, #0891b2 0%, #7c3aed 100%)",
    category: "Web",
    image: "/project_healo.png",
    images: ["/project_healo.png"],
    year: "2024",
    role: "UI/UX Designer & Accessibility Lead",
    duration: "6 months",
  },
  {
    id: "orbit",
    title: "SaaS Dashboard",
    tagline: "200+ components. One unified design system.",
    description:
      "Analytics and project management dashboard for remote teams. Designed a comprehensive design system with 200+ reusable components.",
    challenge:
      "The engineering team had built features independently over 18 months, resulting in 4 different button styles, 3 table layouts, and zero component consistency. Product velocity was slowing due to constant design debt.",
    solution:
      "Audited the entire product, then built Orbit Design System from scratch in Figma — tokens, components, patterns, and documentation. Worked directly with engineers on a component library handoff, reducing design-to-dev time by 60%.",
    outcome:
      "200+ reusable components shipped. New feature design time reduced from 3 weeks to 4 days. Zero UI regression bugs in the first quarter post-launch.",
    tags: ["Dashboard", "SaaS", "Design System", "Data Viz"],
    gradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
    category: "Web",
    image: "/project_orbit.png",
    images: ["/project_orbit.png"],
    year: "2023",
    role: "Design Systems Lead",
    duration: "8 months",
  },
  {
    id: "leafy",
    title: "E-Commerce Platform",
    tagline: "Sustainable fashion, conversion-optimized",
    description:
      "Sustainable fashion marketplace with a focus on conversion optimization. A/B tested key flows to improve checkout completion by 38%.",
    challenge:
      "Leafy had strong brand values but a 74% cart abandonment rate. The checkout flow had 7 steps, poor mobile performance, and no trust signals at the payment stage — killing conversions at the final hurdle.",
    solution:
      "Redesigned checkout as a single-page flow with inline validation, guest checkout as default, and trust badges above the CTA. A/B tested 3 variants of the product page hero layout. Optimized image loading for mobile-first performance.",
    outcome:
      "38% improvement in checkout completion rate. Mobile conversion rate up 2.4×. Revenue increased by $180K in Q1 post-launch.",
    tags: ["E-Commerce", "Mobile", "A/B Testing", "UX Research"],
    gradient: "linear-gradient(135deg, #059669 0%, #7c3aed 100%)",
    category: "Mobile",
    image: "/project_leafy.png",
    images: ["/project_leafy.png"],
    year: "2024",
    role: "UX Designer & CRO Specialist",
    duration: "3 months",
  },
  {
    id: "novabrand",
    title: "Brand Identity",
    tagline: "A brand identity that scales with ambition",
    description:
      "Complete brand identity system including logo, color palette, typography, iconography, and brand guidelines for a tech startup.",
    challenge:
      "NovaTech was preparing for Series A and needed a brand that communicated trust, innovation, and accessibility to enterprise clients — while remaining distinctive in a crowded B2B SaaS space.",
    solution:
      "Created a full brand identity from scratch: a geometric logo system with primary and responsive variants, a curated amber-to-violet color palette, a dual-typeface typographic system, a custom icon library of 48 icons, and a 60-page brand guidelines document.",
    outcome:
      "Brand used in Series A pitch deck. Investor feedback highlighted brand professionalism as a key trust signal. Successfully raised $4.2M in seed funding.",
    tags: ["Branding", "Identity", "Illustration", "Guidelines"],
    gradient: "linear-gradient(135deg, #d97706 0%, #a855f7 100%)",
    category: "Branding",
    image: "/project_novabrand.png",
    images: ["/project_novabrand.png"],
    year: "2023",
    role: "Brand Designer",
    duration: "2 months",
  },
  {
    id: "pulse",
    title: "Social App",
    tagline: "Meaningful connections through thoughtful design",
    description:
      "Next-gen social networking app focused on meaningful connections. Designed micro-interactions and onboarding flows that drove 80% day-1 retention.",
    challenge:
      "Social apps live or die by first impressions. Pulse needed an onboarding experience that communicated the app's value within 90 seconds and got users to their first meaningful interaction before they could second-guess installing.",
    solution:
      "Designed a personality-based onboarding quiz that matched users to communities instantly. Added 34 custom micro-interactions — haptic-paired like animations, smooth feed transitions, and a swipe-to-react system that felt native to iOS. Every motion had a purpose.",
    outcome:
      "80% day-1 retention rate (industry avg: 25%). Average onboarding completion time: 68 seconds. Featured in App Store 'Apps We Love' within 2 weeks of launch.",
    tags: ["Social", "iOS", "Micro-interactions", "Motion"],
    gradient: "linear-gradient(135deg, #e11d48 0%, #7c3aed 100%)",
    category: "Mobile",
    image: "/project_pulse.png",
    images: ["/project_pulse.png"],
    year: "2024",
    role: "Senior UI/UX Designer",
    duration: "5 months",
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
