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

export type ServiceDetail = IconContent & {
  problem: string;
  howWeHelp: string;
  deliverables: string[];
  example: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    title: "Software Engineering",
    description: "Custom applications and software components shaped around the way your business works.",
    icon: Code2,
    problem: "Disconnected workflows, outdated tools, or customer experiences that no longer fit the way the business operates can make everyday work harder.",
    howWeHelp: "We clarify the requirements and design, build, or improve web applications, internal tools, backend services, and APIs with an emphasis on maintainable code and usable interfaces.",
    deliverables: [
      "Web application development",
      "Backend services and API development",
      "Responsive frontend implementation",
      "Database design and integration",
      "Maintenance, refactoring, and feature development",
    ],
    example: "A growing service business needs a customer portal where people can register, update account details, submit service requests, and track progress while staff manage approvals in one place.",
  },
  {
    title: "AI & Automation",
    description: "Practical AI and workflow automation for repetitive tasks and information-heavy work.",
    icon: Sparkles,
    problem: "Employees may spend time repeating the same tasks, searching through large document collections, or moving information manually between systems.",
    howWeHelp: "We identify suitable tasks and select automation or AI approaches based on data sensitivity, expected accuracy, and cost. Where decisions need judgment, we include human review and exception handling.",
    deliverables: [
      "Workflow automation and system-triggered actions",
      "AI-assisted search and knowledge retrieval",
      "Document classification and information extraction",
      "AI service integration into existing applications",
      "Human review and exception-handling workflows",
    ],
    example: "An organization has policy and process documents spread across shared folders. Staff need to ask questions in plain language, receive answers grounded in approved documents, and route uncertain requests to a person for review.",
  },
  {
    title: "Cloud & DevOps",
    description: "Consistent software delivery and operational foundations suited to your application.",
    icon: Cloud,
    problem: "Manual releases, inconsistent environments, and limited operational visibility can make deployments harder to repeat and issues harder to investigate.",
    howWeHelp: "We configure cloud environments and deployment workflows, introduce automation where it adds value, and improve monitoring, backups, and recovery practices to match the application's scale and risk.",
    deliverables: [
      "Cloud environment configuration",
      "CI/CD pipeline setup",
      "Containerization where appropriate",
      "Logging, monitoring, and alerting",
      "Backup, recovery, and deployment documentation",
    ],
    example: "A team deploys a business application manually and has limited visibility after release. A consistent pipeline, environment configuration, health checks, alerts, and documented rollback steps make releases easier to repeat and operate.",
  },
  {
    title: "Data Engineering",
    description: "Dependable data flows that make business information easier to access and use.",
    icon: Database,
    problem: "Business information spread across separate applications can be inconsistent, difficult to reconcile, and time-consuming to prepare for reporting.",
    howWeHelp: "We connect data sources, design ETL or ELT pipelines, validate and transform records, and prepare dependable foundations for operational reporting and analysis.",
    deliverables: [
      "Data source integration",
      "ETL/ELT pipeline design",
      "Data validation and quality checks",
      "Database and reporting foundations",
      "Operational dashboards and scheduled data flows",
    ],
    example: "A business maintains customer, order, and inventory data in separate systems. Scheduled pipelines validate and combine the information for a shared operational dashboard.",
  },
  {
    title: "Quality Engineering",
    description: "Repeatable testing and risk-focused checks throughout the software delivery process.",
    icon: ShieldCheck,
    problem: "When testing is mostly manual or happens only near release, regressions can be missed and teams may lack a clear view of release readiness.",
    howWeHelp: "We identify important user journeys and technical risks, create repeatable API and browser tests, and make quality checks part of the development and release workflow.",
    deliverables: [
      "Test planning and risk-based coverage",
      "API and integration testing",
      "End-to-end browser testing",
      "Regression test automation",
      "Release checks and defect reporting",
    ],
    example: "An e-commerce team frequently changes its checkout flow. Automated API and browser tests check key journeys and flag regressions before a release.",
  },
  {
    title: "Enterprise Integration",
    description: "Reliable connections between applications, services, and business data.",
    icon: Workflow,
    problem: "Teams may re-enter the same information across CRM, ERP, billing, and internal applications, creating delays and inconsistent records.",
    howWeHelp: "We connect systems through APIs, webhooks, or scheduled synchronization, with attention to authentication, validation, retries, error handling, and ongoing monitoring.",
    deliverables: [
      "REST API and webhook integration",
      "Application-to-application data exchange",
      "Authentication and authorization integration",
      "Scheduled synchronization",
      "Integration monitoring and error handling",
    ],
    example: "A business wants customer and order updates to move between its CRM and order-management system. The integration validates records, retries recoverable failures, and surfaces unresolved updates for review.",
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
