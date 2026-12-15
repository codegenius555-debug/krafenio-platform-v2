export type ArchitectureStep = {
  layer: string;
  title: string;
  detail: string;
};

export type CaseStudyVisual = {
  title: string;
  purpose: string;
  capture: string;
};

export type CaseStudy = {
  slug: string;
  number: string;
  category: string;
  title: string;
  cardTitle: string;
  summary: string;
  context: string;
  challenge: string;
  solution: string;
  techStack: string[];
  architecture: ArchitectureStep[];
  engineeringDecisions: string[];
  outcomes: string[];
  visuals: CaseStudyVisual[];
};

export const caseStudyDisclosure =
  "These pages summarize anonymized individual engineering experience and representative delivery scenarios. They are not client endorsements or claims that each project was delivered by KRAFENIO as an organization. Client names, identifying details, and quantitative results are omitted unless permission and supporting evidence are available.";

export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-vendor-commerce",
    number: "01",
    category: "Retail & e-commerce",
    title: "Building a more dependable multi-vendor commerce platform",
    cardTitle: "Multi-vendor commerce marketplace",
    summary:
      "A modular commerce foundation for product discovery, seller operations, inventory accuracy, and a checkout flow designed to handle retries and concurrent demand.",
    context:
      "A growing online retailer was expanding from a single-store experience into a multi-vendor marketplace. Sellers needed to publish products, manage stock, receive orders, and fulfill purchases, while customers expected a consistent journey across catalog browsing, checkout, refunds, and order updates.",
    challenge:
      "The hardest problems crossed domain boundaries. Two customers could compete for the final unit, payment authorization could complete while another workflow failed, and browser retries or repeated provider callbacks could trigger duplicate actions. Catalog performance also had to improve without allowing stale cached inventory to determine whether an order could be placed.",
    solution:
      "The platform used a modular monolith for its first release. Clear module boundaries kept catalog, cart, checkout, inventory, orders, seller operations, and payments independently understandable without adding the deployment and operational overhead of multiple services too early. Transactional workflows remained in SQL Server, while selected read-heavy catalog data used Redis and asynchronous order work was published through Azure Service Bus.",
    techStack: [
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "Entity Framework Core",
      "Redis",
      "Azure Service Bus",
    ],
    architecture: [
      {
        layer: "Experience",
        title: "Storefront and seller portal",
        detail:
          "Customer and seller experiences submit catalog, cart, inventory, checkout, order, and fulfillment requests through stable API contracts.",
      },
      {
        layer: "Application",
        title: "ASP.NET Core API and domain modules",
        detail:
          "Application capabilities separate Catalog, Cart, Checkout, Inventory, Orders, Seller, and Payments responsibilities while enforcing business rules at the appropriate boundary.",
      },
      {
        layer: "Transactional data",
        title: "SQL Server with EF Core",
        detail:
          "Transactional records, stock reservations, explicit order states, unique request identities, and outbox records preserve the authoritative order lifecycle.",
      },
      {
        layer: "Performance and events",
        title: "Redis and Azure Service Bus",
        detail:
          "Redis accelerates selected catalog and reference reads. A background publisher delivers committed outbox events to fulfillment and notification consumers, which process repeated deliveries idempotently.",
      },
    ],
    engineeringDecisions: [
      "Reserve inventory against the transactional database using concurrency controls and explicit reservation states; do not let cached availability authorize checkout.",
      "Use idempotency keys and database uniqueness constraints for retryable checkout operations so a repeated request does not create a second order.",
      "Write business changes and outbox records in the same database transaction, then publish asynchronously to Azure Service Bus.",
      "Make consumers idempotent and keep payment-provider behavior behind a dedicated adapter.",
      "Measure query plans, remove N+1 access patterns, paginate catalog results, and cache only data whose staleness does not compromise checkout correctness.",
    ],
    outcomes: [
      "A clearer separation of commerce responsibilities without prematurely splitting the application into independently deployed services.",
      "A more controlled checkout lifecycle across stock reservation, payment authorization, order confirmation, and compensating paths.",
      "Safer handling of retries and repeated event delivery through idempotency and transactional outbox patterns.",
      "A more maintainable basis for expanding seller rules, commissions, shipping options, and refund workflows.",
    ],
    visuals: [
      {
        title: "Marketplace storefront",
        purpose:
          "Show how customers discover products and move from product detail to cart.",
        capture:
          "Use a staging environment with synthetic products, seller names, prices, and customer data. Capture desktop and mobile layouts.",
      },
      {
        title: "Seller inventory workspace",
        purpose:
          "Illustrate how sellers manage product listings, stock, and incoming orders.",
        capture:
          "Use a fictional seller account and masked order references. Avoid real seller identities or commercial data.",
      },
      {
        title: "Checkout and order lifecycle",
        purpose:
          "Make the Pending → Inventory Reserved → Payment Authorized → Confirmed flow understandable.",
        capture:
          "Create a clean state-transition visual or a redacted operations timeline. Do not display payment tokens or provider secrets.",
      },
    ],
  },
  {
    slug: "payment-orchestration",
    number: "02",
    category: "Financial services",
    title: "Orchestrating payments across external providers",
    cardTitle: "Financial services payment orchestration",
    summary:
      "A provider-agnostic payment layer that normalizes payment states, handles uncertain outcomes safely, and gives finance teams traceable reconciliation workflows.",
    context:
      "A digital financial services platform needed a central payment orchestration layer for its web and mobile channels. The service connected external payment service providers, tracked authorization, capture, and refund lifecycles, processed provider webhooks, and supplied finance teams with settlement and reconciliation information.",
    challenge:
      "Each provider exposed different status codes, error formats, webhook behavior, and retry semantics. A timeout did not necessarily mean a payment had failed: a provider might have completed the transaction before the application received the response. Duplicate requests, out-of-order callbacks, and settlement mismatches therefore needed explicit handling.",
    solution:
      "A stable internal payment contract separated business workflows from provider-specific APIs. Provider adapters translated create, capture, refund, and status requests into each provider's format. Durable webhook intake, idempotent state transitions, an auditable ledger model, and scheduled reconciliation helped keep financial records traceable when external systems were delayed or unavailable.",
    techStack: [
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "Azure Service Bus",
      "Payment provider APIs",
      "Background workers",
    ],
    architecture: [
      {
        layer: "Channels",
        title: "Web and mobile clients",
        detail:
          "Clients submit payment intents using a stable contract and an idempotency key scoped to the account and operation.",
      },
      {
        layer: "Orchestration",
        title: "ASP.NET Core payment API",
        detail:
          "The application service validates the request, records the payment attempt, applies lifecycle rules, and delegates provider-specific behavior to an adapter.",
      },
      {
        layer: "Provider boundary",
        title: "Payment service provider adapters",
        detail:
          "Adapters translate internal operations to external provider APIs and map provider responses into normalized payment states.",
      },
      {
        layer: "Durable processing",
        title: "Verified webhooks and Azure Service Bus",
        detail:
          "Webhook signatures are checked and events are durably recorded before acknowledgement. Outbox events distribute state changes to downstream finance and notification consumers.",
      },
      {
        layer: "Financial records",
        title: "SQL Server and reconciliation workers",
        detail:
          "Payment attempts, state transitions, immutable ledger entries, settlement batches, and reconciliation exceptions remain available for controlled investigation.",
      },
    ],
    engineeringDecisions: [
      "Normalize provider responses behind an adapter interface so payment workflows do not depend on one provider's status vocabulary.",
      "Persist idempotency keys, request fingerprints, and payment references under unique constraints.",
      "When a provider call times out, query the original provider reference where supported; keep unresolved attempts pending rather than blindly submitting a second charge.",
      "Verify webhook signatures, persist incoming events before acknowledging them, and reject duplicate or invalid state transitions.",
      "Use balanced ledger entries and reversals or adjustments for corrections instead of overwriting historical financial facts.",
      "Store payment tokens or references rather than raw card numbers or security codes, and keep secrets out of source control and diagnostic logs.",
    ],
    outcomes: [
      "A consistent internal payment lifecycle across providers with different APIs and callback semantics.",
      "A safer recovery path for ambiguous provider timeouts and repeated client requests.",
      "More traceable reconciliation between internal transactions and provider settlement files.",
      "A clearer boundary between payment orchestration, external providers, finance operations, and customer notifications.",
    ],
    visuals: [
      {
        title: "Payment attempt timeline",
        purpose:
          "Show the lifecycle from intent creation through authorization, capture, refund, or pending resolution.",
        capture:
          "Use sandbox transactions and synthetic merchant references. Mask tokens, provider identifiers, and any payment-related secrets.",
      },
      {
        title: "Provider status mapping",
        purpose:
          "Explain how different provider responses map to one normalized internal payment state model.",
        capture:
          "Use illustrative provider labels rather than real provider logos unless their use is approved.",
      },
      {
        title: "Reconciliation exception queue",
        purpose:
          "Show how missing, duplicated, delayed, or amount-mismatched settlement records are assigned for review.",
        capture:
          "Use synthetic amounts and account identifiers. Do not expose customer, merchant, or bank data.",
      },
    ],
  },
  {
    slug: "cloud-test-environment-provisioning",
    number: "03",
    category: "Cloud & DevOps",
    title: "Making cloud test environments repeatable and self-service",
    cardTitle: "Automated cloud test-environment provisioning",
    summary:
      "An internal provisioning workflow that gives development and QA teams repeatable environments while applying controlled infrastructure lifecycle and cost policies.",
    context:
      "A software platform with many backend services and several database configurations needed realistic test environments for developers and QA engineers. Preparing machines and dependencies manually made setup inconsistent, while keeping every shared environment running continuously created avoidable infrastructure cost.",
    challenge:
      "The platform needed to provision different product subsets and supported database combinations consistently. An earlier idle-shutdown approach also made recovery slow and unreliable. The solution had to balance self-service access, repeatability, environment readiness, and lifecycle control.",
    solution:
      "An internal provisioning service exposed a controlled API for requesting environments. Versioned AWS EC2 machine images provided a known starting point, and Ansible applied environment-specific configuration, service dependencies, and internal DNS registration. Readiness checks verified health and connectivity before an environment was marked available. Lifecycle automation applied approved stop, hibernation, or cleanup policies to idle resources, with hibernation used only where the underlying configuration supported it.",
    techStack: [
      "AWS EC2",
      "Versioned machine images",
      "Ansible",
      "Provisioning API",
      "Internal DNS",
      "IAM and lifecycle automation",
    ],
    architecture: [
      {
        layer: "Request",
        title: "Developer or QA environment request",
        detail:
          "The user selects a product subset, environment profile, and supported database combination from a controlled self-service interface.",
      },
      {
        layer: "Control plane",
        title: "Provisioning API",
        detail:
          "The API validates permissions and quotas, records the requested environment state, and selects a versioned environment template.",
      },
      {
        layer: "Compute",
        title: "AWS EC2 from maintained images",
        detail:
          "Compute resources are created from immutable, versioned machine images with regularly patched operating-system and runtime packages.",
      },
      {
        layer: "Configuration",
        title: "Ansible and internal DNS",
        detail:
          "Idempotent automation configures services and dependencies, applies environment-specific settings, and registers internal DNS entries.",
      },
      {
        layer: "Validation",
        title: "Readiness and connectivity checks",
        detail:
          "Health checks verify that required services and database connections are available before the environment is released to its owner.",
      },
      {
        layer: "Lifecycle",
        title: "Idle-resource policies",
        detail:
          "Ownership, expiry, utilization, and cost signals guide approved stop, compatible hibernation, or cleanup actions.",
      },
    ],
    engineeringDecisions: [
      "Keep environment definitions and dependency manifests in version control so teams can reproduce the same setup.",
      "Use immutable, versioned base images and rebuild them regularly with patched packages.",
      "Make provisioning idempotent so safe retries do not create duplicate resources.",
      "Apply least-privilege IAM roles, encrypted storage, managed secrets, network segmentation, and audit logging.",
      "Track environment owner, expiry, startup time, utilization, and cost so abandoned resources can be identified.",
      "Treat hibernation as a conditional optimization; use a tested stop/start or rebuild path when instance and application compatibility does not support it.",
    ],
    outcomes: [
      "A repeatable request path for development and QA environments rather than a sequence of manual machine-preparation tasks.",
      "More consistent service and database configurations through versioned templates and idempotent automation.",
      "Clearer ownership and lifecycle controls for shared test infrastructure.",
      "A practical way to balance developer wait time with the cost of idle cloud resources.",
    ],
    visuals: [
      {
        title: "Environment request screen",
        purpose:
          "Show the available product profiles, database combinations, and request status.",
        capture:
          "Use a demo environment with fictional product names and no internal hostnames, account IDs, or credentials.",
      },
      {
        title: "Provisioning workflow",
        purpose:
          "Visualize the progression from request validation to EC2 creation, Ansible configuration, DNS registration, and readiness checks.",
        capture:
          "Use a simplified architecture graphic or redacted job timeline rather than a screenshot containing private AWS console details.",
      },
      {
        title: "Environment lifecycle dashboard",
        purpose:
          "Explain ownership, expiry, utilization, and lifecycle state at a glance.",
        capture:
          "Use synthetic environment records and illustrative cost values. Do not publish real infrastructure identifiers.",
      },
    ],
  },
  {
    slug: "logistics-shipment-event-processing",
    number: "04",
    category: "Logistics & supply chain",
    title: "Creating a consistent, near-real-time shipment view",
    cardTitle: "Logistics shipment tracking and event processing",
    summary:
      "An event-processing pipeline that normalizes carrier updates, handles duplicates and out-of-order scans, and shares trusted shipment status with customer and operations interfaces.",
    context:
      "A logistics platform coordinated shipments across carriers, distribution centers, and last-mile partners. Customers and operations teams needed a consistent view of shipment progress even though each carrier used different event formats and update schedules.",
    challenge:
      "Carrier scans could arrive in bursts, be delayed, arrive out of order, or be sent more than once. Some partners also supplied batch files after API interruptions. The platform needed to distinguish a delayed data feed from a delayed shipment while keeping the customer-facing status accurate.",
    solution:
      "Carrier-specific adapters accepted webhook, API, and batch inputs and mapped them into a canonical shipment event model. Azure Event Hubs handled high-throughput intake, while Azure Service Bus supported durable downstream work. Idempotent workers normalized events and updated read-optimized shipment projections in SQL Server. SignalR delivered selected status changes to active customer and operations sessions, with notification work processed asynchronously.",
    techStack: [
      "C# / .NET",
      "Azure Event Hubs",
      "Azure Service Bus",
      "SQL Server",
      "SignalR",
      "Carrier APIs and webhooks",
    ],
    architecture: [
      {
        layer: "Sources",
        title: "Carrier APIs, webhooks, and batch files",
        detail:
          "External carrier systems deliver shipment scans and milestone updates through multiple integration styles and at different times.",
      },
      {
        layer: "Integration",
        title: "Carrier adapters and validation",
        detail:
          "Each adapter validates its incoming contract and maps provider-specific status codes into a controlled internal event vocabulary.",
      },
      {
        layer: "Ingestion",
        title: "Azure Event Hubs",
        detail:
          "High-throughput carrier events are accepted independently of slower downstream processing so ingestion can remain responsive during bursts.",
      },
      {
        layer: "Processing",
        title: "Normalization and deduplication workers",
        detail:
          "Workers compare event identity, event time, and ingestion time; enforce domain-specific state transitions; and safely process retries or replay.",
      },
      {
        layer: "Durable work and data",
        title: "Azure Service Bus and SQL Server",
        detail:
          "Durable work queues support downstream commands and exception handling. SQL Server stores shipment records, trusted projections, and searchable event history.",
      },
      {
        layer: "Experience",
        title: "SignalR and notification services",
        detail:
          "Selected status updates reach active customer and operations sessions. Email and SMS notifications run asynchronously with throttling.",
      },
    ],
    engineeringDecisions: [
      "Use a canonical event model containing shipment identity, carrier identity, event identity, event type, event time, received time, location, and correlation metadata.",
      "Deduplicate using stable carrier event identifiers where available; use carefully designed fingerprints only when a partner does not provide reliable IDs.",
      "Store event time separately from ingestion time so delayed feeds do not silently rewrite the history of a shipment.",
      "Apply domain-specific state-transition rules and make event processing idempotent so retries and audited replay are safe.",
      "Route repeated failures to a durable exception workflow with payload inspection, mapping correction, and controlled replay.",
      "Expose a read-optimized current-shipment projection and show when the last trusted update was received.",
    ],
    outcomes: [
      "A consistent internal shipment vocabulary across carriers with different status formats.",
      "A more resilient ingestion path that separates event acknowledgement from downstream processing.",
      "Safer handling of duplicate, delayed, and out-of-order carrier updates.",
      "Clearer operational visibility into carrier feed health versus actual shipment exceptions.",
    ],
    visuals: [
      {
        title: "Customer shipment timeline",
        purpose:
          "Show a clear sequence of accepted milestones, locations, estimated delivery information, and the last update time.",
        capture:
          "Use a fictional tracking number, synthetic route, and sample carrier events. Do not display a real customer's shipment.",
      },
      {
        title: "Operations exception queue",
        purpose:
          "Illustrate how delayed feeds, unmapped carrier codes, and failed events are investigated and replayed.",
        capture:
          "Use synthetic carrier names and payloads. Remove internal correlation IDs and source-payload references.",
      },
      {
        title: "Carrier event architecture",
        purpose:
          "Show the separation between carrier adapters, event ingestion, normalization, durable processing, shipment projection, and live updates.",
        capture:
          "Use the architecture flow on this page as the source for a branded diagram; keep all partner-specific identifiers abstract.",
      },
    ],
  },
  {
    slug: "ai-knowledge-assistant",
    number: "05",
    category: "Applied AI",
    title: "Helping employees find answers in internal knowledge",
    cardTitle: "AI-powered internal knowledge assistant",
    summary:
      "A retrieval-augmented knowledge experience that searches approved company documents and returns grounded answers with source references.",
    context:
      "Employees needed to search a large collection of internal documents, including PDF and Word files and SharePoint content, to find policies, procedures, and technical guidance. Keyword search alone could make it difficult to locate the right passages across a broad document library.",
    challenge:
      "The assistant needed to do more than produce fluent text. It had to retrieve relevant source material, keep generated answers grounded in that material, identify where an answer came from, and respect the organization's identity and access boundaries.",
    solution:
      "A retrieval-augmented generation workflow ingests approved documents, splits them into searchable sections, creates embeddings, and indexes them in Azure AI Search. At question time, the application retrieves relevant passages and supplies that context to Azure OpenAI. A React interface presents the response alongside source references. Microsoft Entra ID provides the identity layer; the application API coordinates retrieval and response generation.",
    techStack: [
      "React",
      "Azure OpenAI",
      "Azure AI Search",
      "Azure Blob Storage",
      "Microsoft Entra ID",
      "Retrieval-augmented generation",
    ],
    architecture: [
      {
        layer: "Knowledge sources",
        title: "PDF, Word, and SharePoint documents",
        detail:
          "Approved company knowledge is collected from supported document sources and prepared for indexing.",
      },
      {
        layer: "Ingestion",
        title: "Document processing and embeddings",
        detail:
          "Content is extracted, divided into useful chunks, enriched with source metadata, and converted into vector representations.",
      },
      {
        layer: "Index and storage",
        title: "Azure AI Search and Blob Storage",
        detail:
          "Azure AI Search makes relevant passages discoverable; Blob Storage can retain source documents and associated files.",
      },
      {
        layer: "Answer generation",
        title: "Application API and Azure OpenAI",
        detail:
          "The application retrieves relevant passages and supplies them as context for a grounded response rather than asking the model to rely on unsupported guesses.",
      },
      {
        layer: "Employee experience",
        title: "React interface with source references",
        detail:
          "Employees see a concise answer with links or references to the material used. Microsoft Entra ID supplies the identity layer for the experience.",
      },
    ],
    engineeringDecisions: [
      "Treat document ingestion, chunking, embedding, indexing, retrieval, and answer generation as separate stages that can be monitored and improved.",
      "Keep source metadata with each indexed passage so answers can point employees back to the originating material.",
      "Instruct the assistant to answer from approved documentation, avoid inventing technical information, and make uncertainty visible when the sources do not support an answer.",
      "Use Microsoft Entra ID as the identity layer and enforce source-document permissions during retrieval; the exact permission mapping must be validated against each connected source before launch.",
      "Keep backend business logic responsible for authorization and validation rather than relying on prompt instructions as a security boundary.",
      "Evaluate retrieval quality and answer grounding with representative questions, expected source passages, and cases where the correct response is to abstain.",
    ],
    outcomes: [
      "A conversational way to discover relevant passages across multiple internal document formats.",
      "Answers that can be traced back to source references rather than presented as unsupported statements.",
      "A clearer separation between identity, retrieval, and language-model responsibilities.",
      "A foundation for evaluating answer quality, source coverage, and employee usefulness without inventing adoption or productivity metrics.",
    ],
    visuals: [
      {
        title: "Employee question-and-answer interface",
        purpose:
          "Show a realistic employee question, a concise grounded answer, and visible source references.",
        capture:
          "Use synthetic company policies and fictional names. Do not display confidential source documents or real employee queries.",
      },
      {
        title: "Source citation panel",
        purpose:
          "Demonstrate how a user can inspect the document title and passage behind an answer.",
        capture:
          "Use approved sample documents with fictional content and ensure the cited passage is actually present in the source.",
      },
      {
        title: "Knowledge ingestion and retrieval view",
        purpose:
          "Explain the flow from document ingestion and embeddings to Azure AI Search and answer generation.",
        capture:
          "Prefer a clean architecture illustration over a live Azure portal screenshot containing tenant IDs, resource names, or secrets.",
      },
    ],
  },
];
