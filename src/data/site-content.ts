import {
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Globe2,
  Handshake,
  HeartPulse,
  Lightbulb,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Truck,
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
    title: "Software Testing & Quality Engineering",
    description: "Software testing, test automation, and release confidence built into delivery.",
    icon: ShieldCheck,
  },
  {
    title: "Systems Integration & APIs",
    description: "API development and reliable connections between the tools your teams use.",
    icon: Workflow,
  },
];

export type ServiceDetail = IconContent & {
  id: string;
  navLabel: string;
  relatedCaseStudy?: { href: string; title: string };
  problem: string;
  howWeHelp: string;
  deliverables: string[];
  example: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    title: "Software Engineering",
    id: "software-engineering",
    navLabel: "Software",
    relatedCaseStudy: {
      href: "/case-studies/multi-vendor-commerce",
      title: "Multi-vendor commerce marketplace",
    },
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
    id: "ai-automation",
    navLabel: "AI & Automation",
    relatedCaseStudy: {
      href: "/case-studies/ai-knowledge-assistant",
      title: "AI-powered internal knowledge assistant",
    },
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
    id: "cloud-devops",
    navLabel: "Cloud & DevOps",
    relatedCaseStudy: {
      href: "/case-studies/cloud-test-environment-provisioning",
      title: "Automated cloud test-environment provisioning",
    },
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
    id: "data-engineering",
    navLabel: "Data",
    relatedCaseStudy: {
      href: "/case-studies/logistics-shipment-event-processing",
      title: "Logistics shipment event processing",
    },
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
    title: "Software Testing & Quality Engineering",
    id: "software-testing-quality-engineering",
    navLabel: "Software Testing",
    description: "Software testing and risk-focused quality practices throughout the delivery process.",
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
    title: "Systems Integration & APIs",
    id: "systems-integration-apis",
    navLabel: "Integration",
    relatedCaseStudy: {
      href: "/case-studies/payment-orchestration",
      title: "Financial services payment orchestration",
    },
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

export type IndustryDetail = IconContent & {
  problem: string;
  howWeHelp: string;
  deliverables: string[];
  example: string;
  considerations?: string;
};

export const industryDetails: IndustryDetail[] = [
  {
    title: "Professional Services",
    description: "Helping professional service businesses simplify client management, coordinate daily operations, and deliver better digital experiences.",
    icon: BriefcaseBusiness,
    problem: "Consultancies and other service organizations may manage clients, projects, appointments, documents, and billing across disconnected applications. Scattered information and manual administration can make it harder to maintain visibility and provide a consistent client experience.",
    howWeHelp: "We develop digital tools that help service teams manage client relationships and coordinate their operations. This can include client portals, appointment workflows, document handling, project tracking, and connections to billing or accounting systems.",
    deliverables: [
      "Client portals for requests, documents, and project updates",
      "Client onboarding and information-collection workflows",
      "Appointment scheduling, availability, and reminders",
      "Document upload, organization, sharing, and approvals",
      "Project, task, milestone, and deadline tracking",
      "Billing and accounting-system integrations",
      "Dashboards for client activity and operational tasks",
    ],
    example: "A consulting firm manages client information through email, spreadsheets, and separate project tools. A centralized portal could let clients submit information, upload documents, and view project updates while staff coordinate assignments, milestones, and billing workflows.",
  },
  {
    title: "Retail & E-commerce",
    description: "Building connected commerce experiences that help retailers manage products, orders, inventory, and customer interactions.",
    icon: ShoppingBag,
    problem: "Retailers may operate across sales channels, inventory systems, payment providers, and fulfillment processes. When these systems are disconnected, product information can become inconsistent, stock updates may be delayed, and order management can require manual work.",
    howWeHelp: "We engineer commerce applications and integrations that support the customer shopping experience and help internal teams manage sales and operations. Work can cover storefronts, product and order workflows, inventory synchronization, system integrations, and reporting.",
    deliverables: [
      "Responsive e-commerce storefronts and customer accounts",
      "Product catalogs, categories, attributes, pricing, and search",
      "Order processing, status, cancellation, returns, and fulfillment",
      "Inventory synchronization across stores and warehouse systems",
      "Payment-provider and transaction-workflow integrations",
      "Customer account, order-history, and communication features",
      "Dashboards for orders, sales, and inventory movement",
    ],
    example: "A retailer operates an online store and a physical sales location but maintains inventory separately. An integrated workflow could synchronize product availability and order information so staff can monitor orders, spot stock issues, and follow fulfillment progress.",
  },
  {
    title: "Healthcare & Wellness",
    description: "Supporting healthcare and wellness organizations with digital tools for administrative coordination, appointment management, and secure information exchange.",
    icon: HeartPulse,
    problem: "Clinics and wellness providers coordinate appointments, client or patient information, documents, staff schedules, and administrative activities across multiple systems. Disconnected workflows and manual communication can create friction and make information harder to manage consistently.",
    howWeHelp: "We can develop administrative applications and integrations for appointment coordination, digital intake, document workflows, and operational reporting. Any work involving sensitive or regulated information must be scoped with appropriate security, privacy, access, audit, and regulatory expertise.",
    deliverables: [
      "Appointment booking, scheduling, availability, and reminders",
      "Patient or client portals for approved information and requests",
      "Digital registration, intake, and consent workflows",
      "Controlled document submission, sharing, and access",
      "Administrative dashboards for appointments and outstanding tasks",
      "Integrations with authorized scheduling, billing, and CRM systems",
      "Operational reporting for service and workflow activity",
    ],
    example: "A wellness clinic coordinates appointments, client registration, and administrative follow-ups using separate tools. A centralized administrative application could help staff manage bookings, collect intake information, send reminders, and monitor outstanding tasks.",
  },
  {
    title: "Education & Training",
    description: "Creating digital learning and administrative solutions that help educational organizations manage learners, courses, enrollment, and communication.",
    icon: GraduationCap,
    problem: "Schools and training providers may manage registration, course materials, progress information, schedules, and communication across different systems. Manual processes can make enrollment coordination and progress reporting harder to manage.",
    howWeHelp: "We build and integrate digital platforms that support educational administration and organized learning experiences. Solutions can connect enrollment workflows, learning portals, content management, progress tracking, and communication tools.",
    deliverables: [
      "Learning portals for courses, resources, and learning activities",
      "Registration, application, admission, and onboarding workflows",
      "Course catalogs, schedules, and content management",
      "Dashboards for learner activity and course progress",
      "Notifications, reminders, announcements, and scheduled messages",
      "Assessment submission and results-management workflows",
      "Reports for enrollment, participation, and course completion",
    ],
    example: "A professional training provider manages registrations, course assignments, and learner progress through spreadsheets and separate communication tools. A learning platform could let students register, access materials, monitor progress, and receive notifications while administrators manage enrollment and reporting.",
  },
  {
    title: "Logistics & Operations",
    description: "Improving operational visibility and coordination through connected systems, automated workflows, and practical digital tools.",
    icon: Truck,
    problem: "Logistics and operations teams coordinate orders, inventory, shipments, schedules, suppliers, and delivery activities across multiple systems. Fragmented information can make it difficult to identify delays, coordinate resources, and respond to unexpected changes.",
    howWeHelp: "We develop operational applications and integrations that bring relevant information together and make workflows easier to monitor. This can support shipment visibility, scheduling, status updates, operational dashboards, and communication between business systems.",
    deliverables: [
      "Order-tracking interfaces and fulfillment status",
      "Shipment dashboards using available carrier and event data",
      "Scheduling tools for deliveries, resources, and operations",
      "Integrations between warehouse, inventory, and order systems",
      "Dashboards for orders, deliveries, and operational indicators",
      "Automated status updates, alerts, and exception handling",
      "Integrations with ERP, carrier APIs, suppliers, and internal apps",
      "Reports for delays, bottlenecks, and recurring workflow issues",
    ],
    example: "A distribution business receives orders in one system, manages warehouse operations in another, and receives delivery updates from external carriers. An integrated dashboard could consolidate order and shipment information, highlight delayed deliveries, and surface issues that need attention.",
  },
  {
    title: "Technology & Startups",
    description: "Helping technology companies and startups turn product ideas into dependable software and build practical engineering foundations for growth.",
    icon: Rocket,
    problem: "Early-stage companies often need to validate ideas, develop products, integrate external services, and establish reliable infrastructure with limited time and resources. As products evolve, teams may also need to improve architecture, testing, deployment, and reliability.",
    howWeHelp: "We support product engineering from initial development through ongoing improvement. Work can include MVP development, frontend and backend engineering, API development, cloud foundations, automated testing, and integrations with external platforms.",
    deliverables: [
      "MVP development focused on essential user needs",
      "Frontend, backend, and full-stack product engineering",
      "Backend services and API development",
      "Cloud hosting, infrastructure, and deployment setup",
      "Automated testing, regression checks, and release validation",
      "Codebase assessment, refactoring, and maintainability improvements",
      "Payment, authentication, and third-party API integrations",
      "Ongoing feature development and application maintenance",
    ],
    example: "A startup has validated a business idea and needs to turn its concept into a working web application. An initial release could focus on registration, core workflows, an administrative interface, and backend APIs, then evolve through user feedback, integrations, automated testing, and infrastructure improvements.",
  },
];

export const industries: IconContent[] = industryDetails.map(({ title, description, icon }) => ({
  title,
  description,
  icon,
}));

export const homeValues: IconContent[] = [
  {
    title: "Clear Thinking First",
    description: "We work to understand the problem, business context, users, and existing workflows before recommending a solution.",
    icon: Lightbulb,
  },
  {
    title: "Practical Technology Choices",
    description: "We aim for solutions that fit the requirements, budget, existing systems, and operating environment.",
    icon: Target,
  },
  {
    title: "Transparent Delivery",
    description: "We communicate scope, trade-offs, progress, and risks clearly throughout the engagement.",
    icon: MessagesSquare,
  },
  {
    title: "Built to Be Maintained",
    description: "We consider documentation, testing, security, and future changes—not just the first release.",
    icon: ShieldCheck,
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
