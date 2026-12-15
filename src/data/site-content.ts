import {
  BriefcaseBusiness,
  Building2,
  Cloud,
  Code2,
  Database,
  Globe2,
  Handshake,
  HeartPulse,
  Layers3,
  Lightbulb,
  RadioTower,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Industries", href: "/industries" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export type IconContent = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: IconContent[] = [
  {
    title: "Software Engineering",
    description: "Web, mobile, and enterprise applications built around real business needs.",
    icon: Code2,
  },
  {
    title: "AI & Automation",
    description: "Applied AI, intelligent workflows, and business-process automation.",
    icon: Sparkles,
  },
  {
    title: "Cloud & DevOps",
    description: "Cloud architecture, infrastructure engineering, and reliable delivery.",
    icon: Cloud,
  },
  {
    title: "Data Engineering",
    description: "Data pipelines, integration, analytics, and connected information systems.",
    icon: Database,
  },
  {
    title: "Quality Engineering",
    description: "Software testing, test automation, and thoughtful quality practices.",
    icon: ShieldCheck,
  },
  {
    title: "Enterprise Integration",
    description: "API development and dependable connections between business systems.",
    icon: Workflow,
  },
];

export const industries: IconContent[] = [
  {
    title: "Financial Services",
    description: "Secure, scalable, and reliable digital solutions for financial services.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Healthcare",
    description: "Technology that can support care delivery and operational efficiency.",
    icon: HeartPulse,
  },
  {
    title: "Telecommunications",
    description: "Digital platforms, connected systems, and integration.",
    icon: RadioTower,
  },
  {
    title: "Enterprise Technology",
    description: "Custom solutions that support productivity and business operations.",
    icon: Building2,
  },
  {
    title: "E-commerce",
    description: "Scalable and seamless commerce experiences.",
    icon: ShoppingBag,
  },
  {
    title: "Digital Platforms",
    description: "Flexible platforms connecting people, data, and services.",
    icon: Layers3,
  },
];

export const homeValues: IconContent[] = [
  {
    title: "Global Collaboration",
    description: "Bring perspectives and skills together across disciplines and geographies.",
    icon: Globe2,
  },
  {
    title: "Real Impact",
    description: "Keep the business problem and the people it affects in focus.",
    icon: Target,
  },
  {
    title: "Thoughtful Engineering",
    description: "Make practical decisions and build with maintainability in mind.",
    icon: Lightbulb,
  },
  {
    title: "Teamwork",
    description: "Work with trust, clear communication, and shared ownership.",
    icon: UsersRound,
  },
];

export const companyValues: IconContent[] = [
  {
    title: "Curiosity",
    description: "Ask better questions, explore possibilities, and keep learning.",
    icon: Lightbulb,
  },
  {
    title: "Ownership",
    description: "Take responsibility for decisions, details, and the quality of the work.",
    icon: Target,
  },
  {
    title: "Trust",
    description: "Communicate openly and follow through on commitments.",
    icon: Handshake,
  },
  {
    title: "Collaboration",
    description: "Bring people and disciplines together to solve meaningful problems.",
    icon: UsersRound,
  },
  {
    title: "Quality",
    description: "Value clear thinking, thoughtful architecture, and maintainable software.",
    icon: ShieldCheck,
  },
];

export const careerValues: IconContent[] = [
  {
    title: "Remote-first",
    description: "Collaborate across locations with clear goals and communication.",
    icon: Globe2,
  },
  {
    title: "Real impact",
    description: "Focus on useful technology and meaningful business problems.",
    icon: Target,
  },
  {
    title: "Continuous growth",
    description: "Stay curious, share knowledge, and keep developing your craft.",
    icon: Lightbulb,
  },
  {
    title: "Inclusive teamwork",
    description: "Respect different perspectives and make space for good ideas.",
    icon: UsersRound,
  },
];

export const approachSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Start with the context, people, and problem that matter.",
  },
  {
    number: "02",
    title: "Engineer",
    description: "Shape a practical solution with the right technology and care.",
  },
  {
    number: "03",
    title: "Improve",
    description: "Learn from feedback and keep the solution useful over time.",
  },
];

export const serviceSteps = [
  { number: "01", title: "Discover", description: "Clarify the challenge, context, and outcomes that matter." },
  { number: "02", title: "Build", description: "Design and engineer a practical solution around the requirements." },
  { number: "03", title: "Improve", description: "Use feedback and learning to refine the solution over time." },
];
