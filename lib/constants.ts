import {
  Globe,
  Code2,
  Smartphone,
  Megaphone,
  Headphones,
  Palette,
  type LucideIcon,
} from "lucide-react";

export const COMPANY = {
  name: "Web Threaders",
  tagline: "We Thread the Digital Future",
  email: "hello@webthreaders.com",
  phone: "+91 98765 43210",
  social: {
    twitter: "https://twitter.com/webthreaders",
    linkedin: "https://linkedin.com/company/webthreaders",
    instagram: "https://instagram.com/webthreaders",
    github: "https://github.com/webthreaders",
  },
};

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  gradient: string;
}

export const SERVICES: Service[] = [
  {
    id: "website-building",
    title: "Website Building",
    shortDescription:
      "Custom websites that captivate audiences and drive conversions with cutting-edge design and technology.",
    description:
      "We craft bespoke websites that combine stunning visual design with robust functionality. From sleek corporate sites to complex e-commerce platforms, every pixel is engineered for performance and engagement. Our websites load fast, rank well, and convert visitors into customers.",
    icon: Globe,
    features: [
      "Custom responsive design",
      "E-commerce solutions",
      "CMS integration (WordPress, Headless)",
      "Landing page optimization",
      "Performance optimization",
      "SEO-ready architecture",
    ],
    gradient: "var(--gradient-primary)",
  },
  {
    id: "software-solutions",
    title: "Software Solutions",
    shortDescription:
      "Enterprise-grade software built to scale your operations and streamline workflows.",
    description:
      "We architect and develop custom software solutions that transform how businesses operate. Whether you need a SaaS platform, an internal tool, or a complex enterprise system, we build software that scales with your ambitions and integrates seamlessly into your ecosystem.",
    icon: Code2,
    features: [
      "Enterprise applications",
      "SaaS product development",
      "CRM & ERP systems",
      "API development & integration",
      "Workflow automation",
      "Database architecture",
    ],
    gradient: "var(--gradient-cool)",
  },
  {
    id: "app-development",
    title: "App Development",
    shortDescription:
      "Native and cross-platform mobile apps that deliver seamless experiences on every device.",
    description:
      "From concept to App Store, we build mobile applications that users love. Our apps combine intuitive interfaces with powerful backends, delivering native performance on iOS and Android. We leverage React Native and Flutter for efficient cross-platform development without compromising quality.",
    icon: Smartphone,
    features: [
      "iOS & Android native apps",
      "Cross-platform (React Native, Flutter)",
      "Progressive Web Apps (PWA)",
      "App Store optimization",
      "Push notifications & analytics",
      "Ongoing maintenance & updates",
    ],
    gradient: "var(--gradient-accent)",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortDescription:
      "Data-driven marketing strategies that amplify your reach and maximize ROI.",
    description:
      "We craft comprehensive digital marketing strategies that put your brand in front of the right audience at the right time. From SEO that drives organic traffic to paid campaigns that deliver measurable results, our data-driven approach ensures every marketing dollar works harder.",
    icon: Megaphone,
    features: [
      "Search Engine Optimization (SEO)",
      "Pay-Per-Click advertising (PPC)",
      "Social media marketing",
      "Content strategy & creation",
      "Email marketing campaigns",
      "Analytics & performance tracking",
    ],
    gradient: "var(--gradient-warm)",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Human-centered design that transforms complex ideas into intuitive, beautiful interfaces.",
    description:
      "Great design is invisible — it just works. Our design team creates interfaces that delight users and drive business outcomes. Through research, prototyping, and iterative testing, we craft experiences that feel natural and look extraordinary across every touchpoint.",
    icon: Palette,
    features: [
      "User research & personas",
      "Wireframing & prototyping",
      "Visual & interaction design",
      "Design systems & component libraries",
      "Usability testing",
      "Brand identity design",
    ],
    gradient: "var(--gradient-aurora)",
  },
  {
    id: "technology-support",
    title: "Technology Support",
    shortDescription:
      "Reliable tech infrastructure and support to keep your business running without interruption.",
    description:
      "Technology should empower your business, not hold it back. Our support team provides comprehensive IT consulting, cloud infrastructure management, and round-the-clock technical assistance. We keep your systems secure, scalable, and always available.",
    icon: Headphones,
    features: [
      "IT consulting & strategy",
      "Cloud infrastructure (AWS, GCP, Azure)",
      "DevOps & CI/CD pipelines",
      "24/7 technical support",
      "Security audits & compliance",
      "System monitoring & optimization",
    ],
    gradient: "var(--gradient-primary)",
  },
];

export const STATS = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 50, suffix: "+", label: "Team Experts" },
  { value: 8, suffix: "+", label: "Years Experience" },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
}

export const PROJECTS: Project[] = [
  {
    id: "nova-commerce",
    title: "Nova Commerce",
    category: "Websites",
    description:
      "A high-performance e-commerce platform handling 10,000+ daily transactions with a conversion rate 40% above industry average.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    gradient: "var(--gradient-primary)",
  },
  {
    id: "pulse-health",
    title: "Pulse Health",
    category: "Apps",
    description:
      "A telemedicine app connecting patients with doctors worldwide, featuring real-time video consultations and AI symptom assessment.",
    tags: ["React Native", "Node.js", "WebRTC"],
    gradient: "var(--gradient-cool)",
  },
  {
    id: "atlas-erp",
    title: "Atlas ERP",
    category: "Software",
    description:
      "An enterprise resource planning system serving 500+ employees across 12 departments with automated workflows and real-time analytics.",
    tags: ["React", "Python", "AWS"],
    gradient: "var(--gradient-accent)",
  },
  {
    id: "zenith-brand",
    title: "Zenith Rebrand",
    category: "Branding",
    description:
      "Complete brand transformation for a fintech startup, including identity design, website, and comprehensive design system.",
    tags: ["Figma", "Next.js", "Motion"],
    gradient: "var(--gradient-warm)",
  },
  {
    id: "metro-logistics",
    title: "Metro Logistics",
    category: "Software",
    description:
      "Real-time fleet tracking and route optimization platform reducing delivery times by 35% across major metropolitan areas.",
    tags: ["React", "Node.js", "Maps API"],
    gradient: "var(--gradient-aurora)",
  },
  {
    id: "bright-learn",
    title: "BrightLearn",
    category: "Apps",
    description:
      "An EdTech platform with adaptive learning paths, serving 50,000+ students with personalized content delivery.",
    tags: ["Flutter", "Firebase", "ML"],
    gradient: "var(--gradient-primary)",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Web Threaders transformed our online presence completely. Our new website increased conversions by 65% in the first quarter alone. Their attention to detail is remarkable.",
    name: "Priya Sharma",
    company: "NovaTech Solutions",
    role: "CEO",
  },
  {
    quote:
      "The mobile app they built for us is flawless. Our users constantly praise the intuitive design, and our app store rating jumped from 3.2 to 4.8 stars.",
    name: "Rahul Mehra",
    company: "Pulse Health",
    role: "Founder",
  },
  {
    quote:
      "Working with Web Threaders felt like having an in-house tech team. They understood our vision from day one and delivered beyond our expectations, on time and within budget.",
    name: "Anita Desai",
    company: "Atlas Manufacturing",
    role: "CTO",
  },
  {
    quote:
      "Their digital marketing strategy doubled our organic traffic in six months. The ROI has been exceptional — they don't just execute, they think strategically.",
    name: "Vikram Singh",
    company: "Zenith Finance",
    role: "Marketing Director",
  },
];

export const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Flutter",
  "React Native",
  "AWS",
  "Docker",
  "PostgreSQL",
  "MongoDB",
  "Figma",
  "TailwindCSS",
  "GraphQL",
  "Redis",
  "Kubernetes",
];

export const TEAM = [
  { name: "Arjun Kapoor", role: "Founder & CEO", gradient: "var(--gradient-primary)" },
  { name: "Sneha Reddy", role: "CTO", gradient: "var(--gradient-cool)" },
  { name: "Karan Malhotra", role: "Lead Designer", gradient: "var(--gradient-accent)" },
  { name: "Divya Nair", role: "Head of Engineering", gradient: "var(--gradient-warm)" },
  { name: "Rohan Gupta", role: "Marketing Director", gradient: "var(--gradient-aurora)" },
  { name: "Meera Joshi", role: "Project Manager", gradient: "var(--gradient-primary)" },
];

export const BLOG_POSTS = [
  {
    id: "future-of-web-development-2025",
    title: "The Future of Web Development in 2025",
    date: "2025-01-15",
    excerpt:
      "From server components to AI-assisted coding, explore the trends shaping how we build for the web this year.",
    category: "Technology",
    gradient: "var(--gradient-primary)",
  },
  {
    id: "why-ux-matters-for-conversions",
    title: "Why UX Design Directly Impacts Your Bottom Line",
    date: "2025-01-08",
    excerpt:
      "Research shows that every dollar invested in UX returns $100. Here's why great design is your best business investment.",
    category: "Design",
    gradient: "var(--gradient-accent)",
  },
  {
    id: "scaling-with-cloud-infrastructure",
    title: "Scaling Smart: A Guide to Cloud Infrastructure",
    date: "2024-12-20",
    excerpt:
      "Learn how to architect cloud infrastructure that grows with your business without breaking the bank.",
    category: "Engineering",
    gradient: "var(--gradient-cool)",
  },
  {
    id: "mobile-first-strategy",
    title: "Mobile-First Is No Longer Optional",
    date: "2024-12-10",
    excerpt:
      "With 70% of web traffic coming from mobile devices, your digital strategy must start with mobile. Here's how.",
    category: "Strategy",
    gradient: "var(--gradient-warm)",
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
