import { CloudServiceItem } from "./types";

export const gcpServices: CloudServiceItem[] = [
  {
    id: "gcp-managed-services",
    slug: "managed-services",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Managed Services",
    category: "cloud",
    badge: "Google Cloud Certified Operations",
    iconName: "Cloud",
    shortDescription:
      "Enterprise 24/7 Google Cloud Platform (GCP) infrastructure management, Compute Engine fleets, Google Cloud Monitoring, automated patching, and contractual SLAs.",
    slaTier: "Enterprise Cloud - P1 < 15 min",
    seoTitle: "Google Cloud Managed Services UK | 24/7 GCP MSP | Devopstrio",
    seoDescription:
      "Certified Google Cloud managed services provider UK. 24/7 GCP infrastructure monitoring, Compute Engine operations, BigQuery support, and SRE management.",
    heroHeadline: "Enterprise Google Cloud Platform (GCP) Managed Operations",
    heroSubheadline:
      "Certified 24/7 Google Cloud infrastructure operations, cloud-native architecture, and continuous platform stewardship delivered by principal Google Cloud engineers.",
    heroCtas: {
      primary: { label: "Request Free GCP Infrastructure Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule GCP Architecture Discovery", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for production infrastructure outages.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Measured across managed multi-region GCP VPC networks.", approved: true },
      { value: "24/7/365", label: "Follow-The-Sun SRE Ops", classification: "operational", disclaimer: "Continuous monitoring across London, US, and APAC delivery hubs.", approved: true },
      { value: "100%", label: "Direct Client Ownership", classification: "operational", disclaimer: "Client retains direct GCP project ownership and enterprise discounts.", approved: true },
    ],
    overviewParagraphs: [
      "Google Cloud Platform provides leading global networking, high-performance data analytics, and world-class container orchestration. Operating an enterprise GCP estate requires 24/7 site reliability engineering—from configuring custom Compute Engine instance templates to tuning Cloud Load Balancing and managing IAM roles.",
      "Devopstrio acts as your dedicated Google Cloud operations team. We design Well-Architected VPC environments, automate infrastructure with Terraform, safeguard projects with Security Command Center, and resolve production incidents with guaranteed sub-15-minute response times.",
    ],
    challenges: [
      "Unplanned Compute Engine outages, disk quota limitations, and slow incident escalation.",
      "Lack of centralized multi-project governance and organization-level IAM guardrails.",
      "Inconsistent OS patch cycles exposing Linux and Windows VM fleets to critical CVEs.",
      "Unoptimized cloud spend from orphaned persistent disks, unattached external IPs, and idle staging clusters.",
    ],
    solutionHeading: "Certified Google Cloud Stewardship",
    solutionDescription:
      "We provide end-to-end administration of your Google Cloud environment using Infrastructure as Code, VM Manager, and enterprise observability tools.",
    differentiatorBullets: [
      "Zero billing markups—you retain direct billing relationships and all enterprise discounts with Google Cloud",
      "Automated patch management using Google Cloud VM Manager with health-check rollbacks",
      "Contractual under 15-minute response time for critical production outages",
      "Full alignment with Google Cloud Architecture Framework best practices",
    ],
    capabilities: [
      {
        number: "01",
        title: "24/7 Google Cloud Monitoring & SRE Alerting",
        description: "Continuous telemetry tracking across Cloud Monitoring, Cloud Logging, and OpenTelemetry with immediate senior engineer triage.",
        deliverables: ["Custom Cloud Monitoring metric alerts", "Incident notification channels", "24/7 critical incident response"],
      },
      {
        number: "02",
        title: "Compute Engine & VM Manager Patching",
        description: "Automated patch baselines, maintenance windows, and OS policy management across Linux and Windows fleets via VM Manager.",
        deliverables: ["Automated OS patch deployments", "Pre- and post-patch reboot verification", "Zero-day vulnerability remediation"],
      },
      {
        number: "03",
        title: "VPC Networking & Cloud Interconnect",
        description: "Management of Global VPCs, Shared VPCs, Cloud Load Balancing, Cloud Armor, and Cloud Interconnect circuits.",
        deliverables: ["Shared VPC multi-project routing", "Cloud Armor WAF policy tuning", "Dedicated/Partner Interconnect monitoring"],
      },
      {
        number: "04",
        title: "Google Cloud Organization & IAM Governance",
        description: "Establishing resource hierarchies (Organizations, Folders, Projects), Organization Policies, and least-privilege IAM roles.",
        deliverables: ["Organization Policy constraint enforcement", "IAM role auditing & least privilege", "Centralized audit log export"],
      },
    ],
    inclusions: [
      { title: "Compute & Storage", description: "Operations of core GCP resources.", items: ["Compute Engine instance group management", "Persistent Disk lifecycle & IOPS tuning", "Cloud Storage lifecycle policies and replication", "Cloud Functions and Cloud Run scaling"] },
      { title: "Networking & Security", description: "Perimeter and traffic management.", items: ["VPC & Cloud DNS administration", "Cloud Load Balancing SSL cert management", "Cloud Armor DDoS & WAF rule tuning", "VPC Service Controls configuration"] },
      { title: "Operational Continuity", description: "Backups and health governance.", items: ["Google Cloud Backup and DR management", "Disaster recovery readiness audits", "Monthly executive operational reporting", "Quarterly Architecture Framework reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Project Discovery & Baseline", description: "Reviewing existing GCP projects, IAM roles, and infrastructure topologies.", outcome: "Google Cloud Architecture & Health Scorecard." },
      { step: "02", title: "Organization Standardization", description: "Implementing Shared VPCs, organization policies, and centralized logging.", outcome: "Secure, Well-Architected Google Cloud foundation." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Real-time telemetry monitoring, automated patching, and capacity management.", outcome: "99.99% infrastructure availability and guaranteed SLAs." },
    ],
    techGroups: [
      { groupName: "Compute & Storage", technologies: ["Compute Engine", "Cloud Storage", "Persistent Disk", "Cloud Run", "Cloud Functions"] },
      { groupName: "Networking", technologies: ["Google Cloud VPC", "Cloud Load Balancing", "Cloud Interconnect", "Cloud DNS", "Cloud Armor"] },
      { groupName: "Management & Tools", technologies: ["Cloud Monitoring", "Cloud Logging", "VM Manager", "Terraform", "Google Cloud CLI"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Global multi-region VPC and compute architectures.", classification: "contractual" },
      { metric: "< 15 min", label: "P1 Incident SLA", description: "Direct access to senior Google Cloud certified engineers.", classification: "contractual" },
      { metric: "Zero", label: "Project Lock-in", description: "You maintain full direct root ownership of your Google Cloud organization.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Scalable, high-throughput cloud-native architectures with automated CI/CD.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
      { name: "Financial Services & Fintech", description: "High-security Google Cloud environments compliant with FCA and PCI-DSS.", complianceTags: ["FCA", "PCI-DSS", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does Devopstrio access our Google Cloud environment?", answer: "We access your organization via Google Cloud IAM service accounts and delegated identity with conditional access policies and MFA. You retain complete audit logs and root control." },
    ],
    businessChallenges: ["Unpredictable downtime", "Google Cloud skill gaps", "Patch management delays"],
    devopstrioSolution: "24/7 certified Google Cloud operations offering proactive monitoring, automated patching, and contractual SLAs.",
    scopeOfServices: [{ title: "Infrastructure Operations", description: "24/7 monitoring, incident response, and patching." }],
    keyCapabilities: ["24/7 Cloud Monitoring", "VM Manager Patching", "Shared VPCs", "Organization Policies"],
    technologies: ["Compute Engine", "Google Cloud VPC", "VM Manager", "Terraform"],
    businessBenefits: [{ metric: "99.99%", label: "Target Availability", description: "Ensured by certified Google Cloud engineers." }],
    relatedServices: ["consulting-services", "cost-optimization", "security-management", "kubernetes-management"],
  },

  {
    id: "gcp-consulting-services",
    slug: "consulting-services",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Consulting",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic Google Cloud architecture design, Google Cloud Architecture Framework reviews, BigQuery data strategy, and enterprise modernization advisory.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Google Cloud Consulting Services UK | Devopstrio",
    seoDescription:
      "Independent Google Cloud consulting UK. Expert GCP cloud strategy, Architecture Framework reviews, enterprise migration planning, and data modernization.",
    heroHeadline: "Google Cloud Consulting Services",
    heroSubheadline:
      "Principal-led Google Cloud architecture design, Architecture Framework assessments, and cloud transformation roadmaps aligned to your business objectives.",
    heroCtas: {
      primary: { label: "Schedule 30-Min Architecture Discovery", href: "/request-consultation" },
      secondary: { label: "Request GCP Architecture Review", href: "/request-it-assessment" },
    },
    claims: [
      { value: "100%", label: "Independent Guidance", classification: "operational", disclaimer: "Zero proprietary software vendor lock-in.", approved: true },
      { value: "4 Pillars", label: "Architecture Framework Alignment", classification: "operational", disclaimer: "Evaluation across Design, Operations, Security, and Efficiency.", approved: true },
      { value: "30-50%", label: "Faster Deployment", classification: "representative", disclaimer: "Using production-tested Terraform blueprints.", approved: true },
    ],
    overviewParagraphs: [
      "Deploying applications on Google Cloud without strategic planning can lead to complex network routing, security oversights, and unexpected data egress costs. Selecting the right combination of Compute Engine, Cloud Run, GKE, and BigQuery requires experienced architectural design.",
      "Devopstrio's Google Cloud Consulting Practice provides independent, senior-led guidance. We conduct Architecture Framework reviews, design multi-project Shared VPC landing zones, plan legacy migrations to GCP, and architect modern BigQuery data analytics foundations.",
    ],
    challenges: [
      "Uncertainty around optimal GCP service selection, leading to over-engineered architectures.",
      "Lack of compliance documentation and security baselines required by enterprise stakeholders.",
      "Difficulty structuring BigQuery datasets and slot allocations for cost-efficient scale.",
    ],
    solutionHeading: "Strategic Google Cloud Engineering",
    solutionDescription:
      "We partner with your engineering leadership to create scalable, secure, and cost-efficient Google Cloud architectures backed by Infrastructure as Code deliverables.",
    differentiatorBullets: [
      "Principal Google Cloud architects lead every engagement—no junior consultants",
      "Production-ready Terraform blueprints delivered alongside architecture diagrams",
      "Rigorous evaluation against the Google Cloud Architecture Framework",
    ],
    capabilities: [
      { number: "01", title: "GCP Architecture Framework Reviews", description: "Comprehensive audits evaluating workloads across System Design, Operational Excellence, Security & Privacy, and Cost Optimization.", deliverables: ["Detailed Architecture Review scorecard", "High-priority remediation matrix", "Executive briefing"] },
      { number: "02", title: "Enterprise Landing Zone Architecture", description: "Designing secure landing zones using Google Cloud Resource Hierarchy, Shared VPCs, and automated project factories.", deliverables: ["Resource hierarchy blueprint", "Organization Policy catalog", "Terraform landing zone repository"] },
      { number: "03", title: "Cloud Migration Strategy & TCO Modeling", description: "Comprehensive discovery, dependency mapping, and business case justification for migrating to Google Cloud.", deliverables: ["Application dependency map", "GCP Total Cost of Ownership (TCO) model", "Migration wave playbook"] },
    ],
    inclusions: [
      { title: "Consulting Deliverables", description: "Tangible architecture assets.", items: ["High-Level Design (HLD) & Low-Level Design (LLD)", "Production-ready Terraform modules", "Security & compliance documentation", "Staff enablement workshops"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery & Requirements", description: "Evaluating business objectives, performance needs, and regulatory constraints.", outcome: "Architecture Discovery Document." },
      { step: "02", title: "Architectural Modeling", description: "Conducting Architecture Framework review, designing Shared VPCs, and modeling TCO.", outcome: "Comprehensive GCP Architecture Blueprint." },
      { step: "03", title: "Roadmap & Handover", description: "Delivering implementation wave plans and knowledge transfer to internal teams.", outcome: "Actionable Modernization Roadmap." },
    ],
    techGroups: [
      { groupName: "Architecture & Frameworks", technologies: ["Google Cloud Architecture Framework", "Resource Hierarchy", "Shared VPC", "Organization Policies"] },
      { groupName: "Infrastructure as Code", technologies: ["Terraform", "Terragrunt", "Config Connector", "Google Cloud CLI"] },
    ],
    benefits: [
      { metric: "100%", label: "Framework Alignment", description: "Infrastructure designed according to Google Cloud standards.", classification: "operational" },
      { metric: "40%", label: "Lower Risk", description: "Eliminate architectural vulnerabilities prior to launch.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA and PCI-DSS compliant Google Cloud architectures.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How long does a Google Cloud Architecture Review take?", answer: "A focused assessment typically takes 1 to 2 weeks, resulting in an executive summary and a prioritized technical remediation plan." },
    ],
    businessChallenges: ["Architectural uncertainty", "Cloud sprawl", "Migration risk"],
    devopstrioSolution: "Principal-led Google Cloud advisory delivering Architecture Framework reviews and production-ready IaC.",
    scopeOfServices: [{ title: "Architecture Reviews", description: "4-pillar architectural assessment." }],
    keyCapabilities: ["Architecture Reviews", "Shared VPC Design", "Terraform IaC", "TCO Modeling"],
    technologies: ["Google Cloud VPC", "Terraform", "Organization Policies"],
    businessBenefits: [{ metric: "100%", label: "Framework Compliant", description: "Aligned to Google standards." }],
    relatedServices: ["architecture-advisory", "managed-services", "cost-optimization", "cloud-migration"],
  },

  {
    id: "gcp-architecture-advisory",
    slug: "architecture-advisory",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Architecture Advisory",
    category: "cloud",
    badge: "Well-Architected Reviews",
    iconName: "DraftingCompass",
    shortDescription:
      "Independent Google Cloud architecture reviews against the Well-Architected Framework, reference architectures, design reviews before launch and prioritised remediation roadmaps.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Google Cloud Architecture Review UK | Devopstrio",
    seoDescription:
      "Google Cloud architecture advisory UK. Well-Architected Framework reviews, reference architectures, pre-launch design reviews and remediation roadmaps.",
    heroHeadline: "Google Cloud Architecture Advisory: Review Before You Build",
    heroSubheadline:
      "Senior Google Cloud architects review your designs and running workloads against the Well-Architected Framework, record the decisions that matter and give you a remediation roadmap you can act on.",
    heroCtas: {
      primary: { label: "Request a Well-Architected Review", href: "/request-it-assessment" },
      secondary: { label: "Book an Architecture Design Review", href: "/request-consultation" },
    },
    claims: [
      { value: "Well-Architected", label: "Framework-Based Reviews", classification: "operational", disclaimer: "Reviews structured on the pillars of the Google Cloud Well-Architected Framework (formerly the Architecture Framework).", approved: true },
      { value: "Audit-ready", label: "Architecture Decision Records", classification: "operational", disclaimer: "Significant design decisions documented with context, options considered and rationale.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Independent recommendations; no proprietary tooling or resale incentives.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "All review findings, diagrams and decision records are owned by the client.", approved: true },
    ],
    overviewParagraphs: [
      "Most Google Cloud estates grow faster than their architecture documentation. Workloads launch under deadline pressure, design choices go unrecorded, and reliability, security or cost weaknesses only surface during an incident, an audit or a surprising invoice.",
      "Devopstrio's architecture advisory service gives you a structured, independent view of your designs. We review workloads against the pillars of the Google Cloud Well-Architected Framework, apply Google reference architectures where they fit, run design reviews before major launches and capture decisions as architecture decision records. Broader strategy, landing zone and migration consulting engagements sit with our Google Cloud consulting service.",
    ],
    challenges: [
      "Production workloads that have never been formally reviewed for reliability, security or cost.",
      "Major launches approved without an independent check of the target design.",
      "Design decisions held in people's heads, lost when engineers move on.",
      "Review findings that produce long reports but no prioritised, owned remediation plan.",
    ],
    solutionHeading: "Structured Reviews, Recorded Decisions, Actionable Roadmaps",
    solutionDescription:
      "We assess each workload pillar by pillar, compare it with proven Google Cloud reference patterns, and turn findings into a risk-ranked roadmap with clear owners, so architecture quality improves release by release.",
    differentiatorBullets: [
      "Reviews mapped to the Well-Architected Framework pillars: operational excellence, security, reliability, cost optimisation, performance optimisation and sustainability",
      "Pre-launch design reviews scheduled into your release process, not bolted on afterwards",
      "Architecture decision records kept in your repository alongside the code they describe",
      "Findings ranked by risk and effort, with remediation tracked to closure",
    ],
    capabilities: [
      {
        number: "01",
        title: "Well-Architected Framework Reviews",
        description: "Workload-level assessments across each framework pillar, using Google's review guidance, Active Assist recommendations and evidence from your live configuration.",
        deliverables: ["Pillar-by-pillar review scorecard", "Risk-ranked findings register", "Executive summary for technical leadership"],
      },
      {
        number: "02",
        title: "Reference Architectures & Design Patterns",
        description: "Selecting and adapting Google Cloud reference architectures and the Architecture Center patterns to your workloads, compliance needs and operating model.",
        deliverables: ["Tailored reference architecture diagrams", "Pattern guidance for common workload types", "Gap analysis against current designs"],
      },
      {
        number: "03",
        title: "Pre-Launch Design Reviews",
        description: "Independent review of target designs before major launches, migrations or scale events, covering failure modes, capacity, security boundaries and cost profile.",
        deliverables: ["Design review report with go-live conditions", "Failure mode and dependency analysis", "Launch readiness checklist"],
      },
      {
        number: "04",
        title: "Architecture Decision Records & Remediation Roadmaps",
        description: "Capturing significant decisions as ADRs and converting review findings into a sequenced roadmap with owners, effort estimates and progress tracking.",
        deliverables: ["ADR template and initial decision log", "Prioritised remediation roadmap", "Quarterly roadmap progress review"],
      },
    ],
    inclusions: [
      { title: "Review", description: "Independent assessment of current state.", items: ["Well-Architected pillar reviews", "Configuration evidence gathering", "Active Assist recommendation analysis", "Findings register and scorecard"] },
      { title: "Design", description: "Guidance for what you build next.", items: ["Reference architecture selection", "Pre-launch design reviews", "Architecture decision records", "Design pattern guidance"] },
      { title: "Remediate", description: "Turning findings into progress.", items: ["Risk-ranked remediation roadmap", "Owner and effort assignment", "Re-review of closed findings", "Quarterly progress reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Scope and Evidence", description: "Agreeing the workloads in scope, gathering diagrams and configuration, and interviewing the engineers who run them.", outcome: "Review scope and evidence pack." },
      { step: "02", title: "Pillar Review", description: "Assessing each workload against the Well-Architected pillars and relevant reference architectures.", outcome: "Scorecard and risk-ranked findings register." },
      { step: "03", title: "Roadmap and Follow-Through", description: "Agreeing priorities, recording key decisions as ADRs and tracking remediation through periodic re-reviews.", outcome: "Owned remediation roadmap with measurable progress." },
    ],
    techGroups: [
      { groupName: "Frameworks & Guidance", technologies: ["Google Cloud Well-Architected Framework", "Google Cloud Architecture Center", "Cloud Foundation Fabric", "Architecture Decision Records"] },
      { groupName: "Assessment Tooling", technologies: ["Active Assist Recommender", "Cloud Asset Inventory", "Security Command Center", "Network Intelligence Center"] },
      { groupName: "Design and Documentation", technologies: ["Terraform", "Google Cloud Architecture Diagramming Tool", "Cloud Monitoring SLOs", "Git-based ADR repositories"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Design Documentation", description: "Decisions and their rationale recorded for auditors, new joiners and future reviews.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Independent advice built on open frameworks and Google's own guidance.", classification: "operational" },
      { metric: "100%", label: "Ownership of Outputs", description: "All diagrams, scorecards and decision records belong to you.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Architecture reviews and decision records that support operational resilience testing and give internal audit clear evidence of design intent.", complianceTags: ["FCA", "PRA SS1/21"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Design reviews that check data boundaries, residency and access controls for clinical and research workloads before go-live.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Pre-launch reviews of multi-tenant designs covering scale limits, failure isolation and cost per tenant ahead of major releases.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is architecture advisory different from your Google Cloud consulting service?", answer: "Consulting covers broader engagements such as cloud strategy, landing zone design and migration planning. Architecture advisory focuses on reviewing designs and running workloads against the Well-Architected Framework, recording decisions and driving a remediation roadmap." },
      { question: "What happened to the Google Cloud Architecture Framework?", answer: "Google renamed it the Google Cloud Well-Architected Framework. The guidance is organised into pillars covering operational excellence, security, reliability, cost optimisation, performance optimisation and sustainability, and our reviews follow that structure." },
      { question: "When should we schedule a pre-launch design review?", answer: "Ideally once the target design is drafted but before build is complete, so findings can still change the design cheaply. We also recommend a short follow-up review shortly before go-live." },
      { question: "Do you implement the remediation actions?", answer: "We can. Findings can be handed to your engineering teams, delivered through our managed services, or a mix of both. Either way we track progress against the roadmap and re-review closed items." },
    ],
    businessChallenges: ["Unreviewed production workloads", "Undocumented design decisions", "Launch risk"],
    devopstrioSolution: "Independent Google Cloud architecture advisory delivering Well-Architected reviews, pre-launch design reviews, decision records and remediation roadmaps.",
    scopeOfServices: [{ title: "Well-Architected Reviews", description: "Pillar-based workload assessments." }, { title: "Design Governance", description: "Pre-launch reviews, ADRs and remediation tracking." }],
    keyCapabilities: ["Well-Architected Reviews", "Reference Architectures", "Pre-Launch Design Reviews", "Architecture Decision Records"],
    technologies: ["Google Cloud Well-Architected Framework", "Architecture Center", "Active Assist", "Cloud Asset Inventory", "Terraform"],
    businessBenefits: [{ metric: "Audit-ready", label: "Architecture Evidence", description: "Reviewed designs and recorded decisions for every in-scope workload." }],
    relatedServices: ["consulting-services", "governance", "application-modernisation", "managed-services"],
  },

  {
    id: "gcp-cost-optimization",
    slug: "cost-optimization",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Cost Optimization",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Data-driven Google Cloud cost reduction, Committed Use Discounts (CUD), BigQuery slot optimization, Spot VM adoption, and automated idle waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "Google Cloud Cost Optimization UK | Devopstrio",
    seoDescription:
      "Slash Google Cloud spend by 25-45% with certified GCP FinOps consultants. Committed Use Discounts, BigQuery slot tuning, and automated compute rightsizing.",
    heroHeadline: "Google Cloud Cost Optimization",
    heroSubheadline:
      "Eliminate Google Cloud waste, optimize Committed Use Discounts, and establish continuous financial governance across your GCP projects.",
    heroCtas: {
      primary: { label: "Request Free GCP Cost Audit", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "25-45%", label: "Average Cost Reduction", classification: "representative", disclaimer: "Achieved across client production Google Cloud environments.", approved: true },
      { value: "100%", label: "Zero Disruption", classification: "operational", disclaimer: "Rightsizing executed without degrading application performance.", approved: true },
    ],
    overviewParagraphs: [
      "Google Cloud offers powerful custom machine types and automated sustained use discounts, but unmanaged estates quickly accumulate costly waste. Over-provisioned Compute Engine VMs, forgotten persistent disks, unattached static IPs, and unoptimized BigQuery queries silently inflate monthly bills.",
      "Devopstrio delivers an ongoing Google Cloud FinOps partnership. We analyze your telemetry with Cloud Billing and Recommender, rightsize instances safely, optimize 1-year and 3-year Committed Use Discounts (CUD), and tune BigQuery slot reservations.",
    ],
    challenges: [
      "Rapidly escalating monthly Google Cloud bills without clear business unit attribution.",
      "Unmanaged BigQuery queries scanning terabytes of unnecessary data.",
      "Underutilization of Committed Use Discounts (CUD) leading to high on-demand compute rates.",
    ],
    solutionHeading: "Proactive Google Cloud FinOps",
    solutionDescription:
      "We combine automated telemetry analysis with senior engineering oversight to systematically identify waste, execute rightsizing, and secure commitment discounts.",
    differentiatorBullets: [
      "Performance-guaranteed rightsizing based on 30-day P95/P99 CPU and memory telemetry",
      "Strategic Committed Use Discount (CUD) portfolio modeling securing up to 57% discounts",
      "BigQuery query cost optimization via partitioning, clustering, and slot reservations",
    ],
    capabilities: [
      { number: "01", title: "Compute Rightsizing & Idle Elimination", description: "Analyzing Compute Engine and GKE telemetry to safely rightsize over-provisioned instances and terminate orphaned resources.", deliverables: ["Rightsizing execution matrix", "Orphaned persistent disk cleanup", "Automated non-prod shutdown scripts"] },
      { number: "02", title: "Committed Use Discounts (CUD) Management", description: "Modeling historical baseline usage to orchestrate Resource-based and Spend-based Committed Use Discounts.", deliverables: ["CUD commitment modeling", "Break-even risk analysis", "Automated coverage tracking"] },
      { number: "03", title: "BigQuery Query & Storage Optimization", description: "Implementing table partitioning, clustering, and BI Engine caching to dramatically reduce query execution costs.", deliverables: ["Query audit and optimization plan", "Partitioning & clustering implementation", "Slot reservation recommendations"] },
    ],
    inclusions: [
      { title: "Optimization Deliverables", description: "Direct actions to reduce monthly spend.", items: ["Monthly cost reduction audits", "CUD commitment management", "BigQuery query cost tuning", "Automated non-prod scheduling"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cost & Telemetry Audit", description: "Connecting to Cloud Billing and Recommender to identify immediate quick-win savings.", outcome: "GCP Cost Optimization Report." },
      { step: "02", title: "Immediate Waste Remediation", description: "Deleting orphaned disks, adjusting over-provisioning, and tuning high-cost BigQuery queries.", outcome: "15-25% immediate reduction in first billing cycle." },
      { step: "03", title: "Strategic Commitment Governance", description: "Procuring CUD commitments and enforcing labeling policies for continuous control.", outcome: "Sustained long-term cost efficiency." },
    ],
    techGroups: [
      { groupName: "Cost Tools", technologies: ["Google Cloud Billing", "Active Assist Recommender", "Cloud Billing Budgets", "Looker Studio Cost Dashboards"] },
      { groupName: "Optimization Targets", technologies: ["Committed Use Discounts (CUD)", "Spot VMs", "BigQuery Reservations", "Storage Object Lifecycle"] },
    ],
    benefits: [
      { metric: "35%+", label: "Average Bill Savings", description: "Direct reduction in monthly Google Cloud expenditure.", classification: "representative" },
      { metric: "100%", label: "Cost Transparency", description: "Accurate cost attribution by department and environment.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Lowering cloud infrastructure COGS to maximize gross margins.", complianceTags: ["FinOps Foundation"], iconType: "tech" },
    ],
    faqs: [
      { question: "What is the difference between Resource-based CUDs and Flexible Spend-based CUDs?", answer: "Resource-based CUDs offer the highest discounts (up to 57%) by committing to specific vCPU and memory quantities in a specific region. Flexible Spend-based CUDs offer lower discounts (up to 46%) but apply across multiple services and regions universally." },
    ],
    businessChallenges: ["Runaway cloud spend", "BigQuery query costs", "Underutilized commitments"],
    devopstrioSolution: "Managed GCP FinOps providing continuous rightsizing, BigQuery tuning, and CUD commitment management.",
    scopeOfServices: [{ title: "Cost Audits", description: "Telemetry-driven waste identification." }],
    keyCapabilities: ["Compute Rightsizing", "CUD Management", "BigQuery Optimization", "Storage Lifecycle"],
    technologies: ["Cloud Billing", "Active Assist Recommender", "BigQuery"],
    businessBenefits: [{ metric: "35%", label: "Average Savings", description: "Achieved across enterprise clients." }],
    relatedServices: ["finops-services", "managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "gcp-finops-services",
    slug: "finops-services",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud FinOps Services",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "PieChart",
    shortDescription:
      "An ongoing Google Cloud FinOps practice: billing export to BigQuery, label-based cost allocation, showback and chargeback, budgets, forecasting and unit economics on a regular cadence.",
    slaTier: "Managed FinOps - Monthly Cadence",
    seoTitle: "Google Cloud FinOps Services UK | GCP FinOps | Devopstrio",
    seoDescription:
      "Managed Google Cloud FinOps UK. Billing export to BigQuery, cost allocation, showback and chargeback, budgets, forecasting and unit economics.",
    heroHeadline: "Google Cloud FinOps Services: Shared Ownership of Cloud Cost",
    heroSubheadline:
      "We build and run a FinOps practice across your Google Cloud organisation, giving finance, engineering and product owners trusted cost data in BigQuery and a regular rhythm for acting on it.",
    heroCtas: {
      primary: { label: "Request a FinOps Maturity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Practice Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Monthly", label: "FinOps Reporting Cadence", classification: "operational", disclaimer: "Monthly cost, forecast and allocation reporting, with weekly anomaly review where agreed.", approved: true },
      { value: "Inform / Optimise / Operate", label: "FinOps Lifecycle", classification: "operational", disclaimer: "Practice structured around the FinOps Foundation framework phases.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on native Cloud Billing exports in your own BigQuery datasets; no proprietary billing platform.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of billing accounts, BigQuery cost data and all reports.", approved: true },
    ],
    overviewParagraphs: [
      "A one-off cost review lowers the bill for a while, then spend creeps back. Lasting control on Google Cloud needs a FinOps practice: complete cost data, allocation that teams accept, budgets they own, forecasts finance can rely on and a regular forum where decisions are made together.",
      "Devopstrio runs that practice for you. Following the FinOps Foundation framework, we enable detailed Cloud Billing export to BigQuery, build allocation on labels, tags and the resource hierarchy, deliver showback and chargeback, configure budgets and anomaly alerts, track unit economics and lead a recurring FinOps cadence. Rightsizing and Committed Use Discount purchasing sit with our Google Cloud cost optimisation service.",
    ],
    challenges: [
      "Significant Google Cloud spend that cannot be traced to a team, product or cost centre.",
      "Unlabelled projects and shared services such as networking and GKE clusters distorting reports.",
      "Forecasts that miss by wide margins and budgets nobody feels accountable for.",
      "No way to tell whether rising spend reflects business growth or inefficiency.",
    ],
    solutionHeading: "A FinOps Practice, Not a Project",
    solutionDescription:
      "We put the data, process and governance in place for continuous cloud financial management, so cost accountability sits with the teams consuming Google Cloud and every decision draws on the same billing data.",
    differentiatorBullets: [
      "Practice structured on the FinOps Foundation framework: Inform, Optimise and Operate",
      "Detailed billing export to BigQuery, with a FOCUS-aligned view for portable reporting",
      "Showback and chargeback models agreed with finance, not imposed by engineering",
      "Unit economics that relate Google Cloud spend to business measures such as cost per customer or transaction",
    ],
    capabilities: [
      {
        number: "01",
        title: "Billing Data and Cost Allocation",
        description: "Enabling standard, detailed and pricing exports to BigQuery, designing a label and tag taxonomy, enforcing it with Organisation Policies and IaC checks, and allocating shared costs such as GKE clusters using GKE cost allocation.",
        deliverables: ["Label and tag taxonomy with enforcement controls", "Shared cost allocation model", "Monthly allocation coverage report"],
      },
      {
        number: "02",
        title: "Showback, Chargeback and Reporting",
        description: "Building cost views for each audience, from engineering teams to the board, in Looker Studio or Looker on top of your BigQuery billing data, alongside the Cloud Billing FinOps hub.",
        deliverables: ["Showback or chargeback model agreed with finance", "Role-based cost dashboards", "Monthly FinOps report pack"],
      },
      {
        number: "03",
        title: "Budgets, Forecasting and Anomaly Management",
        description: "Setting Cloud Billing budgets by project, folder and label with Pub/Sub notifications, reviewing cost anomaly alerts, and maintaining a rolling forecast reconciled against actuals.",
        deliverables: ["Budget hierarchy and alert thresholds", "Rolling 12-month forecast", "Anomaly triage and root-cause notes"],
      },
      {
        number: "04",
        title: "Unit Economics and FinOps Governance",
        description: "Defining unit cost metrics by joining billing data with business data in BigQuery, running the FinOps cadence and tracking maturity against the FinOps Foundation capability model.",
        deliverables: ["Unit cost metrics and trend reporting", "FinOps cadence and forum terms of reference", "Quarterly FinOps maturity assessment"],
      },
    ],
    inclusions: [
      { title: "Inform", description: "Visibility and allocation.", items: ["Billing export to BigQuery", "Label and allocation coverage tracking", "Showback and chargeback reporting", "Role-based cost dashboards"] },
      { title: "Optimise", description: "Turning insight into decisions.", items: ["Prioritised optimisation backlog for engineering teams", "Commitment coverage and utilisation tracking", "Unit cost trend analysis", "Hand-off to cost optimisation delivery"] },
      { title: "Operate", description: "Running the practice.", items: ["Monthly FinOps review with finance and engineering", "Budget and forecast management", "Cost anomaly response", "Quarterly maturity review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "FinOps Maturity Baseline", description: "Assessing billing data, allocation coverage, reporting, forecasting and stakeholder engagement against the FinOps Foundation capabilities.", outcome: "FinOps maturity scorecard and practice roadmap." },
      { step: "02", title: "Practice Foundations", description: "Implementing BigQuery billing exports, labelling policy, shared cost allocation, budgets, dashboards and the showback or chargeback model.", outcome: "Trusted, allocated cost data for every stakeholder." },
      { step: "03", title: "Continuous FinOps Operations", description: "Running the monthly cadence, managing forecasts and anomalies, and tracking unit economics and maturity.", outcome: "Cost accountability embedded in day-to-day decisions." },
    ],
    techGroups: [
      { groupName: "Cost Data and Reporting", technologies: ["Cloud Billing Export to BigQuery", "FinOps Hub", "Looker Studio", "Looker"] },
      { groupName: "Allocation and Governance", technologies: ["Labels and Tags", "Resource Manager Hierarchy", "Organisation Policy Service", "GKE Cost Allocation"] },
      { groupName: "Budgets and Alerts", technologies: ["Cloud Billing Budgets", "Cost Anomaly Detection", "Pub/Sub Budget Notifications", "Active Assist Recommender"] },
    ],
    benefits: [
      { metric: "Monthly", label: "Decision Cadence", description: "A regular forum where finance and engineering review spend, forecasts and actions together.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native Cloud Billing data in your own BigQuery datasets that you can take anywhere.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Your billing accounts, exports and reports remain under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Chargeback models and auditable cost reporting that satisfy internal audit and support oversight of material cloud outsourcing.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Allocating shared Google Cloud and BigQuery costs across programmes, studies and research grants with clear, auditable reporting.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Unit economics that link Google Cloud spend to cost per tenant, customer or API call and protect gross margin.", complianceTags: ["SOC 2 Type II", "FinOps Foundation"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is FinOps different from your Google Cloud cost optimisation service?", answer: "Cost optimisation focuses on direct savings actions such as rightsizing, idle resource removal, BigQuery tuning and Committed Use Discount purchasing. FinOps is the ongoing practice around it: billing data, allocation, showback and chargeback, budgets, forecasting, unit economics and the regular cadence that keeps cost decisions with the teams who drive spend." },
      { question: "Why export Cloud Billing data to BigQuery?", answer: "The console reports are useful, but the detailed export to BigQuery gives resource-level cost data you can join with labels, business data and other clouds. It is the foundation for accurate allocation, custom dashboards and unit economics. Export only captures data from the point it is enabled, so we switch it on early." },
      { question: "How do you allocate shared costs such as GKE clusters and networking?", answer: "For GKE we enable GKE cost allocation so namespace and label costs appear in the billing export. For other shared services, such as Shared VPC hosts, Interconnect or security tooling, we agree allocation keys with finance and apply them in BigQuery." },
      { question: "Do we need a third-party FinOps platform?", answer: "Not usually. We build on Cloud Billing exports, BigQuery, the FinOps hub and Looker Studio. If you already use a third-party platform, we can work with it." },
    ],
    businessChallenges: ["Unallocated cloud spend", "Inaccurate forecasts", "No shared cost accountability"],
    devopstrioSolution: "Managed Google Cloud FinOps practice delivering BigQuery billing data, cost allocation, showback and chargeback, budgets, forecasting and unit economics on a monthly cadence.",
    scopeOfServices: [{ title: "Cost Allocation and Reporting", description: "Billing exports, labels, showback and chargeback." }, { title: "FinOps Operations", description: "Budgets, forecasts, anomalies and monthly reviews." }],
    keyCapabilities: ["Billing Export to BigQuery", "Showback and Chargeback", "Forecasting and Budgets", "Unit Economics"],
    technologies: ["Cloud Billing", "BigQuery", "FinOps Hub", "Looker Studio", "Organisation Policy Service"],
    businessBenefits: [{ metric: "Monthly", label: "FinOps Cadence", description: "Regular, data-led cost decisions shared by finance and engineering." }],
    relatedServices: ["cost-optimization", "governance", "bigquery-management", "managed-services"],
  },

  {
    id: "gcp-infrastructure-management",
    slug: "infrastructure-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Infrastructure Management",
    category: "infrastructure",
    badge: "Core Infrastructure",
    iconName: "Server",
    shortDescription:
      "Enterprise management of Google Cloud VPCs, Cloud Interconnect, Cloud Load Balancing, Cloud Armor, and multi-region compute infrastructure.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "Google Cloud Infrastructure Management | Devopstrio",
    seoDescription:
      "Comprehensive Google Cloud Platform infrastructure and VPC network operations. Cloud Interconnect, Cloud Load Balancing, compute fleets, and 24/7 SLA.",
    heroHeadline: "Google Cloud Infrastructure Management",
    heroSubheadline:
      "Resilient multi-region VPC architectures, high-performance global load balancing, and continuous capacity management engineered for mission-critical GCP workloads.",
    heroCtas: {
      primary: { label: "Request Infrastructure Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with a GCP Network Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-region Google Cloud network and compute architecture.", approved: true },
      { value: "< 15 min", label: "Critical Incident Response", classification: "contractual", disclaimer: "Direct senior SRE network and compute triage.", approved: true },
    ],
    overviewParagraphs: [
      "A scalable Google Cloud environment requires a resilient, secure network and compute foundation. Suboptimal VPC peering, misconfigured route tables, and improperly tuned load balancers introduce latency and compromise reliability.",
      "Devopstrio manages the complete lifecycle of your Google Cloud infrastructure. We engineer and operate Shared VPC network hubs, manage Cloud Load Balancing, oversee Cloud Interconnect links, and optimize Compute Engine and Persistent Disk fleets.",
    ],
    challenges: [
      "Complex network topologies causing routing bottlenecks across multiple Google Cloud projects.",
      "Firewall rule sprawl creating unintended exposure to internal services.",
      "Difficulty sizing and scaling storage accounts and compute instances for dynamic workloads.",
    ],
    solutionHeading: "Enterprise Google Cloud Infrastructure Stewardship",
    solutionDescription:
      "We provide 24/7 proactive monitoring, configuration management, and architectural refinement across your entire Google Cloud infrastructure stack.",
    differentiatorBullets: [
      "Shared VPC hub-and-spoke architectures with centralized security inspection",
      "Automated Google-managed SSL/TLS certificate renewal across Cloud Load Balancers",
      "Proactive Persistent Disk capacity forecasting preventing disk exhaustion and I/O bottlenecks",
    ],
    capabilities: [
      { number: "01", title: "Shared VPC & Network Administration", description: "Design, deployment, and operation of multi-project Shared VPCs, subnets, and Cloud Router configurations.", deliverables: ["VPC network topology documentation", "Cloud Router BGP optimization", "Private Service Connect setup"] },
      { number: "02", title: "Cloud Load Balancing & Traffic Routing", description: "Managing Global External HTTP(S) Load Balancers, Regional Load Balancers, and Cloud DNS.", deliverables: ["Health check configuration", "SSL offloading and cert renewal", "Multi-region traffic steering"] },
      { number: "03", title: "Cloud Armor & Perimeter Security", description: "Defending applications against DDoS and OWASP Top 10 web vulnerabilities with Cloud Armor security policies.", deliverables: ["Cloud Armor WAF rule management", "Rate limiting policies", "Adaptive protection tuning"] },
    ],
    inclusions: [
      { title: "Core Infrastructure Management", description: "Daily operations of foundational components.", items: ["VPC and subnet routing maintenance", "Cloud Interconnect and VPN tunnel monitoring", "Persistent Disk volume lifecycle", "Compute Engine capacity planning"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network & Compute Audit", description: "Assessing routing tables, firewall rules, and compute utilization.", outcome: "Infrastructure baseline report." },
      { step: "02", title: "Topology Hardening", description: "Standardizing VPCs with Private Service Connect and Cloud Armor.", outcome: "Secure, segmented GCP network foundation." },
      { step: "03", title: "Continuous Operations", description: "24/7 monitoring, capacity alerts, and configuration management.", outcome: "99.99% infrastructure availability." },
    ],
    techGroups: [
      { groupName: "Networking", technologies: ["Google Cloud VPC", "Cloud Interconnect", "Cloud Load Balancing", "Cloud DNS", "Cloud Armor"] },
      { groupName: "Compute & Storage", technologies: ["Compute Engine", "Persistent Disk", "Cloud Storage", "VM Manager"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "High availability across global regions.", classification: "contractual" },
      { metric: "100%", label: "Private Connectivity", description: "Secure access without public internet exposure.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Isolated network perimeters meeting strict regulatory requirements.", complianceTags: ["PCI-DSS", "FCA"], iconType: "finance" },
    ],
    faqs: [
      { question: "Do you manage Google Cloud Interconnect and VPN connections?", answer: "Yes. We configure and manage Dedicated/Partner Cloud Interconnect circuits, Cloud Routers, and redundant HA VPN failovers." },
    ],
    businessChallenges: ["Network complexity", "Routing failures", "Security misconfigurations"],
    devopstrioSolution: "24/7 Google Cloud Shared VPC, Cloud Interconnect, and Compute Engine operations engineered for 99.99% availability with Cloud Monitoring.",
    scopeOfServices: [{ title: "Network Operations", description: "VPC, Interconnect, and routing management." }],
    keyCapabilities: ["Shared VPCs", "Cloud Interconnect", "Cloud Load Balancing", "Cloud Armor"],
    technologies: ["Google Cloud VPC", "Cloud Interconnect", "Cloud Armor", "Cloud DNS"],
    businessBenefits: [{ metric: "99.99%", label: "Target Uptime", description: "Global multi-region resilience." }],
    relatedServices: ["network-management", "managed-services", "security-management", "backup-disaster-recovery"],
  },

  {
    id: "gcp-network-management",
    slug: "network-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Network Management",
    category: "infrastructure",
    badge: "Managed Cloud Networking",
    iconName: "Network",
    shortDescription:
      "24/7 management of Google Cloud networks: Shared VPC, Cloud Interconnect, HA VPN, Network Connectivity Center, Cloud Load Balancing, Cloud Armor and Cloud DNS.",
    slaTier: "Enterprise Network - P1 < 15 min",
    seoTitle: "Google Cloud Network Management UK | Devopstrio",
    seoDescription:
      "Managed Google Cloud networking UK. Shared VPC, Cloud Interconnect, HA VPN, Cloud Load Balancing, Cloud Armor and 24/7 network monitoring.",
    heroHeadline: "Google Cloud Network Management, Run 24/7",
    heroSubheadline:
      "We design, operate and monitor your Google Cloud network, from Shared VPC and hybrid connectivity to global load balancing and edge protection, under controlled change and contractual response times.",
    heroCtas: {
      primary: { label: "Request a Network Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with a GCP Network Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Network Incident Response", classification: "contractual", disclaimer: "Priority 1 response time for in-scope network incidents.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "For redundant network designs built to Google's 99.99% Interconnect and HA VPN topologies.", approved: true },
      { value: "24/7/365", label: "Network Monitoring", classification: "operational", disclaimer: "Continuous monitoring of connectivity, load balancers and edge security.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "All projects, network configuration and Terraform code remain client-owned.", approved: true },
    ],
    overviewParagraphs: [
      "The network underpins every Google Cloud workload, yet it is often the least documented part of the estate. Ad hoc VPC peering, inconsistent firewall rules, single-path hybrid links and unreviewed changes cause outages that are hard to diagnose and slow to fix.",
      "Devopstrio manages your Google Cloud network end to end. We design and run Shared VPC and Network Connectivity Center topologies, operate Cloud Interconnect and HA VPN, manage Cloud Load Balancing, Cloud Armor and Cloud DNS, and monitor everything around the clock with Network Intelligence Center. Compute, storage and capacity operations sit with our Google Cloud infrastructure management service.",
    ],
    challenges: [
      "Growing webs of VPC peering that hit limits and make routing hard to reason about.",
      "Hybrid connectivity with single points of failure between data centres and Google Cloud.",
      "Firewall rule sprawl and unclear ownership exposing internal services.",
      "Network changes made directly in the console without review, testing or rollback plans.",
    ],
    solutionHeading: "A Managed Network Built on Controlled Change",
    solutionDescription:
      "We define your network as code, validate every change before it ships, and watch connectivity, latency and edge security continuously, so issues are caught early and resolved by engineers who know your topology.",
    differentiatorBullets: [
      "Shared VPC and Network Connectivity Center hub designs that replace sprawling peering meshes",
      "Redundant Cloud Interconnect and HA VPN built to Google's 99.99% topologies",
      "Every change delivered through Terraform, peer review and Connectivity Tests before and after",
      "Hierarchical firewall policies and Cloud NGFW rules with clear ownership and regular review",
    ],
    capabilities: [
      {
        number: "01",
        title: "VPC and Shared VPC Design",
        description: "Designing and operating host and service projects, subnet and IP address plans, Cloud Router, Cloud NAT, Private Service Connect and hierarchical firewall policies.",
        deliverables: ["Network topology and IP address plan", "Shared VPC host and service project model", "Firewall policy hierarchy and review log"],
      },
      {
        number: "02",
        title: "Hybrid and Multi-Site Connectivity",
        description: "Running Dedicated, Partner and Cross-Cloud Interconnect, HA VPN and Network Connectivity Center hubs with VPC, hybrid and router appliance spokes.",
        deliverables: ["Redundant connectivity design and runbooks", "Cloud Router BGP configuration and failover testing", "Network Connectivity Center hub and spoke inventory"],
      },
      {
        number: "03",
        title: "Load Balancing, Edge Security and DNS",
        description: "Managing global and regional Cloud Load Balancing, Google-managed certificates, Cloud Armor security policies, Cloud CDN and Cloud DNS public and private zones.",
        deliverables: ["Load balancer and health check configuration", "Cloud Armor policy and rule tuning records", "Cloud DNS zone and forwarding documentation"],
      },
      {
        number: "04",
        title: "24/7 Monitoring and Change Control",
        description: "Monitoring with Network Intelligence Center, VPC Flow Logs and Cloud Monitoring, and running all changes through an agreed change process with pre- and post-change Connectivity Tests.",
        deliverables: ["Network monitoring dashboards and alert policies", "Change records with test evidence", "Monthly network health and capacity report"],
      },
    ],
    inclusions: [
      { title: "Design", description: "A documented, scalable network foundation.", items: ["VPC and Shared VPC architecture", "IP address management", "Network Connectivity Center topology", "Firewall policy model"] },
      { title: "Operate", description: "Day-to-day network operations.", items: ["Cloud Interconnect and HA VPN management", "Cloud Load Balancing and certificate management", "Cloud Armor policy tuning", "Cloud DNS administration"] },
      { title: "Monitor and Control", description: "Visibility and safe change.", items: ["24/7/365 network monitoring and incident response", "Network Intelligence Center analysis", "Terraform-based change control", "Monthly network health reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network Discovery and Audit", description: "Mapping VPCs, peering, hybrid links, firewall rules and load balancers using Network Topology, Network Analyzer and Firewall Insights.", outcome: "Network baseline and prioritised risk register." },
      { step: "02", title: "Topology Remediation", description: "Consolidating onto Shared VPC and Network Connectivity Center, adding redundant connectivity and bringing configuration under Terraform.", outcome: "Resilient, documented network managed as code." },
      { step: "03", title: "Managed Network Operations", description: "24/7 monitoring, incident response, controlled change and monthly health and capacity reviews.", outcome: "Stable network operations with contractual response times." },
    ],
    techGroups: [
      { groupName: "Core Networking", technologies: ["VPC and Shared VPC", "Cloud Router", "Cloud NAT", "Private Service Connect"] },
      { groupName: "Connectivity and Edge", technologies: ["Cloud Interconnect", "HA VPN", "Network Connectivity Center", "Cloud Load Balancing", "Cloud Armor", "Cloud DNS"] },
      { groupName: "Observability and Change", technologies: ["Network Intelligence Center", "VPC Flow Logs", "Cloud Monitoring", "Terraform"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Senior network engineers engaged quickly on critical connectivity incidents.", classification: "contractual" },
      { metric: "99.99%", label: "Target Availability", description: "Redundant connectivity and load balancing designed for high availability.", classification: "contractual" },
      { metric: "24/7/365", label: "Network Coverage", description: "Continuous monitoring of links, load balancers and edge security policies.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Segmented networks, private connectivity and change evidence that support operational resilience and PCI DSS network requirements.", complianceTags: ["FCA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Private connectivity between Google Cloud and HSCN or on-premises clinical systems, with controlled access to sensitive data services.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Global load balancing, Cloud Armor protection and DNS management for customer-facing platforms serving users across regions.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does this differ from your Google Cloud infrastructure management service?", answer: "Network management covers VPC design, hybrid connectivity, load balancing, Cloud Armor, DNS and network monitoring. Infrastructure management covers compute, storage and capacity operations such as Compute Engine fleets and Persistent Disk. Many clients take both." },
      { question: "Should we use VPC peering or Network Connectivity Center?", answer: "Peering works for a small number of VPCs but is not transitive and has per-network limits. For larger estates we usually recommend Shared VPC combined with Network Connectivity Center VPC spokes, which give a hub model with centralised routing." },
      { question: "How do you make hybrid connectivity highly available?", answer: "We design Cloud Interconnect and HA VPN to Google's documented redundant topologies, with connections across separate edge availability domains and Cloud Routers, and test BGP failover as part of onboarding and periodically after." },
      { question: "How are network changes controlled?", answer: "Changes are made through Terraform with peer review and an agreed change process. We run Connectivity Tests before and after each change and keep a rollback plan for every change record." },
    ],
    businessChallenges: ["Network complexity", "Single points of failure", "Uncontrolled network changes"],
    devopstrioSolution: "24/7 managed Google Cloud networking covering Shared VPC, Network Connectivity Center, Cloud Interconnect, HA VPN, load balancing, Cloud Armor and DNS under controlled change.",
    scopeOfServices: [{ title: "Network Design and Connectivity", description: "Shared VPC, Interconnect, HA VPN and Network Connectivity Center." }, { title: "Network Operations", description: "Load balancing, edge security, DNS, monitoring and change control." }],
    keyCapabilities: ["Shared VPC Design", "Cloud Interconnect and HA VPN", "Cloud Load Balancing and Cloud Armor", "24/7 Network Monitoring"],
    technologies: ["Google Cloud VPC", "Cloud Interconnect", "Network Connectivity Center", "Cloud Armor", "Network Intelligence Center"],
    businessBenefits: [{ metric: "< 15 min", label: "P1 Response", description: "Contractual response for critical network incidents." }],
    relatedServices: ["infrastructure-management", "security-management", "hybrid-cloud-management", "gke-enterprise-hybrid"],
  },

  {
    id: "gcp-cloud-migration",
    slug: "cloud-migration",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Migration",
    category: "cloud",
    badge: "Cloud Migration Practice",
    iconName: "Workflow",
    shortDescription:
      "Structured migration from on-premises VMware/Hyper-V, physical servers, and other clouds to Google Cloud Platform with zero data loss and minimal cutover downtime.",
    slaTier: "Enterprise Migration",
    seoTitle: "Google Cloud Migration Services UK | Cloud MSP | Devopstrio",
    seoDescription:
      "Enterprise Google Cloud migration UK. Seamless migration from on-premise data centres, VMware, and AWS to GCP with zero data loss and fast cutover.",
    heroHeadline: "Enterprise Google Cloud Migration Services",
    heroSubheadline:
      "De-risk your digital transformation with structured wave migrations, automated data replication, and zero-downtime cutover execution.",
    heroCtas: {
      primary: { label: "Request Cloud Migration Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Migration Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero", label: "Data Loss Target (RPO = 0)", classification: "operational", disclaimer: "Rigorous pre-cutover verification, automated continuous replication, and transactional rollback protection.", approved: true },
      { value: "< 2 hrs", label: "Average Cutover Window", classification: "representative", disclaimer: "Scheduled out-of-hours delta sync minimizing business interruption.", approved: true },
    ],
    overviewParagraphs: [
      "Migrating enterprise workloads to Google Cloud delivers high-speed global networking, advanced analytics, and reduced data centre overhead. However, without rigorous discovery and migration tooling, cutovers risk business disruption and unexpected architectural rework.",
      "Devopstrio executes structured, low-risk Google Cloud migrations. We utilize Migrate for Compute Engine and Database Migration Service (DMS) to replicate workloads continuously, conducting non-disruptive test failovers before final production cutover.",
    ],
    challenges: [
      "Hidden application dependencies risking service outages during cloud transition.",
      "Fear of lengthy cutover windows disrupting revenue-generating business operations.",
      "Complex database migrations requiring zero transactional data loss.",
    ],
    solutionHeading: "Methodical Google Cloud Migration Framework",
    solutionDescription:
      "We provide end-to-end migration management across discovery, landing zone preparation, continuous replication, and cutover execution.",
    differentiatorBullets: [
      "Continuous data replication using Migrate for Compute Engine with zero impact on running source systems",
      "Automated test cutovers validating network connectivity, application performance, and data integrity",
      "Database migration with continuous replication using Google Cloud Database Migration Service (DMS)",
    ],
    capabilities: [
      { number: "01", title: "Discovery & Wave Planning", description: "Agentless discovery of server inventory, utilization metrics, and application dependencies.", deliverables: ["Application dependency map", "Migration readiness assessment", "Wave planning schedule"] },
      { number: "02", title: "Landing Zone Preparation", description: "Deploying secure Google Cloud landing zones with Shared VPC networking and IAM controls prior to migration.", deliverables: ["Multi-project hierarchy", "Cloud Interconnect / VPN connectivity", "Security guardrails setup"] },
      { number: "03", title: "Replication & Cutover Execution", description: "Continuous background data replication and scheduled out-of-hours cutovers.", deliverables: ["Test failover validation", "Zero-data-loss production cutover", "30-day post-migration hypercare"] },
    ],
    inclusions: [
      { title: "Migration Phases", description: "Comprehensive transition coverage.", items: ["Inventory discovery & TCO modeling", "Pilot wave execution", "Production wave migrations", "Post-migration hypercare support"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess & Plan", description: "Discovery, dependency mapping, and business case justification.", outcome: "Detailed Migration Strategy & Waves." },
      { step: "02", title: "Ready & Pilot", description: "Landing zone deployment and pilot workload migration.", outcome: "Validated Google Cloud operational foundation." },
      { step: "03", title: "Migrate & Modernize", description: "Production wave execution and handoff to 24/7 managed operations.", outcome: "Fully migrated, resilient Google Cloud estate." },
    ],
    techGroups: [
      { groupName: "Migration Tools", technologies: ["Migrate for Compute Engine", "Google Cloud Database Migration Service", "Storage Transfer Service"] },
      { groupName: "Automation", technologies: ["Terraform", "Google Cloud CLI", "Python", "Cloud Build"] },
    ],
    benefits: [
      { metric: "Zero", label: "Data Loss", description: "Continuous replication safeguards all transaction logs.", classification: "contractual" },
      { metric: "100%", label: "Rollback Ready", description: "Proven rollback procedures for every cutover wave.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Low-risk migration of core financial systems under strict regulatory audit.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does Migrate for Compute Engine minimize downtime?", answer: "Migrate for Compute Engine performs continuous background data replication while your source servers remain live. The final cutover takes only minutes to shut down the source, sync final delta changes, and launch the GCP instances." },
    ],
    businessChallenges: ["Downtime risks", "Legacy hardware dependency", "Cloud skill gaps"],
    devopstrioSolution: "Structured Google Cloud migration framework ensuring zero data loss and minimal cutover windows.",
    scopeOfServices: [{ title: "Discovery & Planning", description: "Estate inventory and wave scheduling." }],
    keyCapabilities: ["Migrate for Compute Engine", "Continuous Data Sync", "Rollback Playbooks"],
    technologies: ["Migrate for Compute Engine", "Database Migration Service", "Terraform"],
    businessBenefits: [{ metric: "Zero", label: "Data Loss", description: "Ensured through continuous replication." }],
    relatedServices: ["application-modernisation", "managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "gcp-application-modernisation",
    slug: "application-modernisation",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Application Modernisation",
    category: "cloud",
    badge: "Application Modernisation Practice",
    iconName: "Boxes",
    shortDescription:
      "Refactoring applications for Google Cloud: containers on Cloud Run and GKE, event-driven design with Pub/Sub and Eventarc, managed APIs and databases, delivered incrementally.",
    slaTier: "Modernisation Programme - Phased Delivery",
    seoTitle: "Google Cloud Application Modernisation UK | Devopstrio",
    seoDescription:
      "Google Cloud application modernisation UK. Refactor to Cloud Run and GKE, event-driven Pub/Sub and Eventarc, Apigee APIs and managed databases.",
    heroHeadline: "Google Cloud Application Modernisation: Refactor Without the Big Bang",
    heroSubheadline:
      "We move your applications from monoliths and lifted-and-shifted VMs to containers, serverless services and managed data on Google Cloud, one bounded piece at a time.",
    heroCtas: {
      primary: { label: "Request an Application Portfolio Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a Modernisation Architecture Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Incremental", label: "Strangler-Fig Delivery", classification: "operational", disclaimer: "Functionality is moved in small, reversible slices behind a routing layer rather than in a single rewrite.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Containers built on open standards (OCI, Kubernetes, Knative-compatible Cloud Run) that can run elsewhere.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client owns all source code, container images, projects and data.", approved: true },
      { value: "24/7/365", label: "Post-Release Operations", classification: "operational", disclaimer: "Modernised services can transfer into our 24/7 managed operations once in production.", approved: true },
    ],
    overviewParagraphs: [
      "Moving virtual machines to Compute Engine reduces data-centre overhead, but the applications on them keep the same release friction, scaling limits and licensing costs they had on-premises. Real gains in delivery speed and running cost come from changing how the application is built: smaller deployable services, managed runtimes, asynchronous integration and databases that someone else patches.",
      "Devopstrio modernises applications on Google Cloud in measured steps. We assess your portfolio, choose the right target per component (Cloud Run, GKE or Cloud Run functions), introduce Apigee or API Gateway as a stable front door, decouple services with Pub/Sub and Eventarc, and move data to Cloud SQL, AlloyDB, Firestore or Spanner. Data-centre exit and wave-based VM migration sit with our Google Cloud migration service.",
    ],
    challenges: [
      "Monolithic applications where every change needs a full regression cycle and a weekend release window.",
      "Lifted-and-shifted VMs that cost as much to run on Google Cloud as they did on-premises.",
      "Tightly coupled, synchronous integrations where one slow system takes down several others.",
      "Self-managed databases and middleware consuming engineering time on patching and upgrades.",
    ],
    solutionHeading: "Modernise Component by Component",
    solutionDescription:
      "We decide a target architecture per component, not per application, and deliver it through the strangler-fig pattern so the existing system keeps serving users while new services take over its responsibilities.",
    differentiatorBullets: [
      "Per-component runtime decisions between Cloud Run, GKE and Cloud Run functions based on workload profile, not preference",
      "Strangler-fig migration behind Apigee, API Gateway or a load balancer, so traffic can shift back if a slice misbehaves",
      "Event-driven integration with Pub/Sub and Eventarc to remove brittle point-to-point dependencies",
      "Managed data services chosen per access pattern: Cloud SQL, AlloyDB for PostgreSQL, Firestore, Spanner or Memorystore",
    ],
    capabilities: [
      {
        number: "01",
        title: "Portfolio Assessment & Target Architecture",
        description: "Assessing each application for business value, technical debt and modernisation fit, then defining a target architecture and decomposition plan around domain boundaries.",
        deliverables: ["Application portfolio scoring (retain, replatform, refactor, replace)", "Target architecture and service decomposition map", "Sequenced modernisation roadmap"],
      },
      {
        number: "02",
        title: "Containerisation & Serverless Runtimes",
        description: "Packaging services as containers and running them on Cloud Run for request-driven workloads, GKE for complex or stateful platforms, and Cloud Run functions for lightweight event handlers.",
        deliverables: ["Container images and build definitions", "Cloud Run and GKE service configurations", "Autoscaling, concurrency and cold-start tuning"],
      },
      {
        number: "03",
        title: "APIs & Event-Driven Integration",
        description: "Placing Apigee or API Gateway in front of legacy and new services, and replacing synchronous chains with Pub/Sub topics, Eventarc triggers and Workflows orchestration.",
        deliverables: ["API facade and routing rules for strangler-fig cutover", "Pub/Sub topic and subscription design with dead-letter handling", "Event schema and contract documentation"],
      },
      {
        number: "04",
        title: "Data Modernisation",
        description: "Moving application data from self-managed databases to managed services, splitting shared schemas where services need independent ownership.",
        deliverables: ["Database target selection per service", "Schema split and data synchronisation plan", "Cutover and rollback runbooks for each data move"],
      },
    ],
    inclusions: [
      { title: "Assess", description: "Understanding what to change and why.", items: ["Application and dependency discovery", "Code and architecture review", "Modernisation fit scoring", "Business case per application"] },
      { title: "Refactor", description: "Building the new services.", items: ["Containerisation and runtime configuration", "API facade and routing layer", "Pub/Sub and Eventarc integration", "Managed database migration"] },
      { title: "Transition", description: "Retiring the old system safely.", items: ["Incremental traffic shifting", "Observability with Cloud Monitoring and Cloud Trace", "Legacy component decommissioning", "Hand-over to managed operations"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess and Prioritise", description: "Scoring the portfolio and choosing a first application where a thin slice can show value early.", outcome: "Agreed modernisation roadmap and first target slice." },
      { step: "02", title: "Build the Foundations and First Slice", description: "Setting up container build, runtime, API facade and event backbone, then moving the first capability behind it.", outcome: "First modernised service live in production alongside the legacy system." },
      { step: "03", title: "Strangle and Retire", description: "Moving further capabilities slice by slice, shifting traffic and decommissioning legacy components as they empty.", outcome: "Legacy application retired and services under managed operations." },
    ],
    techGroups: [
      { groupName: "Runtimes", technologies: ["Cloud Run", "Cloud Run functions", "Google Kubernetes Engine (GKE)", "Artifact Registry"] },
      { groupName: "APIs and Integration", technologies: ["Apigee", "API Gateway", "Pub/Sub", "Eventarc", "Workflows"] },
      { groupName: "Managed Data", technologies: ["Cloud SQL", "AlloyDB for PostgreSQL", "Firestore", "Spanner", "Memorystore"] },
    ],
    benefits: [
      { metric: "Incremental", label: "Lower-Risk Change", description: "Each slice is small enough to release, observe and roll back independently.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open container standards and portable application code.", classification: "operational" },
      { metric: "100%", label: "Code Ownership", description: "All source, images and infrastructure definitions stay in your repositories and projects.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Decoupling core banking and payments integrations with APIs and events while legacy platforms stay in service, with change controls suited to FCA and PRA operational resilience expectations.", complianceTags: ["FCA", "PRA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Exposing clinical and research systems through managed APIs and modernising patient-facing services without disrupting existing integrations.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Breaking up monolithic SaaS platforms into independently deployable services on Cloud Run and GKE to support faster releases and per-tenant scaling.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your Google Cloud migration service?", answer: "Migration moves existing servers and databases into Google Cloud in planned waves, usually with minimal change. Application modernisation changes the application itself: breaking it into services, moving it onto Cloud Run or GKE, adding APIs and events, and adopting managed databases." },
      { question: "Should we use Cloud Run or GKE?", answer: "Cloud Run suits stateless, request- or event-driven services where you want Google to manage the platform and scale to zero. GKE suits workloads that need fine-grained control over networking, scheduling, stateful sets or service mesh. Many estates use both, and we decide per component." },
      { question: "What is the strangler-fig pattern?", answer: "It is a way of replacing a legacy system gradually. A routing layer, such as Apigee or a load balancer, sits in front of the old application. New services take over individual capabilities and traffic for those paths is redirected to them, until the legacy system has nothing left to do and can be switched off." },
      { question: "Do we have to rewrite everything?", answer: "No. Some components are best kept as they are or simply containerised. We focus refactoring effort where it gives the most return, such as frequently changed or scaling-constrained parts of the application." },
    ],
    businessChallenges: ["Slow, risky monolith releases", "Lift-and-shift costs not reducing", "Brittle synchronous integrations"],
    devopstrioSolution: "Incremental Google Cloud application modernisation using Cloud Run, GKE, Apigee, Pub/Sub, Eventarc and managed databases, delivered through the strangler-fig pattern.",
    scopeOfServices: [{ title: "Assessment & Architecture", description: "Portfolio scoring, decomposition and target design." }, { title: "Refactoring & Transition", description: "Containers, APIs, events, managed data and legacy retirement." }],
    keyCapabilities: ["Cloud Run & GKE Refactoring", "Apigee & API Gateway", "Pub/Sub & Eventarc", "Strangler-Fig Migration"],
    technologies: ["Cloud Run", "GKE", "Apigee", "Pub/Sub", "Eventarc", "AlloyDB"],
    businessBenefits: [{ metric: "Incremental", label: "Lower-Risk Change", description: "Small, reversible releases instead of a single rewrite." }],
    relatedServices: ["cloud-migration", "kubernetes-management", "ci-cd-pipelines", "alloydb-management"],
  },

  {
    id: "gcp-security-management",
    slug: "security-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Security Command Center",
    category: "cybersecurity",
    badge: "Cloud Security Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "Enterprise Security Command Center (SCC) management, Cloud Armor DDoS defense, VPC Service Controls, Cloud IAM governance, and 24/7 SOC surveillance.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Google Cloud Security Command Center | Devopstrio",
    seoDescription:
      "Managed Google Cloud security UK. 24/7 Security Command Center Premium, Chronicle SIEM, Cloud Armor DDoS defense, and continuous compliance audit reports.",
    heroHeadline: "Google Cloud Security Management",
    heroSubheadline:
      "Continuous threat intelligence, Security Command Center surveillance, and Zero-Trust identity governance engineered by certified cloud security architects.",
    heroCtas: {
      primary: { label: "Request GCP Security Posture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule SOC Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Critical Threat Triage SLA", classification: "contractual", disclaimer: "24/7 continuous SOC surveillance and automated containment.", approved: true },
      { value: "100%", label: "Zero-Trust Alignment", classification: "operational", disclaimer: "BeyondCorp identity and VPC Service Controls enforcement.", approved: true },
    ],
    overviewParagraphs: [
      "Securing Google Cloud Platform requires comprehensive visibility across project hierarchies, service accounts, and data perimeters. Cloud misconfigurations and exposed API credentials can lead to data leaks within minutes if not continuously monitored.",
      "Devopstrio delivers 24/7 managed Google Cloud security. We operate Security Command Center (SCC) Premium as a centralized posture dashboard, enforce VPC Service Controls to prevent data exfiltration, deploy Cloud Armor rules, and enforce least-privilege access using Cloud IAM.",
    ],
    challenges: [
      "Inability to detect compromised service accounts or anomalous API activity in real time.",
      "Risk of sensitive data exfiltration from Cloud Storage and BigQuery via misconfigured permissions.",
      "Compliance audit failures due to non-standardized project configurations and missing audit logs.",
    ],
    solutionHeading: "24/7 Managed Google Cloud Threat Defense",
    solutionDescription:
      "We deliver unified Cloud Security Posture Management (CSPM) and threat detection backed by our 24/7 Security Operations Centre.",
    differentiatorBullets: [
      "Turnkey Security Command Center (SCC) Premium threat monitoring across all projects",
      "VPC Service Controls engineering creating cryptographic security perimeters around sensitive data",
      "Continuous compliance mapping against CIS Google Cloud Foundations Benchmark and ISO 27001",
    ],
    capabilities: [
      { number: "01", title: "Security Command Center (SCC) Operations", description: "Continuous intelligent threat detection analyzing Cloud Logging, VPC Flow Logs, and DNS logs.", deliverables: ["Automated SCC threat triage", "Security findings consolidation", "24/7 SOC incident escalation"] },
      { number: "02", title: "VPC Service Controls & Data Loss Prevention", description: "Configuring security perimeters and Cloud DLP to prevent unauthorized data transfers out of Cloud Storage and BigQuery.", deliverables: ["Service perimeter configuration", "Cloud DLP inspection rules", "Egress audit reports"] },
      { number: "03", title: "Cloud Armor & Perimeter Shielding", description: "Deploying and managing Cloud Armor security policies, rate limiting, and bot protection across Load Balancers.", deliverables: ["Custom Cloud Armor WAF rules", "Adaptive Protection tuning", "Automated IP blocking"] },
    ],
    inclusions: [
      { title: "Managed Security Services", description: "Core security operational deliverables.", items: ["Security Command Center 24/7 monitoring", "VPC Service Controls administration", "Weekly vulnerability reports", "Monthly executive compliance reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Security Baseline Audit", description: "Assessing current IAM roles, Cloud Storage permissions, and SCC findings.", outcome: "GCP Security Posture & Gap Report." },
      { step: "02", title: "SCC & Cloud Armor Deployment", description: "Enabling organization-wide SCC and deploying managed Cloud Armor rule sets.", outcome: "Fully operational cloud threat detection." },
      { step: "03", title: "24/7 SOC Surveillance", description: "Continuous monitoring, threat hunting, and automated containment.", outcome: "Rapid threat mitigation and audit readiness." },
    ],
    techGroups: [
      { groupName: "SIEM & Posture", technologies: ["Security Command Center (SCC)", "Cloud Logging", "Cloud Asset Inventory", "Eventarc"] },
      { groupName: "Identity & Perimeter", technologies: ["Cloud IAM", "VPC Service Controls", "Cloud Armor", "Cloud KMS"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Threat Triage SLA", description: "Rapid response to critical cloud alerts.", classification: "contractual" },
      { metric: "100%", label: "CIS Benchmark", description: "Compliance with CIS Google Cloud Foundations.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA and PCI-DSS compliant cloud security monitoring.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does VPC Service Controls prevent data exfiltration?", answer: "VPC Service Controls creates an isolated perimeter around Google-managed services (like Cloud Storage and BigQuery), preventing data from being copied to unauthorized external projects or accounts even if IAM credentials are stolen." },
    ],
    businessChallenges: ["Cloud breaches", "IAM sprawl", "Data exfiltration risks"],
    devopstrioSolution: "24/7 Security Command Center and VPC Service Controls management providing continuous threat containment.",
    scopeOfServices: [{ title: "Threat Detection", description: "24/7 SCC alert surveillance." }],
    keyCapabilities: ["Security Command Center", "VPC Service Controls", "Cloud Armor", "Cloud IAM"],
    technologies: ["Security Command Center", "Cloud Armor", "Cloud KMS", "VPC Service Controls"],
    businessBenefits: [{ metric: "< 15m", label: "Triage SLA", description: "Immediate threat containment." }],
    relatedServices: ["governance", "managed-services", "consulting-services", "devops-management"],
  },

  {
    id: "gcp-governance",
    slug: "governance",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Governance",
    category: "cybersecurity",
    badge: "Cloud Governance Practice",
    iconName: "Scale",
    shortDescription:
      "Google Cloud governance: resource hierarchy, Organisation Policy guardrails, IAM standards, tagging and audit evidence that keep your estate compliant as it grows.",
    slaTier: "Managed Governance - Monthly Review",
    seoTitle: "Google Cloud Governance UK | Policy and IAM | Devopstrio",
    seoDescription:
      "Managed Google Cloud governance UK. Resource hierarchy, Organisation Policy, IAM Conditions, Assured Workloads, tagging and audit evidence for ISO 27001.",
    heroHeadline: "Google Cloud Governance: Guardrails That Scale With Your Estate",
    heroSubheadline:
      "We design and run the organisation structure, policies, access model and evidence trail that keep every Google Cloud project compliant from the day it is created.",
    heroCtas: {
      primary: { label: "Request a Governance Baseline Review", href: "/request-it-assessment" },
      secondary: { label: "Book a Governance Design Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Monthly", label: "Governance Review Cadence", classification: "operational", disclaimer: "Monthly policy, access and compliance posture review with your stakeholders.", approved: true },
      { value: "Audit-ready", label: "Evidence Trail", classification: "operational", disclaimer: "Audit logs, policy state and access reviews retained and mapped to agreed control frameworks.", approved: true },
      { value: "100%", label: "Client Organisation Sovereignty", classification: "operational", disclaimer: "Client retains ownership of the Google Cloud organisation, billing accounts and all logs.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Governance built on native Google Cloud controls and Terraform you keep.", approved: true },
    ],
    overviewParagraphs: [
      "Google Cloud estates rarely start with a plan. Projects appear under individual users, service accounts collect broad roles, labels are inconsistent and nobody can say with confidence which resources hold personal data or which regions they run in. When an auditor asks for evidence, it is assembled by hand.",
      "Devopstrio puts structure and control around your estate. We design the organisation, folder and project hierarchy, enforce guardrails with Organisation Policy constraints, define IAM standards using groups, IAM Conditions and deny policies, apply Assured Workloads where data residency matters, set tagging standards and keep audit evidence mapped to ISO 27001, the CIS Google Cloud Foundations Benchmark and NCSC Cloud Security Principles. 24/7 threat detection and SOC response sit with our Google Cloud security management service.",
    ],
    challenges: [
      "Projects created outside any folder structure, with no consistent owner, environment or cost centre.",
      "Primitive roles such as Owner and Editor granted widely, and service account keys that never expire.",
      "Resources deployed in regions or with public access that breach internal policy or customer contracts.",
      "Compliance evidence gathered manually before each audit, with gaps that are hard to explain.",
    ],
    solutionHeading: "Preventive Controls First, Evidence Always",
    solutionDescription:
      "We prefer guardrails that stop non-compliant configuration being created over alerts that report it afterwards, and we keep the evidence that proves those guardrails were in place.",
    differentiatorBullets: [
      "Resource hierarchy designed around environments, business units and data sensitivity so policy inherits cleanly",
      "Organisation Policy constraints, including custom constraints, applied at folder level and tested before enforcement",
      "Group-based IAM with IAM Conditions, deny policies and regular access reviews driven by IAM recommender",
      "Control mapping to ISO 27001, CIS Google Cloud Foundations Benchmark and NCSC Cloud Security Principles",
    ],
    capabilities: [
      {
        number: "01",
        title: "Resource Hierarchy & Landing Zone Governance",
        description: "Designing the organisation, folder and project structure, project creation process and naming standards, and maintaining them as code.",
        deliverables: ["Resource hierarchy design and rationale", "Project factory with mandatory metadata", "Naming and environment standards"],
      },
      {
        number: "02",
        title: "Organisation Policy Guardrails",
        description: "Applying predefined and custom Organisation Policy constraints for resource locations, external IP addresses, public storage access, service account key creation and allowed services, with dry-run testing before enforcement.",
        deliverables: ["Organisation Policy baseline per folder", "Custom constraint definitions", "Exception register with expiry dates"],
      },
      {
        number: "03",
        title: "IAM Standards & Access Reviews",
        description: "Defining a role model based on groups and predefined or custom roles, using IAM Conditions for time-bound and resource-scoped access, deny policies for high-risk permissions, and Workload Identity in place of service account keys.",
        deliverables: ["IAM role model and group design", "Deny policy and condition library", "Quarterly access review reports"],
      },
      {
        number: "04",
        title: "Compliance Posture, Tagging & Audit Evidence",
        description: "Configuring Security Command Center posture and compliance reporting, Assured Workloads where required, tags and labels standards, and centralised Cloud Audit Logs with locked retention.",
        deliverables: ["Control framework mapping and posture report", "Tag and label standard with enforcement", "Centralised audit log sinks and retention policy"],
      },
    ],
    inclusions: [
      { title: "Structure", description: "A hierarchy that policy can rely on.", items: ["Organisation and folder design", "Project factory and ownership metadata", "Tags and labels standards", "Billing account structure"] },
      { title: "Control", description: "Preventive guardrails and access.", items: ["Organisation Policy constraints", "IAM role model, Conditions and deny policies", "Assured Workloads configuration where required", "Policy exceptions management"] },
      { title: "Evidence", description: "Proof for auditors and boards.", items: ["Cloud Audit Logs centralisation", "Security Command Center compliance reporting", "Quarterly access reviews", "Monthly governance report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Governance Baseline", description: "Reviewing hierarchy, policies, IAM bindings, tagging and logging against your obligations and chosen control frameworks.", outcome: "Gap report and prioritised governance roadmap." },
      { step: "02", title: "Guardrail Implementation", description: "Restructuring the hierarchy, applying Organisation Policy in dry-run then enforce mode, tightening IAM and centralising audit logs, all as code.", outcome: "Preventive controls in place with tested exceptions." },
      { step: "03", title: "Continuous Governance", description: "Monthly posture reviews, quarterly access reviews, exception expiry tracking and policy updates as Google Cloud services change.", outcome: "Sustained, evidenced compliance as the estate grows." },
    ],
    techGroups: [
      { groupName: "Hierarchy and Policy", technologies: ["Resource Manager", "Organisation Policy Service", "Custom Constraints", "Resource Manager Tags"] },
      { groupName: "Identity and Access", technologies: ["Cloud IAM", "IAM Conditions", "IAM Deny Policies", "Policy Intelligence (IAM Recommender, Policy Analyzer)", "Workload Identity Federation"] },
      { groupName: "Compliance and Evidence", technologies: ["Security Command Center", "Assured Workloads", "Cloud Audit Logs", "Cloud Asset Inventory", "Access Transparency"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Continuous Evidence", description: "Policy state, access reviews and audit logs available when auditors ask, not assembled afterwards.", classification: "operational" },
      { metric: "Monthly", label: "Governance Cadence", description: "Regular review of posture, exceptions and access with your risk and engineering leads.", classification: "operational" },
      { metric: "100%", label: "Organisation Ownership", description: "Your organisation, policies and logs stay under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Resource location constraints, segregated environments and access evidence that support FCA and PRA operational resilience and outsourcing expectations.", complianceTags: ["FCA", "PRA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "UK data residency controls, restricted access to patient and research data, and audit trails aligned to the NHS Data Security and Protection Toolkit.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Repeatable governance across many projects and customer environments, with evidence that supports SOC 2 and ISO 27001 audits.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does this differ from your Google Cloud security management service?", answer: "Security management focuses on detecting and responding to threats: Security Command Center findings, SOC monitoring, Cloud Armor and VPC Service Controls. Governance focuses on structure and compliance: the resource hierarchy, Organisation Policy, IAM standards, tagging and the audit evidence that shows controls are in place." },
      { question: "Will applying Organisation Policy constraints break existing workloads?", answer: "We first run constraints in dry-run mode and review violations with workload owners. Only once exceptions are agreed and recorded do we move to enforcement, folder by folder." },
      { question: "Do we need Assured Workloads?", answer: "Assured Workloads is useful when you need enforced data residency, personnel access controls or a specific compliance regime for a set of projects. Many organisations meet their requirements with resource location constraints and standard controls, and we advise based on your contractual and regulatory obligations." },
      { question: "What is the difference between labels and tags on Google Cloud?", answer: "Labels are key-value metadata mainly used for cost reporting and filtering. Tags are managed through Resource Manager, inherited down the hierarchy and can be referenced in Organisation Policy and IAM Conditions, so they are used for access and policy decisions. We define standards for both." },
    ],
    businessChallenges: ["Unstructured project sprawl", "Over-privileged IAM", "Manual audit evidence"],
    devopstrioSolution: "Managed Google Cloud governance covering resource hierarchy, Organisation Policy, IAM standards, Assured Workloads, tagging and audit evidence mapped to ISO 27001, CIS and NCSC principles.",
    scopeOfServices: [{ title: "Hierarchy & Guardrails", description: "Organisation design, Organisation Policy and tagging standards." }, { title: "Access & Evidence", description: "IAM standards, access reviews, audit logs and compliance reporting." }],
    keyCapabilities: ["Organisation Policy", "IAM Conditions & Deny Policies", "Assured Workloads", "Audit Evidence"],
    technologies: ["Organisation Policy Service", "Cloud IAM", "Assured Workloads", "Security Command Center", "Cloud Audit Logs"],
    businessBenefits: [{ metric: "Audit-ready", label: "Continuous Evidence", description: "Controls and access evidenced throughout the year." }],
    relatedServices: ["security-management", "finops-services", "architecture-advisory", "automation"],
  },

  {
    id: "gcp-devops-management",
    slug: "devops-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud DevOps Services",
    category: "devops",
    badge: "Platform Engineering",
    iconName: "Terminal",
    shortDescription:
      "Enterprise Google Cloud Build automation, GitHub Actions, Terraform & Config Connector infrastructure automation, and developer platform engineering.",
    slaTier: "Platform Engineering",
    seoTitle: "Google Cloud DevOps Services UK | Devopstrio",
    seoDescription:
      "Enterprise Google Cloud DevOps management UK. Cloud Build pipelines, Terraform automation, Artifact Registry, Config Connector, and developer platforms.",
    heroHeadline: "Google Cloud DevOps Services",
    heroSubheadline:
      "Accelerate release velocity, automate deployment governance, and standardize infrastructure with modern GitOps and Terraform automation.",
    heroCtas: {
      primary: { label: "Request DevOps Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Platform Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "10x", label: "Deployment Frequency", classification: "representative", disclaimer: "Enabled via standardized automated CI/CD release pipelines.", approved: true },
      { value: "100%", label: "Infrastructure as Code", classification: "operational", disclaimer: "Zero manual console changes; all resources declared in code.", approved: true },
    ],
    overviewParagraphs: [
      "Modern engineering organizations require automated, reliable deployment pipelines to deliver software at speed. Manual console edits, fragile build scripts, and unversioned infrastructure configs create bottlenecks and introduce production outages.",
      "Devopstrio manages and modernizes your Google Cloud DevOps workflows. We build self-healing CI/CD pipelines, implement secure container registries (Artifact Registry), automate Infrastructure as Code with Terraform and Config Connector, and manage auto-scaling build runners.",
    ],
    challenges: [
      "Slow, manual deployment processes delaying feature delivery to customers.",
      "Configuration drift caused by developers making direct Google Cloud console edits.",
      "Lack of automated security scanning (SAST/DAST) in deployment pipelines.",
    ],
    solutionHeading: "Turnkey Platform Engineering",
    solutionDescription:
      "We establish secure, scalable developer platforms that empower your engineers to deploy safely with automated governance.",
    differentiatorBullets: [
      "Standardized multi-stage pipelines with automated approval gates and canary rollouts",
      "GitOps-driven infrastructure management using Terraform and Config Connector",
      "Integrated pipeline security scanning using Artifact Analysis and Binary Authorization",
    ],
    capabilities: [
      { number: "01", title: "CI/CD Pipeline Engineering", description: "Designing and maintaining production pipelines in Cloud Build and GitHub Actions with automated testing.", deliverables: ["Multi-stage pipeline templates", "Automated artifact publishing", "Zero-downtime release strategies"] },
      { number: "02", title: "Infrastructure as Code (IaC) Automation", description: "Modular Terraform and Config Connector architectures with automated state management and drift detection.", deliverables: ["Modular IaC component libraries", "Automated plan/apply pipelines", "Drift detection reporting"] },
      { number: "03", title: "DevSecOps & Supply Chain Security", description: "Embedding secret scanning, dependency analysis, and container vulnerability scanning into the build lifecycle.", deliverables: ["Automated SAST/SCA gate enforcement", "Binary Authorization policy enforcement", "Secret Manager integration"] },
    ],
    inclusions: [
      { title: "Platform Management", description: "Comprehensive DevOps operations.", items: ["Cloud Build/GitHub Actions administration", "Build runner pool management", "Pipeline troubleshooting support", "IaC repository maintenance"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "DevOps Maturity Assessment", description: "Auditing release frequency, pipeline reliability, and security gates.", outcome: "DevOps Modernization Roadmap." },
      { step: "02", title: "Pipeline Standardization", description: "Implementing modular IaC and reusable CI/CD pipeline templates.", outcome: "Automated, secure build and deployment workflows." },
      { step: "03", title: "Ongoing Platform SRE", description: "Managing runner infrastructure, pipeline monitoring, and continuous optimization.", outcome: "Rapid, zero-friction software delivery." },
    ],
    techGroups: [
      { groupName: "DevOps & CI/CD", technologies: ["Cloud Build", "Cloud Deploy", "GitHub Actions", "GitLab CI"] },
      { groupName: "IaC & Automation", technologies: ["Terraform", "Terragrunt", "Config Connector", "Google Cloud CLI"] },
      { groupName: "Containers & Registries", technologies: ["Artifact Registry", "Docker", "Helm", "Binary Authorization"] },
    ],
    benefits: [
      { metric: "10x", label: "Release Velocity", description: "Accelerate software delivery to production.", classification: "representative" },
      { metric: "Zero", label: "Configuration Drift", description: "100% Infrastructure as Code enforcement.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Continuous delivery architectures for high-velocity software engineering.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Do you support GitHub Actions as well as native Google Cloud Build?", answer: "Yes. We support both Google native tools (Cloud Build, Cloud Deploy) and modern Git-native platforms like GitHub Actions and GitLab CI." },
    ],
    businessChallenges: ["Manual releases", "Deployment failures", "Inconsistent infrastructure"],
    devopstrioSolution: "Managed platform engineering delivering automated Google Cloud Build, Cloud Deploy, and production-ready Terraform and Config Connector IaC.",
    scopeOfServices: [{ title: "Pipeline Management", description: "CI/CD build and release automation." }],
    keyCapabilities: ["Cloud Build", "GitHub Actions", "Terraform / Config Connector", "DevSecOps"],
    technologies: ["Cloud Build", "Terraform", "Artifact Registry", "GitHub Actions"],
    businessBenefits: [{ metric: "10x", label: "Release Speed", description: "Automated delivery pipelines." }],
    relatedServices: ["ci-cd-pipelines", "automation", "kubernetes-management", "managed-services", "security-management"],
  },

  {
    id: "gcp-ci-cd-pipelines",
    slug: "ci-cd-pipelines",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud CI/CD Pipelines",
    category: "devops",
    badge: "Software Delivery Practice",
    iconName: "GitBranch",
    shortDescription:
      "Secure Google Cloud CI/CD pipelines with Cloud Build, Cloud Deploy and Artifact Registry, keyless GitHub and GitLab integration, canary releases and DORA metrics.",
    slaTier: "Managed Pipelines - Platform Support",
    seoTitle: "Google Cloud CI/CD Pipelines UK | Cloud Build | Devopstrio",
    seoDescription:
      "Managed Google Cloud CI/CD UK. Cloud Build, Cloud Deploy canary releases, Artifact Registry, Binary Authorization and keyless GitHub Actions pipelines.",
    heroHeadline: "Google Cloud CI/CD Pipelines: Ship Often, Roll Out Safely",
    heroSubheadline:
      "We build and run the pipelines that take code from commit to production on Google Cloud, with security checks, signed artefacts and progressive delivery built in.",
    heroCtas: {
      primary: { label: "Request a Pipeline Review", href: "/request-it-assessment" },
      secondary: { label: "Book a CI/CD Design Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Keyless", label: "Pipeline Authentication", classification: "operational", disclaimer: "External CI systems authenticate to Google Cloud through Workload Identity Federation rather than long-lived service account keys.", approved: true },
      { value: "Monthly", label: "DORA Metrics Reporting", classification: "operational", disclaimer: "Deployment frequency, lead time, change failure rate and recovery time reported monthly where pipeline data is available.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Pipeline definitions stored in your repositories and portable across CI platforms.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client owns all repositories, registries, pipelines and projects.", approved: true },
    ],
    overviewParagraphs: [
      "Many teams on Google Cloud still release by hand, or through pipelines that grew one script at a time. Service account keys sit in CI secrets, images are built on developer laptops, nobody can prove what is running in production, and a bad release goes to every user at once.",
      "Devopstrio designs and manages CI/CD pipelines for Google Cloud. We build with Cloud Build or your existing GitHub Actions and GitLab CI, authenticate through Workload Identity Federation, store and scan artefacts in Artifact Registry, enforce Binary Authorization at deploy time and release through Cloud Deploy with canary and approval stages. Infrastructure and operations automation, such as Terraform estates and runbooks, sits with our Google Cloud automation service.",
    ],
    challenges: [
      "Manual or inconsistent releases that depend on one engineer and happen out of hours.",
      "Long-lived service account keys stored in CI systems, creating a credential exposure risk.",
      "No guarantee that what runs in production was built from reviewed code and scanned for vulnerabilities.",
      "Releases go to all users at once, so a defect reaches everyone before it is noticed.",
    ],
    solutionHeading: "Pipelines as a Managed Product",
    solutionDescription:
      "We treat your delivery pipelines as a product with standards, templates and support, so every team gets secure builds, traceable artefacts and safe rollouts without designing them from scratch.",
    differentiatorBullets: [
      "Reusable pipeline templates for Cloud Build, GitHub Actions and GitLab CI, versioned in your repositories",
      "Keyless authentication with Workload Identity Federation and least-privilege deployer service accounts",
      "Supply chain controls: vulnerability scanning in Artifact Registry, build provenance and Binary Authorization",
      "Progressive delivery with Cloud Deploy canary releases, approvals, verification and one-step rollback",
    ],
    capabilities: [
      {
        number: "01",
        title: "Build Pipelines & Artefact Management",
        description: "Implementing build, test and packaging pipelines in Cloud Build, GitHub Actions or GitLab CI, publishing container images and packages to Artifact Registry with retention and clean-up policies.",
        deliverables: ["Reusable build pipeline templates", "Artifact Registry repository design and clean-up policies", "Build caching and private worker pool configuration"],
      },
      {
        number: "02",
        title: "Progressive Delivery with Cloud Deploy",
        description: "Defining delivery pipelines and targets for Cloud Run and GKE, with canary or staged rollouts, approval gates, deploy verification and automated promotion between environments.",
        deliverables: ["Cloud Deploy delivery pipelines and target definitions", "Canary and approval strategy per service", "Rollback runbooks and verification jobs"],
      },
      {
        number: "03",
        title: "Pipeline Security & Supply Chain Controls",
        description: "Adding secret, dependency and container scanning to pipelines, generating build provenance and enforcing Binary Authorization so only attested images can be deployed.",
        deliverables: ["Security scanning gates (SAST, SCA, container scanning)", "Binary Authorization policies and attestors", "Workload Identity Federation configuration for external CI"],
      },
      {
        number: "04",
        title: "Delivery Metrics & Pipeline Operations",
        description: "Measuring the four DORA metrics from pipeline and incident data, monitoring pipeline health and supporting teams when builds or deployments fail.",
        deliverables: ["DORA metrics dashboard", "Pipeline failure alerting and triage", "Monthly delivery performance report"],
      },
    ],
    inclusions: [
      { title: "Build", description: "From commit to signed artefact.", items: ["Build and test pipeline templates", "Artifact Registry management", "Dependency and container scanning", "Build provenance generation"] },
      { title: "Deploy", description: "From artefact to production.", items: ["Cloud Deploy pipelines for Cloud Run and GKE", "Canary and staged rollouts", "Approval gates and deploy verification", "Binary Authorization enforcement"] },
      { title: "Operate", description: "Keeping delivery healthy.", items: ["Pipeline monitoring and failure triage", "Template updates and version management", "DORA metrics reporting", "Monthly delivery review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Delivery Assessment", description: "Reviewing current build and release processes, credential handling, security gates and DORA baseline.", outcome: "Pipeline maturity report and target delivery design." },
      { step: "02", title: "Pipeline Rollout", description: "Implementing templates, keyless authentication, Artifact Registry, Binary Authorization and Cloud Deploy, starting with one service and expanding.", outcome: "Secure, repeatable pipelines adopted by product teams." },
      { step: "03", title: "Managed Pipeline Operations", description: "Supporting pipeline failures, maintaining templates, tracking DORA metrics and refining rollout strategies.", outcome: "Frequent, low-risk releases with measurable delivery performance." },
    ],
    techGroups: [
      { groupName: "Build and Source", technologies: ["Cloud Build", "GitHub Actions", "GitLab CI", "Developer Connect"] },
      { groupName: "Release and Runtime", technologies: ["Cloud Deploy", "Cloud Run", "Google Kubernetes Engine (GKE)", "Skaffold"] },
      { groupName: "Supply Chain Security", technologies: ["Artifact Registry", "Artifact Analysis", "Binary Authorization", "Workload Identity Federation", "Secret Manager"] },
    ],
    benefits: [
      { metric: "Keyless", label: "Safer Credentials", description: "No long-lived service account keys stored in CI systems.", classification: "operational" },
      { metric: "Tested", label: "Rollback Paths", description: "Every Cloud Deploy pipeline has a documented and exercised rollback route.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Pipeline code lives in your repositories and works with the CI platform you choose.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Approval gates, segregation of duties and traceable artefacts that support change management and audit expectations from the FCA and PRA.", complianceTags: ["FCA", "PRA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Controlled, auditable release processes for patient-facing and clinical systems, with vulnerability scanning before deployment.", complianceTags: ["NHS DSPT", "DCB0129"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "High-frequency delivery with canary releases and DORA metrics, giving product teams speed without sacrificing stability.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Do we have to move from GitHub Actions or GitLab to Cloud Build?", answer: "No. We can keep your existing CI platform and connect it to Google Cloud through Workload Identity Federation, then use Cloud Deploy and Artifact Registry for release and artefact management. Cloud Build is a good fit when you want builds to run inside your Google Cloud projects or private network." },
      { question: "How does a canary release work with Cloud Deploy?", answer: "Cloud Deploy shifts a percentage of traffic, or a portion of pods on GKE, to the new version, runs verification checks and waits for approval or automated promotion before moving to the next stage. If problems appear, the release is rolled back to the previous version." },
      { question: "What does Binary Authorization add?", answer: "Binary Authorization checks at deploy time that a container image carries the required attestations, for example that it was built by your trusted pipeline and passed vulnerability scanning. Images without them are blocked from running on GKE or Cloud Run." },
      { question: "How is this different from your Google Cloud DevOps service?", answer: "Our DevOps service covers the wider platform engineering practice and operating model. This service focuses specifically on application build and release pipelines: CI, artefacts, supply chain security and progressive delivery." },
    ],
    businessChallenges: ["Manual, risky releases", "Long-lived CI credentials", "Untraceable production artefacts"],
    devopstrioSolution: "Managed Google Cloud CI/CD pipelines using Cloud Build, Cloud Deploy, Artifact Registry and Binary Authorization, with keyless external CI and DORA metrics.",
    scopeOfServices: [{ title: "Build & Supply Chain", description: "Pipelines, artefacts, scanning and provenance." }, { title: "Release & Operations", description: "Progressive delivery, rollback and DORA reporting." }],
    keyCapabilities: ["Cloud Build Pipelines", "Cloud Deploy Canary Releases", "Binary Authorization", "Workload Identity Federation"],
    technologies: ["Cloud Build", "Cloud Deploy", "Artifact Registry", "Binary Authorization", "GitHub Actions"],
    businessBenefits: [{ metric: "Keyless", label: "Safer Credentials", description: "External CI authenticates without stored service account keys." }],
    relatedServices: ["devops-management", "automation", "kubernetes-management", "application-modernisation"],
  },

  {
    id: "gcp-automation",
    slug: "automation",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Automation",
    category: "devops",
    badge: "Infrastructure Automation Practice",
    iconName: "Bot",
    shortDescription:
      "Google Cloud infrastructure and operations automation with Terraform, Config Connector, Infrastructure Manager, Workflows and event-driven runbooks that cut manual toil.",
    slaTier: "Managed Automation - Platform Support",
    seoTitle: "Google Cloud Automation UK | Terraform and IaC | Devopstrio",
    seoDescription:
      "Google Cloud automation UK. Terraform, Config Connector, Infrastructure Manager, Workflows, Cloud Scheduler, policy-as-code and drift detection.",
    heroHeadline: "Google Cloud Automation: Less Toil, Fewer Manual Changes",
    heroSubheadline:
      "We codify your Google Cloud infrastructure and automate routine operations, so environments are consistent, changes are reviewed and engineers spend less time on repetitive tasks.",
    heroCtas: {
      primary: { label: "Request an Automation Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an Automation Design Session", href: "/request-consultation" },
    },
    claims: [
      { value: "24/7/365", label: "Automated Operations Coverage", classification: "operational", disclaimer: "Scheduled and event-driven runbooks operate continuously, backed by our 24/7 operations team.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Applies to production incidents on managed infrastructure under a managed services agreement.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Open-source Terraform modules and code stored in your repositories.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client owns all code, state, projects and automation accounts.", approved: true },
    ],
    overviewParagraphs: [
      "Google Cloud estates built by hand become hard to reproduce and harder to audit. Environments drift apart, console changes go unrecorded, and engineers spend hours on repeat tasks such as starting and stopping non-production resources, rotating secrets, patching VMs or responding to the same alerts.",
      "Devopstrio automates your infrastructure and operations on Google Cloud. We bring resources under Terraform or Config Connector, run plans and applies through Infrastructure Manager or a reviewed pipeline, detect and correct drift, encode policy as code, and replace manual operational tasks with Workflows, Cloud Scheduler and event-driven runbooks. Application build and release pipelines sit with our Google Cloud CI/CD pipelines service.",
    ],
    challenges: [
      "Infrastructure created through the console with no reliable record of how it was configured.",
      "Development, test and production environments that differ in ways nobody can fully explain.",
      "Engineers repeating the same operational tasks every week instead of improving the platform.",
      "Policy checks applied by manual review, so non-compliant changes still reach production.",
    ],
    solutionHeading: "Codify, Automate, Then Remove the Toil",
    solutionDescription:
      "We bring infrastructure under code first, then automate the operational tasks around it, measuring the manual effort removed so automation investment goes where it saves the most time.",
    differentiatorBullets: [
      "Terraform module libraries and Config Connector resources aligned to Google Cloud Foundation Toolkit patterns",
      "Managed Terraform runs through Infrastructure Manager or pipelines with state stored securely in your projects",
      "Policy-as-code checks on every plan, alongside Organisation Policy and GKE Policy Controller",
      "Scheduled drift detection with reports and agreed remediation, not silent overwrites",
    ],
    capabilities: [
      {
        number: "01",
        title: "Infrastructure as Code",
        description: "Codifying projects, networks, IAM and services in Terraform or Config Connector, importing existing resources and building reusable, versioned modules.",
        deliverables: ["Terraform module library or Config Connector resource set", "Import of existing resources into code", "Remote state design and access controls"],
      },
      {
        number: "02",
        title: "Infrastructure Deployment & Drift Detection",
        description: "Running infrastructure changes through Infrastructure Manager or reviewed plan and apply pipelines, with scheduled drift detection against the declared state.",
        deliverables: ["Infrastructure change workflow with peer review", "Scheduled drift detection and reporting", "Drift remediation runbook"],
      },
      {
        number: "03",
        title: "Operations Runbook Automation",
        description: "Automating routine tasks such as environment scheduling, snapshot management, VM patching with VM Manager, secret rotation and alert remediation using Workflows, Cloud Scheduler, Eventarc and Cloud Run functions.",
        deliverables: ["Automated runbook catalogue", "Event-driven remediation for recurring alerts", "Runbook execution logging and alerting"],
      },
      {
        number: "04",
        title: "Policy-as-Code & Toil Reduction",
        description: "Validating infrastructure changes against policy before they are applied and tracking the manual operational effort removed by each automation.",
        deliverables: ["Policy-as-code rule set for infrastructure plans", "Toil inventory and automation backlog", "Quarterly automation impact review"],
      },
    ],
    inclusions: [
      { title: "Codify", description: "Infrastructure under version control.", items: ["Terraform modules and Config Connector resources", "Import of existing resources", "State management and access control", "Module versioning and documentation"] },
      { title: "Control", description: "Safe, reviewed change.", items: ["Infrastructure Manager or pipeline-based applies", "Policy-as-code checks on plans", "Scheduled drift detection", "Change history and audit trail"] },
      { title: "Automate", description: "Removing repetitive operations work.", items: ["Workflows and Cloud Scheduler runbooks", "Eventarc-driven remediation", "VM Manager patch automation", "Toil tracking and reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Automation Assessment", description: "Reviewing IaC coverage, change processes, drift and the operational tasks that consume most engineering time.", outcome: "IaC coverage report and prioritised automation backlog." },
      { step: "02", title: "Codify and Automate", description: "Importing resources into code, setting up the change workflow and policy checks, and delivering the highest-value runbooks first.", outcome: "Infrastructure under code with key operational tasks automated." },
      { step: "03", title: "Continuous Automation", description: "Maintaining modules, reviewing drift, extending the runbook catalogue and reporting on toil removed.", outcome: "Consistent environments and a steadily shrinking manual workload." },
    ],
    techGroups: [
      { groupName: "Infrastructure as Code", technologies: ["Terraform", "Config Connector", "Infrastructure Manager", "Cloud Foundation Toolkit"] },
      { groupName: "Operations Automation", technologies: ["Workflows", "Cloud Scheduler", "Eventarc", "Cloud Run functions", "VM Manager"] },
      { groupName: "Policy and Configuration", technologies: ["Organisation Policy Service", "Policy Controller", "Config Sync", "Cloud Asset Inventory"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Always-On Runbooks", description: "Routine tasks and known remediations run on schedule or on event, day and night.", classification: "operational" },
      { metric: "Audit-ready", label: "Change History", description: "Every infrastructure change is reviewed, versioned and traceable.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Terraform and automation code you own and can run yourself.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Reviewed, versioned infrastructure changes and policy checks that give change and risk teams the control evidence they expect under FCA and PRA oversight.", complianceTags: ["FCA", "PRA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Consistent, reproducible environments for clinical and research workloads, with automated patching and documented configuration.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Repeatable environment creation for new customers, regions and teams, and automated operations that let small platform teams support growth.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Should we use Terraform or Config Connector?", answer: "Terraform suits most estates and teams that work across several clouds. Config Connector manages Google Cloud resources as Kubernetes objects and fits teams already running GKE and GitOps with Config Sync. We often use Terraform for foundations and Config Connector for application-adjacent resources." },
      { question: "What is Infrastructure Manager?", answer: "Infrastructure Manager is Google Cloud's managed service for running Terraform. It stores state, runs plans and applies with a service account you control, and keeps a history of deployments, removing the need to host your own Terraform runners." },
      { question: "How do you handle drift?", answer: "We run scheduled plans against the declared state and report any differences. Each drift item is reviewed: either the code is updated to reflect an intended change, or the resource is returned to its declared configuration. We do not overwrite changes silently." },
      { question: "How is this different from your CI/CD pipelines service?", answer: "CI/CD pipelines covers building, testing and releasing application code. Automation covers the infrastructure underneath and the operational tasks around it: infrastructure as code, drift detection, policy-as-code and runbook automation." },
    ],
    businessChallenges: ["Manual, unrecorded changes", "Environment drift", "Repetitive operational toil"],
    devopstrioSolution: "Managed Google Cloud automation with Terraform, Config Connector, Infrastructure Manager, Workflows and event-driven runbooks, plus policy-as-code and drift detection.",
    scopeOfServices: [{ title: "Infrastructure as Code", description: "Modules, imports, state and reviewed change." }, { title: "Operations Automation", description: "Runbooks, drift detection, policy-as-code and toil reduction." }],
    keyCapabilities: ["Terraform & Config Connector", "Infrastructure Manager", "Workflows Runbooks", "Drift Detection"],
    technologies: ["Terraform", "Config Connector", "Infrastructure Manager", "Workflows", "Cloud Scheduler"],
    businessBenefits: [{ metric: "Audit-ready", label: "Change History", description: "Every infrastructure change reviewed and versioned." }],
    relatedServices: ["devops-management", "ci-cd-pipelines", "governance", "infrastructure-management"],
  },

  {
    id: "gcp-kubernetes-management",
    slug: "kubernetes-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Kubernetes Engine (GKE) Managed Operations",
    category: "devops",
    badge: "Cloud-Native Practice",
    iconName: "Boxes",
    shortDescription:
      "Production Google Kubernetes Engine (GKE) cluster operations, Autopilot management, zero-downtime upgrades, multi-cluster ingress, and 24/7 container SRE.",
    slaTier: "Cloud-Native - P1 < 15 min",
    seoTitle: "Google Kubernetes Engine (GKE) Management UK | Devopstrio",
    seoDescription:
      "Certified Google Kubernetes Engine (GKE) managed operations UK. GKE Autopilot, zero-downtime cluster upgrades, Anthos service mesh, and 24/7 SRE support.",
    heroHeadline: "Google Kubernetes Engine (GKE) Managed Operations",
    heroSubheadline:
      "Production GKE cluster management, zero-downtime version upgrades, Autopilot resource optimization, and 24/7 container SRE reliability.",
    heroCtas: {
      primary: { label: "Request GKE Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Kubernetes Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero Downtime", label: "Cluster Upgrades", classification: "operational", disclaimer: "Rolling upgrades with automated release channels and node cordon/drain.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for production cluster outages.", approved: true },
    ],
    overviewParagraphs: [
      "As the birthplace of Kubernetes, Google Cloud provides the industry's most advanced managed container platform with Google Kubernetes Engine (GKE). However, running production workloads still requires rigorous cluster networking, security policies, and continuous lifecycle maintenance.",
      "Devopstrio manages mission-critical GKE clusters. We handle zero-downtime control plane and node pool upgrades using GKE Release Channels, optimize cluster costs with GKE Autopilot, enforce network policies (Datapath V2 / Cilium), and secure container workloads with Security Command Center.",
    ],
    challenges: [
      "Fear of breaking production workloads during mandatory quarterly GKE version upgrades.",
      "High compute costs caused by inefficient pod resource requests and unoptimized node pools.",
      "Complex multi-cluster ingress routing and cross-region failover configuration.",
    ],
    solutionHeading: "24/7 Production GKE Stewardship",
    solutionDescription:
      "We provide comprehensive operations for your Google Kubernetes Engine infrastructure, letting your developers focus entirely on writing application code.",
    differentiatorBullets: [
      "Automated release channel management eliminating manual upgrade overhead and downtime",
      "GKE Autopilot optimization charging only for pod requests with automated node provisioning",
      "Integration of GitOps workflows using ArgoCD or Flux for automated application delivery",
    ],
    capabilities: [
      { number: "01", title: "Cluster Lifecycle & Version Upgrades", description: "Configuring GKE Release Channels and maintenance windows for zero-downtime Kubernetes upgrades.", deliverables: ["Release channel configuration", "Node auto-upgrade monitoring", "Automated cluster rollback capabilities"] },
      { number: "02", title: "GKE Autopilot & Cost Optimization", description: "Configuring Autopilot clusters or optimizing Standard cluster node pools with Spot VMs for maximum cost efficiency.", deliverables: ["Workload rightsizing reports", "Spot instance node configurations", "Autoscaling latency tuning"] },
      { number: "03", title: "Multi-Cluster Ingress & Service Mesh", description: "Configuring Multi-Cluster Ingress (MCI), Cloud Load Balancing, and Anthos Service Mesh for global traffic steering.", deliverables: ["Automated Google-managed SSL certs", "Cloud Armor ingress protection", "Traffic routing rules"] },
    ],
    inclusions: [
      { title: "Managed GKE Deliverables", description: "End-to-end container cluster support.", items: ["24/7 cluster monitoring & alerting", "Node OS security patch management", "Backup & restore via Backup for GKE", "Monthly capacity & cost optimization"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cluster Health Audit", description: "Assessing API deprecations, resource limits, and network architecture.", outcome: "GKE Health Scorecard." },
      { step: "02", title: "Baseline Standardization", description: "Upgrading to latest supported K8s version and hardening network policies.", outcome: "Production-ready, Well-Architected GKE foundation." },
      { step: "03", title: "24/7 Container SRE", description: "Continuous monitoring, automated node maintenance, and incident triage.", outcome: "99.99% container platform availability." },
    ],
    techGroups: [
      { groupName: "Kubernetes & Core", technologies: ["Google Kubernetes Engine (GKE)", "GKE Autopilot", "Datapath V2 (Cilium)", "Helm"] },
      { groupName: "GitOps & Ingress", technologies: ["ArgoCD", "Flux", "Multi-Cluster Ingress", "cert-manager"] },
      { groupName: "Observability & Security", technologies: ["Cloud Operations Suite", "Prometheus", "SCC for GKE", "Backup for GKE"] },
    ],
    benefits: [
      { metric: "Zero", label: "Upgrade Downtime", description: "Rolling maintenance cycles with health verification.", classification: "operational" },
      { metric: "40%", label: "Compute Savings", description: "GKE Autopilot optimization and Spot VMs.", classification: "representative" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Scalable microservices infrastructure for cloud-native software products.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "What is the primary benefit of GKE Autopilot over GKE Standard?", answer: "GKE Autopilot eliminates node pool management entirely. Google manages the underlying compute nodes, health, and security hardening, and you are billed only for the specific vCPU, memory, and storage requested by your running pods." },
    ],
    businessChallenges: ["Kubernetes complexity", "Version deprecations", "Runaway cluster costs"],
    devopstrioSolution: "Managed GKE operations ensuring zero-downtime upgrades and optimized cluster scaling.",
    scopeOfServices: [{ title: "Cluster Lifecycle", description: "Automated zero-downtime release channel upgrades." }],
    keyCapabilities: ["Zero-Downtime Upgrades", "GKE Autopilot", "GitOps", "Datapath V2"],
    technologies: ["Google Kubernetes Engine", "GKE Autopilot", "ArgoCD", "Helm", "Prometheus"],
    businessBenefits: [{ metric: "Zero", label: "Downtime Upgrades", description: "Ensured by proven SRE processes." }],
    relatedServices: ["devops-management", "managed-services", "security-management"],
  },

  {
    id: "gcp-database-management",
    slug: "database-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Cloud SQL Management",
    category: "infrastructure",
    badge: "Database Operations",
    iconName: "Activity",
    shortDescription:
      "24/7 database administration for Cloud SQL (PostgreSQL/MySQL), AlloyDB, BigQuery analytics platform, automated performance tuning, and multi-region failover.",
    slaTier: "Enterprise DBA - P1 < 15 min",
    seoTitle: "Google Cloud SQL Database Management | Devopstrio",
    seoDescription:
      "Managed Google Cloud database administration UK. 24/7 DBA support for Cloud SQL, Cloud Spanner, Firestore, Bigtable, automated backups, and HA failover.",
    heroHeadline: "Cloud SQL Management",
    heroSubheadline:
      "24/7 DBA operations, automated performance tuning, query optimization, and high availability for Cloud SQL, AlloyDB, and BigQuery data platforms.",
    heroCtas: {
      primary: { label: "Request Database Performance Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule DBA Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-zone Cloud SQL and AlloyDB regional failover.", approved: true },
      { value: "< 15 min", label: "Critical DBA Triage", classification: "contractual", disclaimer: "Direct intervention by certified Google Cloud Database Specialists.", approved: true },
    ],
    overviewParagraphs: [
      "Enterprise applications require fast, reliable database performance. Slow queries, unindexed tables, and locking bottlenecks degrade user experience and inflate cloud compute costs.",
      "Devopstrio provides dedicated 24/7 Google Cloud database administration. We manage Cloud SQL (PostgreSQL, MySQL, SQL Server), AlloyDB for PostgreSQL, and BigQuery, handling index maintenance, read replica tuning, automated backups, and security hardening.",
    ],
    challenges: [
      "Frequent query timeouts and database deadlocks during peak business transactions.",
      "Lack of internal DBA specialists to monitor Query Insights and optimize execution plans.",
      "Unverified backup restores risking data loss during outages.",
    ],
    solutionHeading: "24/7 Proactive Database Stewardship",
    solutionDescription:
      "We provide continuous telemetry monitoring, query performance insights, and automated maintenance to keep your databases operating at peak efficiency.",
    differentiatorBullets: [
      "Continuous query execution plan analysis via Cloud SQL Query Insights",
      "Automated point-in-time recovery (PITR) testing validating recovery capabilities",
      "AlloyDB high-throughput acceleration for demanding transactional and analytical workloads",
    ],
    capabilities: [
      { number: "01", title: "Query Performance Tuning & Optimization", description: "Analyzing Query Insights telemetry, eliminating blocking queries, and tuning indexing strategies.", deliverables: ["Query Insights bottleneck analysis", "Index maintenance automation", "Execution plan optimization"] },
      { number: "02", title: "High Availability & Multi-Zone Failover", description: "Configuring multi-zone high availability, read replicas, and cross-region disaster recovery replication.", deliverables: ["Multi-zone failover configuration", "Quarterly disaster recovery testing", "Cross-region replication latency monitoring"] },
      { number: "03", title: "Database Security & Customer-Managed Keys (CMEK)", description: "Implementing Cloud KMS encryption at rest, IAM database authentication, and Private Service Connect.", deliverables: ["Cloud KMS customer-managed keys", "IAM database authentication setup", "Audit logging and compliance export"] },
    ],
    inclusions: [
      { title: "Managed DBA Services", description: "Ongoing operational coverage.", items: ["24/7 database availability monitoring", "Automated point-in-time backups", "Monthly performance & index optimization", "Quarterly DR failover drills"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Database Health Review", description: "Evaluating wait statistics, query bottlenecks, and backup integrity.", outcome: "GCP DBA Health Scorecard." },
      { step: "02", title: "Tuning & Hardening", description: "Optimizing index structures, configuring multi-zone failover, and securing private endpoints.", outcome: "High-performance, hardened database tier." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Real-time query telemetry tracking and rapid incident resolution.", outcome: "Consistent sub-second query response times." },
    ],
    techGroups: [
      { groupName: "Databases", technologies: ["Cloud SQL (PostgreSQL/MySQL)", "AlloyDB for PostgreSQL", "BigQuery", "Cloud Spanner"] },
      { groupName: "Performance & Tools", technologies: ["Cloud SQL Query Insights", "Cloud Monitoring Database Metrics", "pgAdmin / DBeaver"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Ensured by active multi-zone replication.", classification: "contractual" },
      { metric: "60%", label: "Faster Queries", description: "Systematic index and execution plan tuning.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "Ultra-low-latency transaction processing with strict audit logging.", complianceTags: ["PCI-DSS", "FCA"], iconType: "finance" },
    ],
    faqs: [
      { question: "Why choose AlloyDB over standard Cloud SQL for PostgreSQL?", answer: "AlloyDB is Google's fully managed PostgreSQL-compatible database designed for demanding enterprise workloads. It delivers up to 4x faster performance for transactional workloads and up to 100x faster for analytical queries compared to standard PostgreSQL." },
    ],
    businessChallenges: ["Slow queries", "Unverified backups", "High database licensing"],
    devopstrioSolution: "24/7 Google Cloud DBA management providing performance tuning and high-availability operations.",
    scopeOfServices: [{ title: "Query Optimization", description: "Performance tuning and index maintenance." }],
    keyCapabilities: ["Cloud SQL", "AlloyDB", "BigQuery", "Automated PITR Backups"],
    technologies: ["Cloud SQL", "AlloyDB", "BigQuery", "Cloud KMS"],
    businessBenefits: [{ metric: "60%", label: "Query Speedup", description: "Measured across client databases." }],
    relatedServices: ["alloydb-management", "bigquery-management", "managed-services", "infrastructure-management", "backup-disaster-recovery"],
  },

  {
    id: "gcp-alloydb-management",
    slug: "alloydb-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "AlloyDB Management",
    category: "infrastructure",
    badge: "PostgreSQL Operations",
    iconName: "Database",
    shortDescription:
      "Managed AlloyDB for PostgreSQL: cluster and read pool operations, columnar engine tuning, high availability, cross-region replicas and migrations from PostgreSQL or Oracle.",
    slaTier: "Enterprise DBA - P1 < 15 min",
    seoTitle: "AlloyDB Management UK | Managed AlloyDB | Devopstrio",
    seoDescription:
      "Managed AlloyDB for PostgreSQL UK. Read pools, columnar engine, high availability, cross-region replicas and migration via Database Migration Service.",
    heroHeadline: "AlloyDB for PostgreSQL, Run and Tuned for Demanding Workloads",
    heroSubheadline:
      "We design, migrate and operate AlloyDB clusters so your transactional and analytical PostgreSQL workloads stay fast, highly available and recoverable across regions.",
    heroCtas: {
      primary: { label: "Request an AlloyDB Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an AlloyDB Architecture Session", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Applies to highly available AlloyDB primary instances designed and operated by Devopstrio, in line with Google Cloud's published AlloyDB SLA.", approved: true },
      { value: "< 15 min", label: "P1 Response", classification: "contractual", disclaimer: "Critical database incidents acknowledged and worked by a Devopstrio engineer within 15 minutes.", approved: true },
      { value: "24/7/365", label: "Database Monitoring", classification: "operational", disclaimer: "Continuous monitoring of AlloyDB instances, replication and read pools.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Clusters, backups and encryption keys remain in your own Google Cloud projects.", approved: true },
    ],
    overviewParagraphs: [
      "AlloyDB for PostgreSQL gives teams a PostgreSQL-compatible database built for heavier workloads than standard managed PostgreSQL, with separate read pools, a columnar engine for analytical queries and regional high availability. Getting that value depends on sizing clusters correctly, deciding what belongs in the columnar engine and planning replicas and failover before they are needed.",
      "Devopstrio runs AlloyDB as a dedicated managed service. We assess workloads, migrate them from self-managed PostgreSQL, Cloud SQL or Oracle using Database Migration Service, and then operate primary instances, read pools and cross-region secondary clusters day to day. Cloud SQL administration sits with our Cloud SQL management service, and analytics warehousing with BigQuery management.",
    ],
    challenges: [
      "Reporting queries compete with transactions on the same PostgreSQL primary, slowing both.",
      "No clear plan for which tables and columns benefit from the AlloyDB columnar engine.",
      "Cross-region recovery for PostgreSQL has never been designed or tested.",
      "Oracle licensing costs are rising, but schema and PL/SQL conversion feels too risky to start.",
    ],
    solutionHeading: "AlloyDB Operated as a Platform, Not Just a Database",
    solutionDescription:
      "We size and configure AlloyDB clusters around your actual query patterns, separate read and analytical traffic, protect data across regions and keep performance under continuous review.",
    differentiatorBullets: [
      "Read pool sizing and connection routing that keep reporting traffic off the primary instance",
      "Columnar engine configuration based on observed query patterns, not guesswork",
      "Cross-region secondary clusters with documented, rehearsed promotion procedures",
      "Migration paths from PostgreSQL and Oracle using Database Migration Service and conversion workspaces",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cluster, Instance and Read Pool Operations",
        description: "Managing AlloyDB primary instances and read pools, including machine sizing, node counts, maintenance windows, managed connection pooling and version upgrades.",
        deliverables: ["Cluster topology and sizing design", "Read pool scaling and routing configuration", "Maintenance and upgrade schedule"],
      },
      {
        number: "02",
        title: "Columnar Engine and Performance Tuning",
        description: "Using AlloyDB Query Insights, the index advisor and columnar engine recommendations to tune queries, indexes, memory settings and columnar store contents.",
        deliverables: ["Query and index tuning reports", "Columnar engine configuration and review", "Monthly performance trend summary"],
      },
      {
        number: "03",
        title: "High Availability and Cross-Region Replication",
        description: "Configuring highly available primary instances, continuous backup and point-in-time recovery, and cross-region secondary clusters for regional resilience.",
        deliverables: ["High availability configuration", "Cross-region secondary cluster design", "Promotion and switchover runbook"],
      },
      {
        number: "04",
        title: "Migration from PostgreSQL and Oracle",
        description: "Moving databases into AlloyDB with Database Migration Service, using conversion workspaces for Oracle schema and code conversion and validating data before cutover.",
        deliverables: ["Migration assessment and wave plan", "Schema and code conversion review", "Cutover plan with data validation"],
      },
    ],
    inclusions: [
      { title: "Operate", description: "Day-to-day database operations.", items: ["24/7 instance and replication monitoring", "Read pool scaling and maintenance windows", "Backup and point-in-time recovery checks", "Version and extension upgrades"] },
      { title: "Optimise", description: "Ongoing performance work.", items: ["Query Insights and index advisor review", "Columnar engine tuning", "Capacity and cost review", "Connection pooling configuration"] },
      { title: "Protect", description: "Resilience and security.", items: ["Cross-region secondary cluster management", "Customer-managed encryption keys (CMEK)", "IAM database authentication", "Private Service Connect connectivity"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Workload Assessment", description: "Profiling current PostgreSQL or Oracle workloads, query mix, data volumes and recovery objectives.", outcome: "AlloyDB target design and migration plan." },
      { step: "02", title: "Build and Migrate", description: "Deploying clusters, read pools and secondary clusters, then migrating data with Database Migration Service and validated cutovers.", outcome: "Production workloads running on AlloyDB." },
      { step: "03", title: "Continuous Operations", description: "Monitoring, tuning, upgrades and rehearsed failover under a managed service agreement.", outcome: "Stable, measured AlloyDB performance over time." },
    ],
    techGroups: [
      { groupName: "AlloyDB Platform", technologies: ["AlloyDB for PostgreSQL", "AlloyDB Read Pools", "AlloyDB Columnar Engine", "AlloyDB Omni"] },
      { groupName: "Performance and Monitoring", technologies: ["AlloyDB Query Insights", "Index Advisor", "Cloud Monitoring", "Cloud Logging"] },
      { groupName: "Migration and Security", technologies: ["Database Migration Service", "Conversion Workspaces", "Cloud KMS (CMEK)", "Private Service Connect"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Highly available primary instances with designed failover.", classification: "contractual" },
      { metric: "24/7/365", label: "DBA Coverage", description: "Engineers watching replication, read pools and performance around the clock.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "PostgreSQL compatibility keeps your schemas, tools and skills portable.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Transactional PostgreSQL workloads with read pools for reporting and rehearsed cross-region recovery that supports operational resilience requirements.", complianceTags: ["FCA", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Clinical and research databases with CMEK encryption, private connectivity and audit logging kept in UK regions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Multi-tenant application databases that use the columnar engine for in-product analytics without a separate warehouse.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "When should we choose AlloyDB instead of Cloud SQL for PostgreSQL?", answer: "AlloyDB suits workloads that need more throughput, mixed transactional and analytical queries, or scalable read pools. Cloud SQL remains a good fit for smaller or less demanding databases. We compare both against your workload during assessment and recommend the simpler option where it is enough." },
      { question: "What does the columnar engine actually do?", answer: "The columnar engine keeps selected tables and columns in an in-memory columnar format, which speeds up analytical queries such as aggregations and scans. We decide what to load into it based on observed queries and review that choice as usage changes." },
      { question: "Can you migrate an Oracle database to AlloyDB?", answer: "Yes. We use Database Migration Service with conversion workspaces to convert schemas and code, then review the converted objects, test application behaviour and validate data before cutover. Complex PL/SQL usually needs some manual rework, which we scope during assessment." },
      { question: "How do cross-region secondary clusters work?", answer: "A secondary cluster in another region receives asynchronous replication from the primary cluster. If the primary region is unavailable, the secondary can be promoted. We document and rehearse that promotion so it is a known procedure, not an improvisation." },
    ],
    businessChallenges: ["Reporting load slowing transactions", "Untested cross-region recovery", "Costly Oracle licensing"],
    devopstrioSolution: "Managed AlloyDB for PostgreSQL covering cluster and read pool operations, columnar engine tuning, cross-region replication and migration from PostgreSQL or Oracle.",
    scopeOfServices: [{ title: "AlloyDB Operations", description: "Clusters, read pools, upgrades and 24/7 monitoring." }, { title: "AlloyDB Migration", description: "PostgreSQL and Oracle migration via Database Migration Service." }],
    keyCapabilities: ["Read Pool Management", "Columnar Engine Tuning", "Cross-Region Secondary Clusters", "Oracle to AlloyDB Migration"],
    technologies: ["AlloyDB for PostgreSQL", "Database Migration Service", "AlloyDB Query Insights", "Cloud KMS", "Cloud Monitoring"],
    businessBenefits: [{ metric: "99.99%", label: "Target Availability", description: "Highly available AlloyDB instances with rehearsed failover." }],
    relatedServices: ["database-management", "bigquery-management", "cloud-migration", "disaster-recovery"],
  },

  {
    id: "gcp-bigquery-management",
    slug: "bigquery-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "BigQuery Management",
    category: "infrastructure",
    badge: "Analytics Platform Operations",
    iconName: "BarChart3",
    shortDescription:
      "Managed BigQuery operations: editions and slot reservations, partitioning and clustering, query cost control, BI Engine, Dataform pipelines and Dataplex governance.",
    slaTier: "Enterprise Analytics - P1 < 15 min",
    seoTitle: "BigQuery Management UK | Managed BigQuery | Devopstrio",
    seoDescription:
      "Managed BigQuery UK. Editions and slot reservations, partitioning, query cost control, BI Engine, Dataform pipelines and Dataplex data governance.",
    heroHeadline: "BigQuery Under Control: Predictable Cost, Fast Queries, Governed Data",
    heroSubheadline:
      "We run your BigQuery platform end to end, from slot reservations and table design to pipelines and governance, so analysts get fast answers and finance gets predictable bills.",
    heroCtas: {
      primary: { label: "Request a BigQuery Health Check", href: "/request-it-assessment" },
      secondary: { label: "Book a BigQuery Platform Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response", classification: "contractual", disclaimer: "Critical platform incidents, such as failed production pipelines or exhausted reservations, acknowledged within 15 minutes.", approved: true },
      { value: "Monthly", label: "Usage and Cost Review", classification: "operational", disclaimer: "Monthly review of slot utilisation, query cost and storage, built from INFORMATION_SCHEMA data.", approved: true },
      { value: "24/7/365", label: "Pipeline Monitoring", classification: "operational", disclaimer: "Continuous monitoring of scheduled queries, Dataform workflows and reservation health.", approved: true },
      { value: "100%", label: "Client Data Sovereignty", classification: "operational", disclaimer: "Datasets, reservations and governance policies remain in your own Google Cloud projects.", approved: true },
    ],
    overviewParagraphs: [
      "BigQuery makes it easy to start analysing data and just as easy to lose track of cost and quality. Unpartitioned tables, unbounded queries, mismatched editions and pipelines nobody owns turn a fast warehouse into an unpredictable bill and a source of conflicting numbers.",
      "Devopstrio manages BigQuery as an operated platform. We choose the right editions and slot reservations, design partitioning and clustering, put guardrails on query cost, accelerate dashboards with BI Engine, run transformation pipelines in Dataform and govern data with Dataplex. Transactional databases sit with our Cloud SQL and AlloyDB management services.",
    ],
    challenges: [
      "On-demand query charges vary sharply month to month with no clear owner.",
      "Large tables are scanned in full because partitioning and clustering were never designed.",
      "Transformation SQL lives in scheduled queries and notebooks with no version control or testing.",
      "Nobody can say with confidence which datasets hold personal data or who can access them.",
    ],
    solutionHeading: "An Operated Analytics Platform, Not Just a Warehouse",
    solutionDescription:
      "We combine capacity planning, table design, pipeline engineering and governance so BigQuery stays fast, affordable and trusted as data volumes and users grow.",
    differentiatorBullets: [
      "Edition and reservation choices based on measured slot usage from INFORMATION_SCHEMA",
      "Query cost guardrails using custom quotas, maximum bytes billed and reservation assignments",
      "Version-controlled, tested Dataform pipelines in place of ad hoc scheduled queries",
      "Dataplex data discovery, quality checks and policy tags for column-level access control",
    ],
    capabilities: [
      {
        number: "01",
        title: "Editions, Reservations and Capacity Planning",
        description: "Selecting Standard, Enterprise or Enterprise Plus editions, sizing baseline and autoscaling slots, setting commitments and assigning reservations to projects and workloads.",
        deliverables: ["Edition and pricing model recommendation", "Reservation and assignment design", "Slot utilisation reporting"],
      },
      {
        number: "02",
        title: "Table Design and Query Cost Control",
        description: "Designing partitioning and clustering, reviewing expensive queries, choosing physical or logical storage billing and applying quotas and bytes-billed limits.",
        deliverables: ["Partitioning and clustering standards", "Top-cost query review and fixes", "Custom quota and guardrail configuration"],
      },
      {
        number: "03",
        title: "BI Engine and Dataform Pipelines",
        description: "Configuring BI Engine reservations for Looker and Looker Studio dashboards and building transformation pipelines in Dataform with assertions, dependencies and Git workflows.",
        deliverables: ["BI Engine reservation sizing", "Dataform repository and release workflow", "Pipeline failure alerting"],
      },
      {
        number: "04",
        title: "Data Governance with Dataplex",
        description: "Using Dataplex for data discovery and cataloguing, data quality scans, lineage and policy tags, with access controlled through IAM, authorised views and row-level security.",
        deliverables: ["Data catalogue and ownership model", "Data quality scan configuration", "Policy tag and access control design"],
      },
    ],
    inclusions: [
      { title: "Capacity and Cost", description: "Keeping spend predictable.", items: ["Edition and reservation management", "Slot utilisation and autoscaling review", "Storage billing model review", "Monthly cost and usage report"] },
      { title: "Pipelines and Performance", description: "Keeping data fresh and fast.", items: ["Dataform pipeline operations", "Scheduled query and transfer monitoring", "BI Engine configuration", "Partitioning and clustering reviews"] },
      { title: "Governance", description: "Keeping data trusted and secure.", items: ["Dataplex catalogue and quality scans", "Policy tags and column-level security", "Row-level access policies", "Audit log and access reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Platform Health Check", description: "Analysing INFORMATION_SCHEMA jobs, reservations and storage data to find cost drivers, slow queries and governance gaps.", outcome: "BigQuery health report and prioritised backlog." },
      { step: "02", title: "Foundations", description: "Setting editions and reservations, redesigning key tables, moving pipelines into Dataform and configuring Dataplex governance.", outcome: "A predictable, governed BigQuery platform." },
      { step: "03", title: "Managed Operations", description: "Monitoring pipelines and reservations, reviewing cost monthly and adjusting capacity as usage changes.", outcome: "Sustained performance and cost control." },
    ],
    techGroups: [
      { groupName: "Analytics Platform", technologies: ["BigQuery Editions", "BigQuery Reservations", "BI Engine", "BigQuery Data Transfer Service"] },
      { groupName: "Pipelines and Monitoring", technologies: ["Dataform", "INFORMATION_SCHEMA Views", "Cloud Monitoring", "Cloud Logging"] },
      { groupName: "Governance and Security", technologies: ["Dataplex Universal Catalog", "Policy Tags", "Row-Level Security", "Cloud KMS (CMEK)"] },
    ],
    benefits: [
      { metric: "Monthly", label: "Cost Visibility", description: "A regular, data-backed view of slot, query and storage spend by team and workload.", classification: "operational" },
      { metric: "24/7/365", label: "Pipeline Coverage", description: "Failed loads and transformations caught and worked before the business notices.", classification: "operational" },
      { metric: "Audit-ready", label: "Data Governance", description: "Catalogued datasets, quality checks and documented access controls.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Governed regulatory and risk reporting with lineage, column-level security and reproducible Dataform pipelines.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Research and population health analytics with policy tags protecting personal data and access kept auditable.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Product and customer analytics with reservations that keep embedded dashboards fast and costs tied to usage.", complianceTags: ["SOC 2 Type II", "UK GDPR"], iconType: "tech" },
    ],
    faqs: [
      { question: "Should we use on-demand pricing or BigQuery editions?", answer: "On-demand pricing suits small or unpredictable workloads. Editions with slot reservations and autoscaling usually give more predictable cost once usage is steady. We analyse your INFORMATION_SCHEMA job history to model both before recommending a change." },
      { question: "How do you stop a single query from running up a large bill?", answer: "We combine custom quotas per user and project, maximum bytes billed settings, partition filter requirements on large tables and reservation assignments that cap the capacity a workload can use. We also review the most expensive queries each month and fix the patterns behind them." },
      { question: "Why move transformations into Dataform?", answer: "Dataform keeps SQL transformations in Git, manages dependencies between tables and runs assertions that catch data quality problems. That replaces scattered scheduled queries with pipelines that can be reviewed, tested and released safely." },
      { question: "What does Dataplex add to BigQuery?", answer: "Dataplex provides a catalogue for discovering datasets, automated data quality and profiling scans, lineage, and a place to manage policy tags that control column-level access. It gives you a clear view of what data you hold and who can see it." },
    ],
    businessChallenges: ["Unpredictable query costs", "Untested transformation pipelines", "Unclear data ownership and access"],
    devopstrioSolution: "Managed BigQuery platform covering editions and reservations, table design, query cost control, BI Engine, Dataform pipelines and Dataplex governance.",
    scopeOfServices: [{ title: "Capacity and Cost Management", description: "Editions, reservations, quotas and monthly cost review." }, { title: "Pipelines and Governance", description: "Dataform operations, BI Engine and Dataplex governance." }],
    keyCapabilities: ["Slot Reservations", "Partitioning and Clustering", "Dataform Pipelines", "Dataplex Governance"],
    technologies: ["BigQuery", "BI Engine", "Dataform", "Dataplex Universal Catalog", "INFORMATION_SCHEMA"],
    businessBenefits: [{ metric: "Monthly", label: "Cost Review", description: "Regular, data-backed control of BigQuery spend." }],
    relatedServices: ["database-management", "alloydb-management", "finops-services", "governance"],
  },

  {
    id: "gcp-backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Backup Services",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "ShieldAlert",
    shortDescription:
      "Enterprise Google Cloud Backup and DR management, cross-region replication, immutable retention policies, RPO < 15 min, and automated disaster recovery drills.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "Google Cloud Backup Services UK | Devopstrio",
    seoDescription:
      "Enterprise Google Cloud Backup and DR managed services UK. Dual-region Cloud Storage buckets, automated snapshots, RPO under 15 min, and annual DR testing.",
    heroHeadline: "Google Cloud Backup Services",
    heroSubheadline:
      "Immutable ransomware protection, Google Cloud Backup and DR cross-region automation, and guaranteed RTO/RPO SLAs to protect your critical business operations.",
    heroCtas: {
      primary: { label: "Request Disaster Recovery Readiness Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule DR Strategy Call", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Target RPO", classification: "contractual", disclaimer: "Continuous replication for critical database and transactional services.", approved: true },
      { value: "< 1 hour", label: "Target RTO", classification: "contractual", disclaimer: "Automated cross-region failover orchestration.", approved: true },
    ],
    overviewParagraphs: [
      "In an era of rising ransomware threats and hardware outages, unverified backups are an existential risk. Many enterprises only discover that their backup snapshots are corrupted or unrecoverable during an actual disaster.",
      "Devopstrio designs, manages, and regularly tests comprehensive Google Cloud Backup and Disaster Recovery solutions. Utilizing Google Cloud Backup and DR service, bucket retention locks, and automated test failovers, we ensure your business can recover rapidly with zero data loss.",
    ],
    challenges: [
      "Uncertainty whether existing snapshots can be restored within acceptable business timeframes.",
      "Vulnerability to ransomware deleting or encrypting backup snapshots stored in the same project.",
      "Lack of automated failover runbooks requiring frantic manual configuration during outages.",
    ],
    solutionHeading: "Guaranteed Business Continuity",
    solutionDescription:
      "We provide immutable, air-gapped backup storage and automated cross-region recovery orchestration, backed by regular scheduled disaster recovery drills.",
    differentiatorBullets: [
      "Cloud Storage Bucket Lock enforcing WORM compliance preventing snapshot deletion",
      "Cross-project backup replication isolating recovery copies from production compromise",
      "Contractual RTO and RPO commitments backed by financial service credits",
    ],
    capabilities: [
      { number: "01", title: "Cross-Region Replication & Management", description: "Configuring continuous replication between Google Cloud regions and into isolated security projects.", deliverables: ["Cross-region replication policies", "Isolated backup project topology", "Replication health monitoring"] },
      { number: "02", title: "Immutable Retention Lock (WORM)", description: "Deploying retention locks on Cloud Storage buckets preventing anyone from deleting backups before expiration.", deliverables: ["Retention lock configuration", "Soft delete guardrails", "Daily backup job verification"] },
      { number: "03", title: "Quarterly Disaster Recovery Drills", description: "Conducting end-to-end simulated disaster recovery tests to validate application integrity and RTO/RPO compliance.", deliverables: ["Isolated test VPC failover", "Executive DR audit report", "Recovery playbook refinement"] },
    ],
    inclusions: [
      { title: "DR Deliverables", description: "Complete continuity coverage.", items: ["Daily backup verification", "Failed backup remediation within 2 hours", "Quarterly non-disruptive test failovers", "Annual DR executive audit report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "BIA & RTO/RPO Definition", description: "Mapping application tiers to business impact and defining recovery objectives.", outcome: "Business Continuity Strategy Document." },
      { step: "02", title: "Backup & Vault Implementation", description: "Configuring replication policies, Bucket Lock, and automated failover runbooks.", outcome: "Resilient disaster recovery topology." },
      { step: "03", title: "Continuous Validation", description: "Daily job monitoring and quarterly non-disruptive disaster recovery testing.", outcome: "Guaranteed recovery compliance." },
    ],
    techGroups: [
      { groupName: "Disaster Recovery", technologies: ["Google Cloud Backup and DR", "Cloud Storage Dual-Region", "Persistent Disk Asynchronous Replication"] },
      { groupName: "Security & Storage", technologies: ["Cloud Storage Bucket Lock", "Cloud KMS", "Cloud Storage Archive Tier"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Target RPO", description: "Minimal data loss for critical services.", classification: "contractual" },
      { metric: "< 1 hour", label: "Target RTO", classification: "contractual", description: "Rapid service restoration during outages." },
    ],
    industries: [
      { name: "Financial Services", description: "FCA-compliant operational resilience and continuous disaster recovery testing.", complianceTags: ["FCA", "ISO 22301", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does Cloud Storage Bucket Lock protect against ransomware?", answer: "Bucket Lock applies a retention policy to a Cloud Storage bucket and locks it in compliance mode. Once locked, objects cannot be deleted or overwritten until the specified retention period elapses, even by project owners." },
    ],
    businessChallenges: ["Ransomware backup deletion", "Unverified recovery", "Lengthy downtime"],
    devopstrioSolution: "Managed Google Cloud Backup with immutable Bucket Lock and automated quarterly failover testing.",
    scopeOfServices: [{ title: "Backup Orchestration", description: "Continuous replication and recovery plans." }],
    keyCapabilities: ["RPO < 15m", "RTO < 1h", "Bucket Lock", "Quarterly DR Drills"],
    technologies: ["Google Cloud Backup and DR", "Cloud Storage Dual-Region", "Cloud KMS"],
    businessBenefits: [{ metric: "< 1h", label: "RTO Target", description: "Rapid automated recovery." }],
    relatedServices: ["disaster-recovery", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "gcp-disaster-recovery",
    slug: "disaster-recovery",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Cloud Disaster Recovery",
    category: "infrastructure",
    badge: "Recovery Engineering",
    iconName: "LifeBuoy",
    shortDescription:
      "Cross-region disaster recovery for Google Cloud: defined RPO and RTO, recovery architecture, tested runbooks, scheduled DR tests and ransomware recovery planning.",
    slaTier: "Business Continuity - Tested Recovery",
    seoTitle: "Google Cloud Disaster Recovery UK | GCP DR | Devopstrio",
    seoDescription:
      "Google Cloud disaster recovery UK. Cross-region DR architecture, Backup and DR Service failover, recovery runbooks, scheduled DR tests and ransomware recovery.",
    heroHeadline: "Google Cloud Disaster Recovery You Have Actually Tested",
    heroSubheadline:
      "We define recovery objectives with your business, design cross-region recovery on Google Cloud and prove it works through scheduled tests and documented runbooks.",
    heroCtas: {
      primary: { label: "Request a DR Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a DR Architecture Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Target RPO (Tier 1)", classification: "representative", disclaimer: "Representative objective for critical workloads using continuous replication; actual RPO is agreed per application during design.", approved: true },
      { value: "< 1 hour", label: "Target RTO (Tier 1)", classification: "representative", disclaimer: "Representative objective for critical workloads with automated failover; actual RTO is agreed per application and verified in testing.", approved: true },
      { value: "< 15 min", label: "P1 Response", classification: "contractual", disclaimer: "A declared disaster or P1 incident is acknowledged and worked by a Devopstrio engineer within 15 minutes.", approved: true },
      { value: "Tested", label: "Recovery Runbooks", classification: "operational", disclaimer: "Runbooks are exercised in scheduled DR tests and updated after each one.", approved: true },
    ],
    overviewParagraphs: [
      "Having backups is not the same as being able to recover. A regional outage, a failed change or a ransomware attack tests whether you know which systems to restore first, where they will run, how long it will take and who makes the call. Most organisations find out during the incident.",
      "Devopstrio designs and runs disaster recovery for Google Cloud workloads. We agree recovery objectives with the business, build cross-region recovery using regional and multi-regional services and Backup and DR Service, write runbooks and test them on a schedule, including recovery from a ransomware scenario. Backup policies, retention and immutable storage sit with our Google Cloud backup services.",
    ],
    challenges: [
      "Recovery objectives have never been agreed with the business, so nobody knows what good looks like.",
      "All production workloads run in a single region with no tested plan for losing it.",
      "Runbooks are out of date or exist only in one engineer's head.",
      "No rehearsed process for recovering clean systems after a ransomware attack.",
    ],
    solutionHeading: "Recovery Designed, Documented and Proven",
    solutionDescription:
      "We tie every recovery design to an agreed RPO and RTO, choose the right Google Cloud pattern for each workload tier and test the result regularly so recovery is a known procedure.",
    differentiatorBullets: [
      "RPO and RTO agreed per application through a business impact analysis, not assumed",
      "Recovery patterns matched to workload tier, from backup and restore to warm standby and active-active",
      "Scheduled DR tests with written results, timings and corrective actions",
      "Ransomware recovery planned around isolated recovery environments and known-clean restore points",
    ],
    capabilities: [
      {
        number: "01",
        title: "Recovery Objectives and Business Impact Analysis",
        description: "Working with business and technology owners to tier applications, map dependencies and agree RPO and RTO for each tier.",
        deliverables: ["Business impact analysis", "Application tiering and dependency map", "Agreed RPO and RTO register"],
      },
      {
        number: "02",
        title: "Cross-Region DR Architecture",
        description: "Designing recovery using regional and multi-regional services, Persistent Disk Asynchronous Replication, cross-region database replicas, global load balancing and Backup and DR Service recovery to a second region.",
        deliverables: ["DR architecture per workload tier", "Infrastructure as code for the recovery region", "Failover and failback design"],
      },
      {
        number: "03",
        title: "Recovery Runbooks and Scheduled DR Tests",
        description: "Writing step-by-step runbooks with roles and decision points, then running tabletop and live failover tests on an agreed schedule.",
        deliverables: ["Recovery runbooks per application", "DR test plan and schedule", "Test report with timings and actions"],
      },
      {
        number: "04",
        title: "Ransomware Recovery Planning",
        description: "Planning recovery into an isolated project, identifying clean restore points, rebuilding from infrastructure as code and coordinating with incident response.",
        deliverables: ["Ransomware recovery runbook", "Isolated recovery environment design", "Clean restore point validation process"],
      },
    ],
    inclusions: [
      { title: "Plan", description: "Knowing what to recover and how fast.", items: ["Business impact analysis", "RPO and RTO register", "Application dependency mapping", "DR roles and decision authority"] },
      { title: "Build", description: "Recovery capability in a second region.", items: ["Cross-region replication setup", "Backup and DR Service recovery configuration", "Recovery region infrastructure as code", "Global load balancing and DNS failover"] },
      { title: "Prove", description: "Evidence that recovery works.", items: ["Scheduled tabletop and live DR tests", "Runbook updates after each test", "Ransomware recovery exercises", "DR readiness reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess and Agree Objectives", description: "Running the business impact analysis, tiering applications and agreeing RPO and RTO with stakeholders.", outcome: "Approved recovery objectives and DR roadmap." },
      { step: "02", title: "Design and Build", description: "Implementing cross-region recovery patterns, replication and Backup and DR Service recovery, with runbooks for each workload.", outcome: "A recovery capability that matches agreed objectives." },
      { step: "03", title: "Test and Improve", description: "Running scheduled DR tests, measuring actual recovery times and closing gaps.", outcome: "Evidence-based confidence in recovery." },
    ],
    techGroups: [
      { groupName: "Recovery Services", technologies: ["Backup and DR Service", "Persistent Disk Asynchronous Replication", "Cloud SQL Cross-Region Replicas", "AlloyDB Secondary Clusters"] },
      { groupName: "Resilient Architecture", technologies: ["Regional and Multi-Regional Cloud Storage", "Cloud Load Balancing", "Cloud DNS", "Regional Managed Instance Groups"] },
      { groupName: "Automation and Isolation", technologies: ["Terraform", "Cloud Build", "VPC Service Controls", "Organisation Policy Service"] },
    ],
    benefits: [
      { metric: "Tested", label: "Recovery Confidence", description: "Recovery procedures proven in scheduled tests, with measured results.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Response", description: "Engineers engaged within 15 minutes when a disaster is declared.", classification: "contractual" },
      { metric: "24/7/365", label: "Incident Coverage", description: "Recovery support available whenever an outage occurs.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Recovery objectives tied to important business services and impact tolerances, with test evidence to support operational resilience reporting.", complianceTags: ["FCA", "PRA", "ISO 22301"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Cross-region recovery for clinical and patient-facing systems kept within UK regions, with documented continuity plans.", complianceTags: ["NHS DSPT", "ISO 22301"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Recovery designs that protect customer-facing platforms and support the continuity commitments in your own customer contracts.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your Google Cloud backup services?", answer: "Backup services cover what is protected, how often and for how long, including retention and immutable storage. Disaster recovery covers how you bring services back after a major outage: recovery objectives, cross-region architecture, runbooks, failover and regular testing." },
      { question: "How do you decide RPO and RTO for each application?", answer: "We run a business impact analysis with application and business owners, looking at the cost of downtime and data loss, regulatory obligations and dependencies. Applications are then grouped into tiers, each with an agreed RPO, RTO and recovery pattern." },
      { question: "How often should we test disaster recovery?", answer: "Critical workloads are typically tested at least twice a year, with tabletop exercises in between, and less critical tiers annually. We agree a schedule that fits your risk appetite and any regulatory requirements, and report results after every test." },
      { question: "How do you recover from ransomware?", answer: "We plan recovery into an isolated project with separate access controls, restore from restore points verified as clean, rebuild infrastructure from code rather than trusting compromised systems and work alongside your incident response team before reconnecting services." },
    ],
    businessChallenges: ["Undefined recovery objectives", "Single-region exposure", "Untested ransomware recovery"],
    devopstrioSolution: "Google Cloud disaster recovery covering business impact analysis, cross-region recovery architecture, runbooks, scheduled DR tests and ransomware recovery planning.",
    scopeOfServices: [{ title: "DR Design", description: "Recovery objectives, tiering and cross-region architecture." }, { title: "DR Testing", description: "Runbooks, scheduled tests and ransomware recovery exercises." }],
    keyCapabilities: ["RPO and RTO Definition", "Cross-Region Recovery", "Scheduled DR Tests", "Ransomware Recovery"],
    technologies: ["Backup and DR Service", "Persistent Disk Asynchronous Replication", "Cloud Load Balancing", "Terraform", "Cloud DNS"],
    businessBenefits: [{ metric: "Tested", label: "Recovery Runbooks", description: "Recovery proven through scheduled DR tests." }],
    relatedServices: ["backup-disaster-recovery", "security-management", "architecture-advisory", "infrastructure-management"],
  },

  {
    id: "gcp-hybrid-cloud-management",
    slug: "hybrid-cloud-management",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "Google Distributed Cloud Operations",
    category: "cloud",
    badge: "Hybrid Practice",
    iconName: "Layers",
    shortDescription:
      "Enterprise Google Distributed Cloud (Anthos) management, on-premises VMware/bare-metal integration, Google Cloud Interconnect, and unified multi-cloud Kubernetes governance.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "Google Distributed Cloud Operations UK | Devopstrio",
    seoDescription:
      "Enterprise Google Distributed Cloud & Anthos managed services UK. Extend Google Cloud, GKE, and Anthos Service Mesh to on-premises VMware and bare metal.",
    heroHeadline: "Google Distributed Cloud Operations",
    heroSubheadline:
      "Extend Google Cloud services, Anthos Kubernetes, and operating models to your on-premises data centres and edge locations with enterprise Google Distributed Cloud stewardship.",
    heroCtas: {
      primary: { label: "Request Hybrid Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Anthos Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "100%", label: "Consistent GKE Experience", classification: "operational", disclaimer: "Identical Kubernetes platform across on-prem and cloud.", approved: true },
      { value: "Single Pane", label: "Multi-Cloud Governance", classification: "operational", disclaimer: "Unified policy management with Anthos Config Management.", approved: true },
    ],
    overviewParagraphs: [
      "Enterprises with strict data sovereignty mandates or low-latency manufacturing systems require cloud services running directly inside their own data centres. Google Distributed Cloud (formerly Anthos) extends Google Cloud services and GKE onto on-premises VMware and bare metal.",
      "Devopstrio manages Google Distributed Cloud and hybrid connectivity from end to end. We deploy and operate on-premises GKE clusters, configure Anthos Config Management for automated GitOps policy enforcement, manage Cloud Interconnect circuits, and ensure unified observability across your hybrid estate.",
    ],
    challenges: [
      "Operational friction between on-premises legacy hardware and public cloud APIs.",
      "Inconsistent security policy enforcement across distributed Kubernetes clusters.",
      "Regulatory requirements demanding that sensitive data never leave specific physical facilities.",
    ],
    solutionHeading: "Unified Google Cloud Hybrid Operations",
    solutionDescription:
      "We implement and operate Google Distributed Cloud and hybrid connectivity to provide a seamless Google Cloud experience across physical and cloud locations.",
    differentiatorBullets: [
      "Turnkey Google Distributed Cloud deployment on VMware or bare-metal infrastructure",
      "GitOps-driven multi-cluster configuration management using Anthos Config Management",
      "Single pane of glass Google Cloud Monitoring across on-prem GKE and cloud regions",
    ],
    capabilities: [
      { number: "01", title: "Google Distributed Cloud on VMware / Bare Metal", description: "Managing on-premises GKE clusters, node pools, and local storage integrations.", deliverables: ["On-premises cluster deployment", "Hardware capacity tracking", "Automated maintenance orchestration"] },
      { number: "02", title: "Anthos Config Management & GitOps", description: "Automating policy synchronization and cluster configurations from a central Git repository.", deliverables: ["GitOps repository architecture", "Policy Controller guardrails", "Continuous drift correction"] },
      { number: "03", title: "Cloud Interconnect & Hybrid Networking", description: "Configuring high-speed Cloud Interconnect circuits, Cloud Routers, and redundant HA VPNs.", deliverables: ["Interconnect link monitoring", "BGP routing optimization", "Automated failover testing"] },
    ],
    inclusions: [
      { title: "Hybrid Operational Coverage", description: "End-to-end management.", items: ["On-prem GKE cluster lifecycle management", "Interconnect throughput monitoring", "Unified Cloud Monitoring alerting", "Monthly hybrid performance reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Hybrid Discovery & Sizing", description: "Assessing on-premises data centre virtualization, network throughput, and latency needs.", outcome: "Distributed Cloud Architecture Plan." },
      { step: "02", title: "Deployment & Interconnect", description: "Commissioning on-prem GKE, configuring Cloud Interconnect, and syncing Anthos Config Management.", outcome: "Operational on-premises Google Cloud environment." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Unified monitoring, capacity alerts, and rapid hardware incident escalation.", outcome: "Consistent low-latency hybrid cloud operations." },
    ],
    techGroups: [
      { groupName: "Hybrid Platform", technologies: ["Google Distributed Cloud", "Anthos Service Mesh", "Anthos Config Management", "GKE On-Prem"] },
      { groupName: "Networking", technologies: ["Cloud Interconnect", "Cloud Router", "HA VPN", "Private Service Connect"] },
    ],
    benefits: [
      { metric: "< 5ms", label: "Local Latency", description: "Ultra-fast response for local factory/trading systems.", classification: "operational" },
      { metric: "100%", label: "API Consistency", description: "Deploy identical Kubernetes manifests to on-prem and cloud.", classification: "operational" },
    ],
    industries: [
      { name: "Manufacturing & Logistics", description: "Real-time edge processing and computer vision on factory floors.", complianceTags: ["ISO 9001"], iconType: "legal" },
      { name: "Financial Services", description: "High-frequency trading environments with strict low-latency requirements.", complianceTags: ["FCA", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "What is Google Distributed Cloud?", answer: "Google Distributed Cloud is a portfolio of hardware and software solutions that extends Google Cloud's infrastructure and services to the edge, on-premises data centres, and sovereign cloud environments." },
    ],
    businessChallenges: ["Data residency constraints", "Edge latency bottlenecks", "Hybrid operational silos"],
    devopstrioSolution: "Enterprise Google Distributed Cloud stewardship providing consistent Google Cloud APIs and operations locally.",
    scopeOfServices: [{ title: "Distributed Cloud Operations", description: "Local GKE, gateway, and compute management." }],
    keyCapabilities: ["Google Distributed Cloud", "Cloud Interconnect", "Anthos Config Management", "Unified Monitoring"],
    technologies: ["Google Distributed Cloud", "Cloud Interconnect", "GKE On-Prem", "Cloud Router"],
    businessBenefits: [{ metric: "< 5ms", label: "Edge Latency", description: "Low-latency on-premises processing." }],
    relatedServices: ["gke-enterprise-hybrid", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "gcp-gke-enterprise-hybrid",
    slug: "gke-enterprise-hybrid",
    providerId: "gcp",
    providerSlug: "gcp",
    providerName: "Google Cloud Platform",
    title: "GKE Enterprise Hybrid Operations",
    category: "cloud",
    badge: "Fleet Operations",
    iconName: "Network",
    shortDescription:
      "Managed GKE Enterprise fleets across Google Cloud, other clouds and on-premises: attached clusters, Config Sync, Policy Controller and Cloud Service Mesh.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "GKE Enterprise Hybrid Operations UK | Devopstrio",
    seoDescription:
      "Managed GKE Enterprise UK. Fleet management, attached clusters on AWS and Azure, on-premises GKE, Config Sync, Policy Controller and Cloud Service Mesh.",
    heroHeadline: "One Fleet, Every Cluster: GKE Enterprise Across Clouds and Data Centres",
    heroSubheadline:
      "We bring your Kubernetes clusters on Google Cloud, AWS, Azure and on-premises into a single GKE Enterprise fleet with consistent configuration, policy and service mesh.",
    heroCtas: {
      primary: { label: "Request a Fleet Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a GKE Enterprise Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response", classification: "contractual", disclaimer: "Critical cluster or fleet incidents acknowledged and worked by a Devopstrio engineer within 15 minutes.", approved: true },
      { value: "24/7/365", label: "Fleet Monitoring", classification: "operational", disclaimer: "Continuous monitoring of fleet clusters, Config Sync status and mesh health.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Configuration held in your Git repositories as standard Kubernetes resources.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Fleet host projects, clusters and repositories remain in your own accounts.", approved: true },
    ],
    overviewParagraphs: [
      "Most organisations running Kubernetes at scale have clusters in more than one place: GKE on Google Cloud, EKS or AKS from other teams or acquisitions, and clusters in their own data centres. Each is configured differently, policies drift and nobody has a single view of what is running where.",
      "Devopstrio operates GKE Enterprise (formerly Anthos) to bring those clusters under one fleet. We register GKE clusters, attach EKS and AKS clusters, manage GKE clusters on VMware and bare metal through the fleet, and use Config Sync, Policy Controller and Cloud Service Mesh to keep configuration, security and traffic consistent. The underlying Google Distributed Cloud infrastructure and hybrid networking sit with our Google Distributed Cloud operations service.",
    ],
    challenges: [
      "Clusters on different clouds and on-premises are configured and secured in different ways.",
      "Configuration drift goes unnoticed until it causes an incident or an audit finding.",
      "Service-to-service traffic between clusters is unencrypted or relies on custom tooling.",
      "No single view of cluster health, versions and policy compliance across the estate.",
    ],
    solutionHeading: "Consistent Kubernetes Operations Wherever Clusters Run",
    solutionDescription:
      "We use GKE Enterprise fleet features to apply the same configuration, policy, identity and mesh across every cluster, managed from Git and observed from one place.",
    differentiatorBullets: [
      "Fleet design with team scopes and namespaces that reflect how your organisation actually works",
      "Attached clusters bring existing EKS and AKS clusters under fleet management without rebuilding them",
      "GitOps with Config Sync and policy guardrails with Policy Controller across every cluster",
      "Cloud Service Mesh for mutual TLS, traffic management and service-level observability between clusters",
    ],
    capabilities: [
      {
        number: "01",
        title: "Fleet Design and Management",
        description: "Designing fleet host projects, team scopes, fleet namespaces and Workload Identity Federation, and managing cluster upgrades and versions across the fleet.",
        deliverables: ["Fleet architecture and team scope design", "Cluster registration and onboarding", "Fleet-wide upgrade and version plan"],
      },
      {
        number: "02",
        title: "Attached and On-Premises Clusters",
        description: "Attaching Amazon EKS and Azure AKS clusters to the fleet and operating GKE clusters on VMware and bare metal (Google Distributed Cloud software only) alongside GKE on Google Cloud.",
        deliverables: ["Attached cluster onboarding for EKS and AKS", "On-premises GKE cluster lifecycle runbooks", "Unified fleet inventory and dashboards"],
      },
      {
        number: "03",
        title: "Config Sync and Policy Controller",
        description: "Structuring Git repositories for fleet configuration, syncing it to every cluster with Config Sync and enforcing security and compliance constraints with Policy Controller.",
        deliverables: ["Config Sync repository structure", "Policy Controller bundles and custom constraints", "Drift and compliance reporting"],
      },
      {
        number: "04",
        title: "Cloud Service Mesh",
        description: "Deploying Cloud Service Mesh across fleet clusters for mutual TLS, authorisation policies, traffic splitting and service-level objectives.",
        deliverables: ["Mesh topology and onboarding plan", "mTLS and authorisation policies", "Service-level dashboards and SLOs"],
      },
    ],
    inclusions: [
      { title: "Fleet Operations", description: "Running the fleet day to day.", items: ["Cluster registration and attachment", "Fleet-wide upgrade planning", "24/7 cluster health monitoring", "Fleet inventory reporting"] },
      { title: "Configuration and Policy", description: "Consistency through GitOps.", items: ["Config Sync repository management", "Policy Controller constraint management", "Drift detection and remediation", "Compliance reporting"] },
      { title: "Service Mesh", description: "Secure, observable traffic.", items: ["Cloud Service Mesh lifecycle", "mTLS and authorisation policy management", "Traffic management for releases", "Service-level monitoring"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Estate Discovery", description: "Inventorying clusters across Google Cloud, other clouds and on-premises, with versions, configuration and policy gaps.", outcome: "Fleet design and onboarding plan." },
      { step: "02", title: "Fleet Onboarding", description: "Registering and attaching clusters, setting up Config Sync and Policy Controller and rolling out Cloud Service Mesh in waves.", outcome: "All clusters managed as one fleet." },
      { step: "03", title: "Managed Fleet Operations", description: "Monitoring, upgrades, policy updates and mesh management under a managed service agreement.", outcome: "Consistent, compliant Kubernetes across the estate." },
    ],
    techGroups: [
      { groupName: "Fleet Platform", technologies: ["GKE Enterprise", "GKE Attached Clusters (EKS, AKS)", "GKE on VMware and Bare Metal", "Connect Gateway"] },
      { groupName: "Configuration and Policy", technologies: ["Config Sync", "Policy Controller", "Fleet Workload Identity Federation", "Git (GitHub, GitLab, Cloud Source)"] },
      { groupName: "Mesh and Observability", technologies: ["Cloud Service Mesh", "Cloud Monitoring", "Google Cloud Managed Service for Prometheus", "Cloud Logging"] },
    ],
    benefits: [
      { metric: "Zero", label: "Vendor Lock-in", description: "Fleet configuration lives in your Git repositories as standard Kubernetes resources.", classification: "operational" },
      { metric: "24/7/365", label: "Fleet Coverage", description: "Engineers monitoring every cluster in the fleet, wherever it runs.", classification: "operational" },
      { metric: "Audit-ready", label: "Policy Compliance", description: "Policy Controller reports show which clusters meet which constraints.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Consistent security policy across cloud and on-premises clusters, with compliance evidence for internal audit and regulators.", complianceTags: ["FCA", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Clusters kept in specific locations for data residency, managed with the same policies and controls as cloud workloads.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Kubernetes estates spread across clouds after growth or acquisition, brought under one fleet with consistent releases.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "What is the relationship between GKE Enterprise and Anthos?", answer: "GKE Enterprise is the current name for the capabilities previously sold as Anthos. Fleet management, Config Sync, Policy Controller and Cloud Service Mesh were formerly known as parts of Anthos, including Anthos Config Management and Anthos Service Mesh." },
      { question: "Can we manage our existing EKS and AKS clusters without migrating them?", answer: "Yes. GKE attached clusters let you register existing Amazon EKS and Azure AKS clusters to your fleet. They keep running on their own cloud while you apply fleet configuration, policy and observability from Google Cloud." },
      { question: "How does this differ from your Google Distributed Cloud operations service?", answer: "Google Distributed Cloud operations covers the on-premises and edge infrastructure itself, including hardware, sovereign deployments and hybrid connectivity. This service covers the fleet layer on top: how clusters on every platform are configured, secured and connected." },
      { question: "Do we need Cloud Service Mesh on every cluster?", answer: "No. We usually start with the services that need mutual TLS, cross-cluster traffic or fine-grained traffic control, then extend the mesh where it adds clear value. Config Sync and Policy Controller can be rolled out to the whole fleet independently of the mesh." },
    ],
    businessChallenges: ["Inconsistent cluster configuration", "Policy drift across clouds", "No unified Kubernetes view"],
    devopstrioSolution: "Managed GKE Enterprise fleet operations across Google Cloud, AWS, Azure and on-premises, with Config Sync, Policy Controller and Cloud Service Mesh.",
    scopeOfServices: [{ title: "Fleet Operations", description: "Cluster registration, attachment, upgrades and monitoring." }, { title: "Configuration, Policy and Mesh", description: "Config Sync, Policy Controller and Cloud Service Mesh management." }],
    keyCapabilities: ["Fleet Management", "Attached Clusters", "Config Sync and Policy Controller", "Cloud Service Mesh"],
    technologies: ["GKE Enterprise", "GKE Attached Clusters", "Config Sync", "Policy Controller", "Cloud Service Mesh"],
    businessBenefits: [{ metric: "Zero", label: "Vendor Lock-in", description: "Fleet configuration held as standard Kubernetes resources in your Git." }],
    relatedServices: ["hybrid-cloud-management", "kubernetes-management", "governance", "ci-cd-pipelines"],
  },
];
