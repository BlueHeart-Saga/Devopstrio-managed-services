import { CloudServiceItem } from "./types";

export const azureServices: CloudServiceItem[] = [
  {
    id: "azure-managed-services",
    slug: "managed-services",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Microsoft Azure Managed Services",
    category: "cloud",
    badge: "Certified Microsoft Operations",
    iconName: "Cloud",
    shortDescription:
      "Enterprise 24/7 Microsoft Azure infrastructure management, virtual machine fleet operations, automated patching, subscription governance, and financial-backed SLAs.",
    slaTier: "Enterprise Cloud - P1 < 15 min",
    seoTitle: "Azure Managed Services UK | 24/7 Azure MSP | Devopstrio",
    seoDescription:
      "Certified Azure managed services provider UK. Proactive 24/7 Azure monitoring, VM fleet operations, automated patching, governance, and SLA support.",
    heroHeadline: "Enterprise Microsoft Azure Managed Services",
    heroSubheadline:
      "Proactive 24/7 infrastructure administration, VM fleet management, and continuous optimization delivered by certified Microsoft Azure principal engineers.",
    heroCtas: {
      primary: { label: "Request Azure Infrastructure Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule Azure Architecture Discovery", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment under signed Enterprise SLA agreement.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Measured across managed Azure enterprise landing zones.", approved: true },
      { value: "24/7/365", label: "Follow-The-Sun SRE Ops", classification: "operational", disclaimer: "Continuous monitoring across London, US, and India SOC hubs.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains exclusive root ownership of all subscriptions and tenants.", approved: true },
    ],
    overviewParagraphs: [
      "Modern enterprises depend on Microsoft Azure to run critical ERPs, microservices, and line-of-business applications. However, managing enterprise-scale Azure subscriptions requires continuous engineering—from network security groups and VM patching to capacity forecasting and license compliance.",
      "Devopstrio acts as your dedicated Azure Cloud Operations team. We deploy enterprise landing zones, manage virtual machines and App Services, enforce strict Azure Policy guardrails, and provide 24/7 incident response with contractual financial SLAs.",
    ],
    challenges: [
      "Unplanned Azure VM outages, capacity bottlenecks, and slow troubleshooting.",
      "Fragmented subscription management without centralized billing or policy governance.",
      "Inconsistent patch cycles leading to critical operating system vulnerabilities.",
      "Spiraling cloud bills caused by unattached disks, over-provisioned VMs, and idle PaaS services.",
    ],
    solutionHeading: "Enterprise Azure Stewardship",
    solutionDescription:
      "We provide end-to-end administration of your Azure environment using Infrastructure as Code (Bicep/Terraform), Azure Lighthouse, and enterprise-grade monitoring.",
    differentiatorBullets: [
      "No proprietary portals or billing markups—you retain direct Microsoft billing",
      "Automated out-of-hours patch management with health check rollbacks",
      "Contractual < 15 minute response time for critical production incidents",
      "Full alignment with Microsoft Cloud Adoption Framework (CAF)",
    ],
    capabilities: [
      {
        number: "01",
        title: "24/7 Azure Infrastructure Monitoring & Incident Management",
        description: "Continuous telemetry tracking across Azure Monitor, Log Analytics, and custom metrics with immediate senior engineer triage.",
        deliverables: ["Azure Monitor alerting rules", "Automated remediation runbooks", "24/7 critical incident response"],
      },
      {
        number: "02",
        title: "Virtual Machine Fleet & OS Patch Management",
        description: "Automated patch baselines, maintenance windows, and staging ring rollouts using Azure Update Manager.",
        deliverables: ["Automated staging patch rings", "Pre- and post-patch reboot verification", "Zero-day vulnerability hotfixing"],
      },
      {
        number: "03",
        title: "Virtual Network & Connectivity Administration",
        description: "Management of Azure Virtual Networks, Subnets, Network Security Groups (NSGs), Azure Firewall, and ExpressRoute circuits.",
        deliverables: ["Hub-and-spoke VNet peering", "Route table & NSG rule maintenance", "Secure VPN and ExpressRoute monitoring"],
      },
      {
        number: "04",
        title: "Azure Governance & Policy Enforcement",
        description: "Enforcing security baselines and resource tagging across all subscriptions with Azure Policy and Management Groups.",
        deliverables: ["Automated tagging policies", "CIS Azure benchmark enforcement", "Access review and RBAC audits"],
      },
    ],
    inclusions: [
      { title: "Compute & Storage Management", description: "VM sizing, disk lifecycle, App Services, and blob storage management.", items: ["Azure VM monitoring", "Managed Disk resizing", "Azure App Service scaling", "Blob storage tiering"] },
      { title: "Network & Security", description: "Core Azure connectivity and perimeter protection.", items: ["NSG & route table optimization", "Azure Firewall rules", "Load Balancer management", "Private Endpoint configuration"] },
      { title: "Operational Continuity", description: "Automated backups and maintenance.", items: ["Azure Backup vault administration", "Disaster recovery readiness checks", "Monthly health & performance reporting", "Quarterly architecture reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Subscription Onboarding & Audit", description: "We conduct an in-depth review of your Azure subscriptions, IAM, and resource configurations.", outcome: "Comprehensive Azure Health Scorecard & gap roadmap." },
      { step: "02", title: "Landing Zone Standardization", description: "Implementation of hub-and-spoke networking, policy guardrails, and centralized log analytics.", outcome: "Secure, CAF-compliant Azure operational foundation." },
      { step: "03", title: "Continuous 24/7 Management", description: "Proactive monitoring, incident resolution, patching, and capacity management.", outcome: "99.99% infrastructure availability and guaranteed SLAs." },
    ],
    techGroups: [
      { groupName: "Compute & Core", technologies: ["Azure Virtual Machines", "Azure App Services", "Virtual Machine Scale Sets", "Azure Functions"] },
      { groupName: "Networking", technologies: ["Azure Virtual Network", "Azure Firewall", "Application Gateway", "Azure ExpressRoute", "Private Link"] },
      { groupName: "Operations & Tools", technologies: ["Azure Monitor", "Log Analytics", "Azure Update Manager", "Azure Lighthouse", "Bicep / Terraform"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Multi-region architecture and proactive telemetry.", classification: "contractual" },
      { metric: "< 15 min", label: "P1 Incident SLA", description: "Direct access to senior Microsoft Azure certified engineers.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "You retain direct Microsoft licensing and subscription ownership.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA-compliant Azure landing zones with strict data residency controls.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Secure NHS DSPT and UK GDPR compliant Azure cloud environments.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "High-scale multi-tenant Azure architectures with zero downtime.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does Devopstrio connect to our Azure environment?", answer: "We access your tenant securely using Azure Lighthouse or dedicated delegated admin privileges with conditional access and MFA. You maintain full audit logs and root control." },
      { question: "Do you support hybrid environments connected via ExpressRoute or VPN?", answer: "Yes. Our team manages on-premises to Azure hybrid connections, including ExpressRoute circuits, Site-to-Site VPNs, and Azure Arc deployments." },
      { question: "Can you manage Azure environments in specific sovereign or regional data centres?", answer: "Yes. We support all global Azure commercial regions, including UK South, UK West, US East/West, and EU regions with strict data sovereignty compliance." },
    ],
    businessChallenges: ["Unpredictable downtime", "Lack of internal Azure specialists", "Inconsistent patch management"],
    devopstrioSolution: "Enterprise managed services offering 24/7 SRE coverage, automated maintenance, and contractual SLAs.",
    scopeOfServices: [{ title: "Infrastructure Monitoring", description: "24/7 metric tracking and incident resolution." }, { title: "Patching & Maintenance", description: "Regular OS and software updates." }],
    keyCapabilities: ["24/7 Telemetry", "Azure Update Manager", "Virtual Network Peering", "Azure Policy Governance"],
    technologies: ["Azure VMs", "Azure Monitor", "Log Analytics", "Bicep", "Terraform"],
    businessBenefits: [{ metric: "35%", label: "TCO Reduction", description: "Operational efficiency and automation." }],
    relatedServices: ["consulting-services", "cost-optimization", "security-management", "kubernetes-management"],
  },

  {
    id: "azure-consulting-services",
    slug: "consulting-services",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Consulting Services",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic Azure architecture design, Cloud Adoption Framework (CAF) roadmaps, Well-Architected Framework reviews, and enterprise digital transformation advisory.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Azure Consulting Services UK | Devopstrio",
    seoDescription:
      "Independent Microsoft Azure consulting UK. Expert enterprise cloud architecture, Well-Architected reviews, and landing zones by principal Azure architects.",
    heroHeadline: "Microsoft Azure Consulting Services",
    heroSubheadline:
      "Principal-led cloud architecture design, Well-Architected assessments, and Cloud Adoption Framework roadmaps tailored to your enterprise strategic objectives.",
    heroCtas: {
      primary: { label: "Schedule 30-Min Architecture Discovery", href: "/request-consultation" },
      secondary: { label: "Request Azure Well-Architected Review", href: "/request-it-assessment" },
    },
    claims: [
      { value: "100%", label: "Independent Guidance", classification: "operational", disclaimer: "Zero proprietary software vendor lock-in.", approved: true },
      { value: "100%", label: "Well-Architected Alignment", classification: "operational", disclaimer: "Rigorous evaluation across all 5 Azure WAF pillars.", approved: true },
      { value: "30-50%", label: "Faster Implementation", classification: "representative", disclaimer: "Using production-tested Bicep/Terraform blueprints.", approved: true },
    ],
    overviewParagraphs: [
      "Successful cloud initiatives require deep architectural clarity before deploying workloads. Suboptimal design leads to operational fragility, unexpected egress costs, and security compliance gaps that are costly to remediate post-launch.",
      "Devopstrio's Azure Consulting Practice guides executive teams through complex technical decisions. Whether you are building your first enterprise landing zone, planning an SAP or ERP cloud migration, or refactoring monoliths into microservices, our principal architects deliver actionable roadmaps backed by code.",
    ],
    challenges: [
      "Uncertainty around cloud migration scope, licensing dependencies, and hidden costs.",
      "Fragmented, ad-hoc architectures lacking scalability, disaster recovery, and security baselines.",
      "Difficulty aligning business requirements with the vast Microsoft Azure product catalog.",
      "Internal IT skill gaps preventing the adoption of modern infrastructure as code and microservices.",
    ],
    solutionHeading: "Strategic Azure Engineering",
    solutionDescription:
      "We partner with your leadership to design scalable, secure, and cost-efficient Azure solutions with clear milestones and concrete IaC deliverables.",
    differentiatorBullets: [
      "Direct engagement with principal architects—no junior consultants or sales gatekeepers",
      "Production-ready Infrastructure as Code (Bicep/Terraform) delivered alongside architecture blueprints",
      "Rigorous adherence to the Microsoft Cloud Adoption Framework (CAF)",
      "Pragmatic cost modeling incorporating Azure Hybrid Benefit, reservations, and licensing",
    ],
    capabilities: [
      {
        number: "01",
        title: "Azure Well-Architected Framework Reviews",
        description: "Comprehensive audits evaluating your workloads across Reliability, Security, Cost Optimization, Operational Excellence, and Performance Efficiency.",
        deliverables: ["Full WAF assessment scorecard", "Prioritized remediation matrix", "Immediate risk mitigation plan"],
      },
      {
        number: "02",
        title: "Enterprise Landing Zone Architecture",
        description: "Designing scalable multi-subscription landing zones following CAF guidelines with centralized networking, shared services, and policy controls.",
        deliverables: ["Management group hierarchy design", "Hub-and-spoke network topology", "Automated Bicep/Terraform deployment repository"],
      },
      {
        number: "03",
        title: "Cloud Migration Strategy & Planning",
        description: "TCO modeling, application dependency discovery, wave migration scheduling, and cutover architecture for zero-data-loss execution.",
        deliverables: ["Application dependency map", "Total Cost of Ownership (TCO) model", "Migration execution playbook"],
      },
      {
        number: "04",
        title: "Azure Application Modernization Advisory",
        description: "Guiding transitions from monolithic VMs to Azure App Services, Azure Container Apps, and Azure Kubernetes Service (AKS).",
        deliverables: ["Containerization feasibility roadmap", "CI/CD pipeline architecture", "Microservices governance model"],
      },
    ],
    inclusions: [
      { title: "Architecture Deliverables", description: "Core documentation and technical diagrams.", items: ["HLD and LLD architecture diagrams", "Capacity and sizing models", "Infrastructure as Code repositories", "Security baseline definitions"] },
      { title: "Executive Engagement", description: "Strategic alignment and stakeholder workshops.", items: ["vCTO / principal architect workshops", "Vendor licensing reviews", "Executive steering committee presentations", "Engineering handover sessions"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery & Objective Alignment", description: "Reviewing business objectives, current architecture, compliance mandates, and budgetary constraints.", outcome: "Architecture Discovery Brief." },
      { step: "02", title: "Analysis & Architectural Design", description: "Modeling target architectures, conducting WAF assessments, and preparing IaC blueprints.", outcome: "Comprehensive High-Level Architecture (HLD)." },
      { step: "03", title: "Execution Roadmap & Handover", description: "Structuring phased delivery waves with pilot validation and knowledge transfer to internal teams.", outcome: "Actionable Migration & Modernization Roadmap." },
    ],
    techGroups: [
      { groupName: "Architecture & Governance", technologies: ["Azure Cloud Adoption Framework", "Azure Landing Zones", "Azure Policy", "Management Groups"] },
      { groupName: "Deployment Automation", technologies: ["Bicep", "Terraform", "GitHub Actions", "Azure DevOps"] },
      { groupName: "Security & Networking", technologies: ["Azure Virtual WAN", "ExpressRoute", "Azure Firewall", "Defender for Cloud"] },
    ],
    benefits: [
      { metric: "100%", label: "WAF Compliance", description: "Architectures aligned to Microsoft best practices.", classification: "operational" },
      { metric: "40%", label: "Lower Risk", description: "Pre-validated architecture prevents post-deployment rework.", classification: "representative" },
      { metric: "30%", label: "Reduced TCO", description: "Optimized sizing and license efficiency from day one.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "Resilient Azure architectures designed for FCA and PCI-DSS compliance.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Legal & Professional", description: "Secure, high-availability document and case management cloud platforms.", complianceTags: ["GDPR", "Cyber Essentials Plus"], iconType: "legal" },
    ],
    faqs: [
      { question: "What is the typical duration of an Azure Architecture Review?", answer: "A focused Well-Architected assessment typically spans 1 to 2 weeks, resulting in an executive briefing and an actionable technical remediation roadmap." },
      { question: "Do you deliver code or just PowerPoint recommendations?", answer: "We deliver production-ready Infrastructure as Code (Bicep or Terraform) along with comprehensive architecture blueprints so your team can deploy immediately." },
    ],
    businessChallenges: ["Architectural uncertainty", "Cloud sprawl", "Migration risk"],
    devopstrioSolution: "Principal-led advisory delivering WAF assessments, CAF landing zones, and production IaC blueprints.",
    scopeOfServices: [{ title: "WAF Assessments", description: "5-pillar architectural review." }, { title: "Landing Zone Design", description: "Scalable enterprise blueprints." }],
    keyCapabilities: ["CAF Alignment", "Terraform/Bicep IaC", "WAF Reviews", "TCO Modeling"],
    technologies: ["Bicep", "Terraform", "Azure Monitor", "Azure Policy"],
    businessBenefits: [{ metric: "30%", label: "Reduced TCO", description: "Optimized infrastructure designs." }],
    relatedServices: ["cloud-strategy-advisory", "managed-services", "cost-optimization", "cloud-migration"],
  },

  {
    id: "azure-cloud-strategy-advisory",
    slug: "cloud-strategy-advisory",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Cloud Strategy Advisory",
    category: "cloud",
    badge: "Executive Cloud Advisory",
    iconName: "Compass",
    shortDescription:
      "Board-level Azure cloud strategy: business cases, adoption roadmaps and cloud operating models aligned to the Strategy and Plan phases of the Microsoft Cloud Adoption Framework.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Azure Cloud Strategy Advisory UK | Devopstrio",
    seoDescription:
      "Executive Azure cloud strategy advisory UK. Board-ready business cases, CAF-aligned adoption roadmaps and cloud operating model design for leadership teams.",
    heroHeadline: "Azure Cloud Strategy Advisory for Leadership Teams",
    heroSubheadline:
      "Turn cloud ambition into a funded, governed plan. We help boards and executive teams define why, what and when for Microsoft Azure before a single workload moves.",
    heroCtas: {
      primary: { label: "Request a Cloud Strategy Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an Executive Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Board-ready", label: "Business Case Format", classification: "operational", disclaimer: "Business cases are structured for board and investment committee review, with stated assumptions and options.", approved: true },
      { value: "CAF-aligned", label: "Strategy & Plan Methodology", classification: "operational", disclaimer: "Engagements follow the Strategy and Plan phases of the Microsoft Cloud Adoption Framework.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Recommendations are independent; you retain direct Microsoft licensing and commercial relationships.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains exclusive ownership of all tenants, subscriptions and strategy artefacts.", approved: true },
    ],
    overviewParagraphs: [
      "Most stalled cloud programmes do not fail on technology. They fail because the business outcomes were never agreed, the investment case was never tested, or nobody decided how IT, finance, security and the business units would work together once workloads were in Azure.",
      "Devopstrio's Cloud Strategy Advisory works with boards, CIOs, CFOs and transformation leads to answer those questions first. Using the Strategy and Plan phases of the Microsoft Cloud Adoption Framework, we define motivations and measurable outcomes, build the financial case, rationalise the application estate and design the operating model, so technical delivery starts with a clear mandate.",
    ],
    challenges: [
      "No agreed view at board level on why the organisation is moving to Azure or what success looks like.",
      "Cloud business cases that compare list prices rather than total cost, risk and business value.",
      "Adoption plans built application by application with no sequencing, funding model or decision rights.",
      "Unclear ownership between IT, security, finance and business units once workloads move to the cloud.",
    ],
    solutionHeading: "Strategy Before Architecture",
    solutionDescription:
      "We give leadership teams a defensible cloud strategy: documented outcomes, a tested investment case, a sequenced adoption plan and an operating model that assigns accountability for cost, risk and delivery.",
    differentiatorBullets: [
      "Senior advisors who work directly with executive and board stakeholders",
      "Business cases that model cost, risk and value scenarios, not a single headline figure",
      "Structured use of the Cloud Adoption Framework Strategy and Plan phases and the Azure Migrate business case",
      "Technology-neutral recommendations, including where a workload should stay on-premises or move to SaaS",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cloud Strategy & Business Outcomes",
        description: "Facilitated executive workshops to capture business motivations, define measurable outcomes and agree the strategic principles that govern every cloud decision.",
        deliverables: ["Documented cloud motivations and outcomes", "Strategic principles and decision criteria", "Executive stakeholder alignment summary"],
      },
      {
        number: "02",
        title: "Business Case & Financial Modelling",
        description: "Total cost of ownership and value modelling across on-premises, Azure and SaaS options, including licensing, migration cost, run cost and risk.",
        deliverables: ["Board-ready business case with options", "Multi-year cost and value model", "Assumptions, sensitivities and risk register"],
      },
      {
        number: "03",
        title: "Digital Estate Rationalisation & Adoption Roadmap",
        description: "Assessing the application portfolio against the 5 Rs (rehost, refactor, rearchitect, rebuild, replace) and sequencing it into a funded, phased adoption plan.",
        deliverables: ["Application portfolio disposition", "Sequenced adoption roadmap by wave", "Skills readiness and resourcing plan"],
      },
      {
        number: "04",
        title: "Cloud Operating Model Design",
        description: "Defining how the organisation will run cloud: decision rights, funding and chargeback approach, platform team structure, governance forums and the role of managed service partners.",
        deliverables: ["Target cloud operating model", "RACI across IT, security, finance and business units", "Cloud Centre of Excellence charter"],
      },
    ],
    inclusions: [
      { title: "Executive Engagement", description: "Structured sessions with senior stakeholders.", items: ["Board and executive committee workshops", "CIO and CFO strategy sessions", "Investment committee briefing packs", "Quarterly strategy reviews"] },
      { title: "Strategy Artefacts", description: "Documents that leadership can approve and fund.", items: ["Cloud strategy document", "Business case and financial model", "Adoption roadmap and milestone plan", "Risk and dependency register"] },
      { title: "Operating Model & Readiness", description: "Preparing the organisation, not only the platform.", items: ["Operating model and RACI", "Cloud Centre of Excellence charter", "Skills and training plan", "Hand-off brief for technical delivery teams"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Strategy Definition", description: "Executive interviews and workshops to capture motivations, outcomes, constraints and risk appetite.", outcome: "Agreed cloud strategy and success measures." },
      { step: "02", title: "Business Case & Plan", description: "Financial modelling, estate rationalisation and adoption sequencing aligned to the CAF Plan phase.", outcome: "Approved business case and phased adoption roadmap." },
      { step: "03", title: "Operating Model & Mobilisation", description: "Designing governance, funding and team structures, then briefing the teams who will deliver.", outcome: "Mandated programme ready for technical delivery." },
    ],
    techGroups: [
      { groupName: "Frameworks & Methodology", technologies: ["Microsoft Cloud Adoption Framework", "Azure Well-Architected Framework", "FinOps Framework", "Cloud Centre of Excellence model"] },
      { groupName: "Assessment & Planning Tools", technologies: ["Azure Migrate", "Azure Migrate Business Case", "Azure Pricing Calculator", "Azure Advisor"] },
      { groupName: "Governance Foundations", technologies: ["Azure Landing Zones", "Management Groups", "Azure Policy", "Azure Cost Management"] },
    ],
    benefits: [
      { metric: "Board-ready", label: "Investment Case", description: "A business case with stated assumptions and options that finance and the board can scrutinise.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Independent advice; you keep direct Microsoft licensing and commercial control.", classification: "operational" },
      { metric: "100%", label: "Client Ownership", description: "All strategy documents, models and roadmaps belong to you.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cloud strategies that address FCA and PRA expectations on outsourcing, operational resilience and exit planning from the outset.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Adoption roadmaps that account for patient data residency, clinical system dependencies and NHS information governance.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Cloud strategies tied to product growth, gross margin and the cost of serving each customer.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is Cloud Strategy Advisory different from your Azure consulting services?", answer: "Strategy Advisory works with executive and board stakeholders on why and when to adopt Azure: outcomes, business case, roadmap and operating model. Our Azure consulting service covers the technical design that follows, such as Well-Architected reviews and landing zone architecture." },
      { question: "Which parts of the Cloud Adoption Framework does this cover?", answer: "The engagement centres on the CAF Strategy and Plan phases: defining motivations and outcomes, building the business case, rationalising the digital estate and creating the adoption plan. It also sets the governance and operating model principles that the Ready, Govern and Manage phases then implement." },
      { question: "Will the business case always recommend moving to Azure?", answer: "No. We model on-premises, Azure, hybrid and SaaS options side by side. Where a workload is better retained, replaced with SaaS or retired, the business case says so." },
      { question: "Who should be involved from our side?", answer: "Typically the CIO or CTO, a finance lead, the head of security or risk, and representatives of the main business units. Board or investment committee members join for the business case review." },
    ],
    businessChallenges: ["No agreed cloud outcomes", "Untested investment case", "Unclear operating model and ownership"],
    devopstrioSolution: "Executive cloud strategy advisory delivering board-ready business cases, CAF-aligned adoption roadmaps and a target cloud operating model.",
    scopeOfServices: [{ title: "Cloud Strategy & Business Case", description: "Outcomes, financial modelling and investment options." }, { title: "Adoption Roadmap & Operating Model", description: "Sequenced plan, governance and accountability design." }],
    keyCapabilities: ["Executive Workshops", "Business Case Modelling", "Adoption Roadmaps", "Cloud Operating Model"],
    technologies: ["Cloud Adoption Framework", "Azure Migrate", "Azure Pricing Calculator", "Azure Cost Management"],
    businessBenefits: [{ metric: "Board-ready", label: "Cloud Business Case", description: "A funded, defensible plan before technical delivery begins." }],
    relatedServices: ["consulting-services", "cloud-migration", "finops-services", "governance"],
  },

  {
    id: "azure-cost-optimization",
    slug: "cost-optimization",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Cost Optimization",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Data-driven Microsoft Azure cost reduction, reservation planning, Azure Savings Plans, Spot instance utilization, and automated waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "Azure Cost Optimization Services UK | Devopstrio",
    seoDescription:
      "Slash Azure cloud spend by 25-45% with certified Azure FinOps consultants. Reserved Instances, Savings Plans, and continuous automated rightsizing UK.",
    heroHeadline: "Microsoft Azure Cost Optimization",
    heroSubheadline:
      "Eliminate cloud waste, optimize reservation commitments, and establish continuous financial governance across your Azure subscriptions.",
    heroCtas: {
      primary: { label: "Request Free Azure Cost Audit", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "25-45%", label: "Average Cost Reduction", classification: "representative", disclaimer: "Demonstrated across client production Azure environments.", approved: true },
      { value: "100%", label: "Zero Disruption", classification: "operational", disclaimer: "Optimization executed without impacting system performance or availability.", approved: true },
      { value: "30 Days", label: "Average Payback Target", classification: "representative", disclaimer: "Identified waste reduction typically offsets advisory fees in month one.", approved: true },
    ],
    overviewParagraphs: [
      "As Azure environments expand, cloud waste accelerates. Over-provisioned virtual machines, orphaned disks, unutilized App Service plans, and neglected snapshot retention can rapidly inflate monthly expenditure without improving application performance.",
      "Devopstrio delivers an ongoing FinOps partnership that brings financial accountability to your engineering teams. We analyze your telemetry, execute automated rightsizing, orchestrate 1-year and 3-year Reservations and Savings Plans, and enforce automated shutdown schedules for non-production environments.",
    ],
    challenges: [
      "Uncontrolled monthly Azure bill increases without corresponding business growth.",
      "Difficulty forecasting cloud spend or attributing costs to specific business units.",
      "Idle compute resources running continuously through weekends and off-peak hours.",
      "Underutilization of Microsoft licensing benefits, such as Azure Hybrid Benefit (AHB).",
    ],
    solutionHeading: "Proactive FinOps Stewardship",
    solutionDescription:
      "We combine automated cost analysis tools with senior engineering oversight to systematically identify waste, rightsize resources, and implement commitment strategies.",
    differentiatorBullets: [
      "Performance-guaranteed rightsizing—we never downsize without verifying CPU/memory telemetry",
      "Full leverage of Azure Hybrid Benefit (AHB) for Windows Server and SQL Server licensing",
      "Automated policy enforcement preventing deployment of unauthorized high-cost SKU types",
      "Executive monthly cost reporting with clear unit economics and ROI dashboards",
    ],
    capabilities: [
      {
        number: "01",
        title: "Compute Rightsizing & Idle Elimination",
        description: "Analyzing CPU, RAM, and network utilization over 30-day windows to downsize or reconfigure over-provisioned VMs and App Services.",
        deliverables: ["Rightsizing execution plan", "Orphaned storage and IP removal", "Automated non-production shutdown runbooks"],
      },
      {
        number: "02",
        title: "Reservations & Azure Savings Plans Management",
        description: "Modeling historical usage to recommend and procure 1-year or 3-year commitments, securing discounts up to 72% off pay-as-you-go rates.",
        deliverables: ["Reservation portfolio modeling", "Break-even and risk analysis", "Automated commitment tracking"],
      },
      {
        number: "03",
        title: "Storage Tiering & Snapshot Lifecycle",
        description: "Automating transitions from Premium SSD to Standard SSD and moving cold blob storage to Cool and Archive tiers.",
        deliverables: ["Blob lifecycle policy automation", "Unattached disk cleanup scripts", "Snapshot retention optimization"],
      },
      {
        number: "04",
        title: "Tagging Governance & Showback / Chargeback",
        description: "Enforcing mandatory resource tagging policies to enable granular department-level cost allocation and showback reporting.",
        deliverables: ["Azure Policy tagging definitions", "Custom Power BI / Cost Management dashboards", "Monthly department cost reports"],
      },
    ],
    inclusions: [
      { title: "Optimization Deliverables", description: "Direct actions to lower bills.", items: ["Monthly cost reduction audits", "Reservation portfolio management", "Licensing & Azure Hybrid Benefit optimization", "Automated shutdown runbooks"] },
      { title: "FinOps Governance", description: "Ongoing financial control.", items: ["Cost allocation tagging schemas", "Budget alerting & anomaly detection", "Executive monthly briefing", "Quarterly FinOps maturity review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Comprehensive Spend Analysis", description: "Connecting to Azure Cost Management to identify immediate quick-win savings and anomalies.", outcome: "Azure Cost Optimization Report with immediate savings targets." },
      { step: "02", title: "Quick-Win Remediation", description: "Deleting orphaned disks, decommissioning abandoned services, and adjusting obvious over-provisioning.", outcome: "15-25% immediate reduction in initial billing cycle." },
      { step: "03", title: "Strategic Commitment & Governance", description: "Procuring reservations, applying AHB licenses, and implementing automated tagging policies.", outcome: "Sustained long-term cost efficiency and predictable forecasting." },
    ],
    techGroups: [
      { groupName: "Cost Management Tools", technologies: ["Azure Cost Management", "Azure Advisor", "Power BI Cost Dashboards", "Azure FinOps Hub"] },
      { groupName: "Governance & Automation", technologies: ["Azure Policy", "Azure Automation", "Azure Logic Apps", "Azure Resource Graph"] },
      { groupName: "Licensing", technologies: ["Azure Hybrid Benefit (AHB)", "Reserved VM Instances", "Azure Savings Plans"] },
    ],
    benefits: [
      { metric: "35%+", label: "Average Bill Savings", description: "Direct reduction in monthly Azure expenditure.", classification: "representative" },
      { metric: "100%", label: "Cost Transparency", description: "Accurate cost allocation by project, team, and environment.", classification: "operational" },
      { metric: "Zero", label: "Downtime Impact", description: "Surgical rightsizing backed by telemetry analysis.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Scaling infrastructure profitably by reducing cloud COGS.", complianceTags: ["FinOps Foundation"], iconType: "tech" },
      { name: "Financial Services", description: "Eliminating cloud waste while maintaining strict high-availability SLAs.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "Will rightsizing our virtual machines impact application performance?", answer: "No. We analyze granular 30-day telemetry (P95/P99 CPU, memory, and IOPS) and execute rightsizing in controlled maintenance windows with instant rollback capability." },
      { question: "How does Azure Hybrid Benefit reduce our costs?", answer: "If you own existing Windows Server or SQL Server licenses with Software Assurance, Azure Hybrid Benefit allows you to run Azure VMs at the reduced base Linux compute rate, saving up to 40-55%." },
    ],
    businessChallenges: ["Runaway cloud spending", "Lack of cost visibility", "Unused commitments"],
    devopstrioSolution: "Managed FinOps providing continuous rightsizing, reservation optimization, and tagging governance.",
    scopeOfServices: [{ title: "Spend Audits", description: "Telemetry-driven cost analysis." }, { title: "Commitment Planning", description: "Reservations and Savings Plans management." }],
    keyCapabilities: ["Compute Rightsizing", "Azure Hybrid Benefit", "Reservation Modeling", "Budget Alerts"],
    technologies: ["Azure Cost Management", "Azure Advisor", "Power BI", "Azure Policy"],
    businessBenefits: [{ metric: "35%", label: "Average Bill Reduction", description: "Demonstrated across enterprise portfolios." }],
    relatedServices: ["finops-services", "managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "azure-finops-services",
    slug: "finops-services",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure FinOps Services",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "PieChart",
    shortDescription:
      "An ongoing Azure FinOps practice: cost allocation, showback and chargeback, budgets, forecasting and unit economics, run on a regular reporting cadence with your finance and engineering teams.",
    slaTier: "Managed FinOps - Monthly Cadence",
    seoTitle: "Azure FinOps Services UK | Managed FinOps | Devopstrio",
    seoDescription:
      "Managed Azure FinOps UK. Cost allocation, showback and chargeback, budgets, forecasting and unit economics aligned to the FinOps Foundation framework.",
    heroHeadline: "Azure FinOps Services: Make Cloud Cost Everyone's Job",
    heroSubheadline:
      "We build and run a FinOps practice across your Azure estate, giving finance, engineering and product owners shared, trusted cost data and a regular rhythm for acting on it.",
    heroCtas: {
      primary: { label: "Request a FinOps Maturity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Practice Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Monthly", label: "FinOps Reporting Cadence", classification: "operational", disclaimer: "Monthly cost, forecast and allocation reporting, with weekly anomaly review where agreed.", approved: true },
      { value: "Inform / Optimise / Operate", label: "FinOps Lifecycle", classification: "operational", disclaimer: "Practice structured around the FinOps Foundation framework phases.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on native Azure Cost Management and open FOCUS data; no proprietary billing platform.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains ownership of billing accounts, cost data and all reports.", approved: true },
    ],
    overviewParagraphs: [
      "One-off cost reviews deliver a quick reduction, then spend drifts back. Lasting control comes from a FinOps practice: accurate cost allocation, budgets that teams own, forecasts finance can rely on, and a regular forum where engineering and finance make cost decisions together.",
      "Devopstrio runs that practice for you on Azure. Following the FinOps Foundation framework, we establish allocation through tagging and cost allocation rules, deliver showback and chargeback, set budgets and anomaly alerts, track unit economics, and lead a recurring FinOps cadence with your stakeholders. One-off rightsizing and commitment purchasing sit with our Azure cost optimisation service.",
    ],
    challenges: [
      "Large portions of Azure spend cannot be attributed to a team, product or cost centre.",
      "Finance receives the invoice but engineering owns the decisions that drive it.",
      "Forecasts miss by wide margins, causing budget overruns and difficult conversations with the CFO.",
      "No way to tell whether rising cloud cost reflects business growth or inefficiency.",
    ],
    solutionHeading: "A FinOps Practice, Not a Project",
    solutionDescription:
      "We embed the people, process and data needed for continuous cloud financial management, so cost accountability sits with the teams that consume Azure and decisions are made on shared, trusted data.",
    differentiatorBullets: [
      "Practice structured on the FinOps Foundation framework: Inform, Optimise and Operate",
      "Cost data exported in the FinOps Open Cost and Usage Specification (FOCUS) format for portability",
      "Showback and chargeback models agreed with finance, not imposed by engineering",
      "Unit economics that relate Azure spend to business measures such as cost per customer or transaction",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cost Allocation & Tagging Strategy",
        description: "Designing a tagging taxonomy, enforcing it with Azure Policy and using Cost Management cost allocation rules to distribute shared and untaggable costs.",
        deliverables: ["Tagging taxonomy and policy definitions", "Cost allocation rules for shared services", "Monthly allocation coverage report"],
      },
      {
        number: "02",
        title: "Showback, Chargeback & Reporting",
        description: "Building cost views for each audience, from engineering teams to the board, using Cost Management, FinOps hubs and Power BI on exported FOCUS data.",
        deliverables: ["Showback or chargeback model agreed with finance", "Role-based cost dashboards", "Monthly FinOps report pack"],
      },
      {
        number: "03",
        title: "Budgets, Forecasting & Anomaly Management",
        description: "Setting budgets at subscription, resource group and team level, configuring cost anomaly alerts and maintaining a rolling forecast reconciled against actuals.",
        deliverables: ["Budget hierarchy and alert thresholds", "Rolling 12-month forecast", "Anomaly triage and root-cause notes"],
      },
      {
        number: "04",
        title: "Unit Economics & FinOps Governance",
        description: "Defining unit cost metrics, running the FinOps cadence and tracking practice maturity against the FinOps Foundation capability model.",
        deliverables: ["Unit cost metrics and trend reporting", "FinOps cadence and forum terms of reference", "Quarterly FinOps maturity assessment"],
      },
    ],
    inclusions: [
      { title: "Inform", description: "Visibility and allocation.", items: ["Tagging and allocation coverage tracking", "FOCUS cost exports and FinOps hub", "Showback and chargeback reporting", "Role-based cost dashboards"] },
      { title: "Optimise", description: "Turning insight into decisions.", items: ["Prioritised optimisation backlog for engineering teams", "Commitment coverage and utilisation tracking", "Unit cost trend analysis", "Hand-off to cost optimisation delivery"] },
      { title: "Operate", description: "Running the practice.", items: ["Monthly FinOps review with finance and engineering", "Budget and forecast management", "Cost anomaly response", "Quarterly maturity review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "FinOps Maturity Baseline", description: "Assessing allocation coverage, reporting, forecasting and stakeholder engagement against the FinOps Foundation capabilities.", outcome: "FinOps maturity scorecard and practice roadmap." },
      { step: "02", title: "Practice Foundations", description: "Implementing tagging policy, cost allocation rules, FOCUS exports, budgets, dashboards and the showback or chargeback model.", outcome: "Trusted, allocated cost data for every stakeholder." },
      { step: "03", title: "Continuous FinOps Operations", description: "Running the monthly cadence, managing forecasts and anomalies, and tracking unit economics and maturity.", outcome: "Cost accountability embedded in day-to-day decisions." },
    ],
    techGroups: [
      { groupName: "Cost Data & Reporting", technologies: ["Microsoft Cost Management", "FOCUS Cost Exports", "FinOps Hubs (FinOps Toolkit)", "Power BI"] },
      { groupName: "Allocation & Governance", technologies: ["Azure Policy", "Cost Allocation Rules", "Management Groups", "Azure Resource Graph"] },
      { groupName: "Budgets & Alerts", technologies: ["Cost Management Budgets", "Cost Anomaly Alerts", "Azure Advisor", "Azure Monitor Action Groups"] },
    ],
    benefits: [
      { metric: "Monthly", label: "Decision Cadence", description: "A regular forum where finance and engineering review spend, forecasts and actions together.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native Azure tooling and open FOCUS data you can take anywhere.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Your billing accounts, exports and reports remain under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Chargeback models and cost controls that satisfy internal audit and support FCA expectations on third-party cost transparency.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Allocation of shared Azure costs across trusts, programmes and research grants with clear, auditable reporting.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Unit economics that link Azure spend to cost per tenant, customer or transaction and protect gross margin.", complianceTags: ["SOC 2 Type II", "FinOps Foundation"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is FinOps different from your Azure cost optimisation service?", answer: "Cost optimisation focuses on direct savings actions such as rightsizing, waste removal and reservation purchasing. FinOps is the ongoing practice around it: allocation, showback and chargeback, budgets, forecasting, unit economics and the regular cadence that keeps cost decisions with the teams who drive spend." },
      { question: "What is the difference between showback and chargeback?", answer: "Showback reports each team's Azure costs back to them for visibility. Chargeback goes further and bills those costs to the team's budget or cost centre. Many organisations start with showback and move to chargeback once allocation is accurate and trusted." },
      { question: "How do you handle shared costs that cannot be tagged?", answer: "We use Cost Management cost allocation rules to distribute shared costs, such as hub networking, security tooling or support plans, across consuming subscriptions or teams using agreed proportions." },
      { question: "Do we need a third-party FinOps platform?", answer: "Not usually. We build on Microsoft Cost Management, FOCUS exports, FinOps hubs from the Microsoft FinOps toolkit and Power BI. If you already use a third-party platform, we can work with it." },
    ],
    businessChallenges: ["Unallocated cloud spend", "Inaccurate forecasts", "No shared cost accountability"],
    devopstrioSolution: "Managed Azure FinOps practice delivering cost allocation, showback and chargeback, budgets, forecasting and unit economics on a monthly cadence.",
    scopeOfServices: [{ title: "Cost Allocation & Reporting", description: "Tagging, allocation rules, showback and chargeback." }, { title: "FinOps Operations", description: "Budgets, forecasts, anomalies and monthly reviews." }],
    keyCapabilities: ["Showback & Chargeback", "Cost Allocation Rules", "Forecasting & Budgets", "Unit Economics"],
    technologies: ["Microsoft Cost Management", "FinOps Hubs", "FOCUS Exports", "Power BI", "Azure Policy"],
    businessBenefits: [{ metric: "Monthly", label: "FinOps Cadence", description: "Regular, data-led cost decisions shared by finance and engineering." }],
    relatedServices: ["cost-optimization", "governance", "cloud-strategy-advisory", "managed-services"],
  },

  {
    id: "azure-infrastructure-management",
    slug: "infrastructure-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Infrastructure Management",
    category: "infrastructure",
    badge: "Core Infrastructure",
    iconName: "Server",
    shortDescription:
      "Enterprise management of Azure Virtual Networks, ExpressRoute circuits, Load Balancers, NSGs, and multi-region hybrid compute infrastructure.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "Azure Infrastructure Management UK | Devopstrio",
    seoDescription:
      "Comprehensive Microsoft Azure infrastructure and network operations. Virtual network routing, Azure Firewall, ExpressRoute, compute fleets, and 24/7 SLA.",
    heroHeadline: "Azure Infrastructure Management",
    heroSubheadline:
      "Resilient network architecture, high-availability virtual machines, and continuous capacity management engineered for mission-critical enterprise workloads.",
    heroCtas: {
      primary: { label: "Request Infrastructure Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with a Network Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-AZ Azure network and compute architecture.", approved: true },
      { value: "< 15 min", label: "Critical Incident Response", classification: "contractual", disclaimer: "Direct senior SRE network and compute triage.", approved: true },
    ],
    overviewParagraphs: [
      "A scalable Azure cloud environment requires a rock-solid infrastructure foundation. Suboptimal VNet topologies, unmanaged routing tables, and misconfigured load balancers introduce latency, compromise security, and limit operational agility.",
      "Devopstrio manages the complete lifecycle of your Azure infrastructure. We engineer and operate hub-and-spoke virtual networks, manage Azure Application Gateways and Firewalls, oversee ExpressRoute connections, and optimize storage and compute fleets.",
    ],
    challenges: [
      "Complex network topologies causing routing conflicts and unpredictable latency.",
      "Security gaps in Network Security Group (NSG) configurations exposing internal services.",
      "Difficulty sizing and scaling storage accounts and compute instances for bursty workloads.",
    ],
    solutionHeading: "Enterprise Azure Infrastructure Stewardship",
    solutionDescription:
      "We provide 24/7 proactive monitoring, configuration management, and architectural refinement across your entire Azure infrastructure stack.",
    differentiatorBullets: [
      "Hub-and-spoke VNet architectures with automated routing and inspection",
      "Zero-downtime Application Gateway and Load Balancer SSL/TLS certificate rotation",
      "Proactive capacity forecasting preventing disk exhaustion and quota limits",
    ],
    capabilities: [
      { number: "01", title: "Virtual Network Architecture & Peering", description: "Design, implementation, and maintenance of hub-and-spoke VNets, subnets, and peering connections.", deliverables: ["VNet topology documentation", "Peering throughput validation", "Private Link configuration"] },
      { number: "02", title: "Azure Firewall & NSG Administration", description: "Centralized firewall rules, threat intelligence filtering, and NSG microsegmentation.", deliverables: ["Application and network rule maintenance", "Threat intelligence logging", "Perimeter security audits"] },
      { number: "03", title: "Load Balancing & Traffic Distribution", description: "Managing Azure Front Door, Application Gateway, and Standard Load Balancers for global and regional routing.", deliverables: ["Health probe configuration", "WAF policy tuning", "SSL offloading and cert renewal"] },
    ],
    inclusions: [
      { title: "Core Infrastructure Management", description: "Daily operations of foundational components.", items: ["VNet and subnet routing", "ExpressRoute and VPN maintenance", "Disk and Blob storage lifecycle", "Compute capacity planning"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network & Compute Audit", description: "Assessing routing tables, NSG rules, and compute utilization.", outcome: "Infrastructure baseline report." },
      { step: "02", title: "Topology Hardening", description: "Refactoring VNets to hub-and-spoke with private endpoints.", outcome: "Secure, segmented Azure network foundation." },
      { step: "03", title: "Continuous Operations", description: "24/7 monitoring, capacity alerts, and configuration management.", outcome: "99.99% infrastructure availability." },
    ],
    techGroups: [
      { groupName: "Networking", technologies: ["Azure Virtual Network", "Azure Firewall", "ExpressRoute", "Application Gateway", "Private Link"] },
      { groupName: "Compute & Storage", technologies: ["Azure VMs", "Managed Disks", "Azure Files", "Blob Storage"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "High availability across availability zones.", classification: "contractual" },
      { metric: "100%", label: "Private Connectivity", description: "Secure access without public internet exposure.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Secure, isolated network perimeters meeting regulatory compliance.", complianceTags: ["PCI-DSS", "FCA"], iconType: "finance" },
    ],
    faqs: [
      { question: "Do you manage Azure ExpressRoute and hybrid connections?", answer: "Yes. We manage ExpressRoute circuits, partner interconnects, and redundant Site-to-Site VPN failover tunnels." },
    ],
    businessChallenges: ["Network complexity", "Routing failures", "Security misconfigurations"],
    devopstrioSolution: "24/7 Azure Virtual Network, ExpressRoute, and compute operations engineered for 99.99% availability using Azure Monitor and Policy.",
    scopeOfServices: [{ title: "Network Operations", description: "VNet, firewall, and routing management." }],
    keyCapabilities: ["Hub-and-Spoke VNets", "Azure Firewall", "Private Endpoints"],
    technologies: ["Azure Virtual Network", "Azure Firewall", "Application Gateway"],
    businessBenefits: [{ metric: "99.99%", label: "Target Uptime", description: "Ensured via multi-AZ designs." }],
    relatedServices: ["network-operations", "managed-services", "security-management", "backup-disaster-recovery"],
  },

  {
    id: "azure-network-operations",
    slug: "network-operations",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Network Operations",
    category: "infrastructure",
    badge: "24/7 Network Operations Centre",
    iconName: "Network",
    shortDescription:
      "24/7 Azure network operations centre: monitoring, incident response and controlled change for VNets, Azure Firewall, Front Door, Application Gateway, ExpressRoute, VPN and DNS.",
    slaTier: "Enterprise Network - P1 < 15 min",
    seoTitle: "Azure Network Operations UK | 24/7 NOC | Devopstrio",
    seoDescription:
      "24/7 Azure network operations UK. Monitoring and incident response for Azure Firewall, Front Door, Application Gateway WAF, ExpressRoute, VPN and DNS.",
    heroHeadline: "24/7 Azure Network Operations",
    heroSubheadline:
      "A dedicated network operations centre watching every path into and across your Azure estate, with contractual P1 response and controlled change for firewall, routing and WAF rules.",
    heroCtas: {
      primary: { label: "Request an Azure Network Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with a Network Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Network Incident Response", classification: "contractual", disclaimer: "Contractual commitment under signed Enterprise SLA agreement.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Measured across managed zone-redundant Azure network services.", approved: true },
      { value: "24/7/365", label: "Network Operations Coverage", classification: "operational", disclaimer: "Continuous monitoring across London, US and India operations hubs.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains exclusive ownership of all subscriptions, network resources and rule sets.", approved: true },
    ],
    overviewParagraphs: [
      "In Azure, the network is where outages and security incidents usually surface first: an ExpressRoute circuit drops a BGP session, a firewall rule change breaks an application, a WAF policy blocks legitimate traffic, or a private DNS record points to the wrong endpoint. Each needs fast diagnosis by someone who understands the whole path.",
      "Devopstrio's Azure Network Operations service provides a 24/7 NOC for your Azure network. We monitor hub-and-spoke and Virtual WAN topologies, Azure Firewall, Front Door, Application Gateway and WAF, ExpressRoute, VPN Gateway and DNS, respond to incidents against contractual SLAs, and run every network rule change through a controlled change process with peer review and rollback.",
    ],
    challenges: [
      "Network faults across ExpressRoute, VPN, firewalls and DNS that take hours to isolate.",
      "Firewall, NSG and route changes made ad hoc, with no review, record or rollback plan.",
      "WAF policies left in detection mode or tuned so aggressively that they block real users.",
      "Limited visibility of traffic flows, latency and packet loss between regions, spokes and on-premises sites.",
    ],
    solutionHeading: "Network Operations, Around the Clock",
    solutionDescription:
      "We combine Azure Monitor, Network Watcher and Traffic Analytics telemetry with experienced network engineers and a disciplined change process, so faults are detected early, diagnosed end to end and fixed without introducing new risk.",
    differentiatorBullets: [
      "Dedicated network engineers on shift 24/7, not general helpdesk staff",
      "Every firewall, NSG, route and WAF change peer-reviewed, recorded and deployed as code with a rollback plan",
      "End-to-end path diagnostics across Azure, ExpressRoute providers and on-premises edges",
      "Contractual < 15 minute response for P1 network incidents",
    ],
    capabilities: [
      {
        number: "01",
        title: "24/7 Network Monitoring & Incident Response",
        description: "Continuous monitoring of gateways, circuits, firewalls and load balancers using Azure Monitor, Network Insights and Connection Monitor, with immediate engineer triage.",
        deliverables: ["Network alert rules and action groups", "P1/P2 incident response and bridge management", "Post-incident reviews with root cause"],
      },
      {
        number: "02",
        title: "Hybrid Connectivity Operations",
        description: "Operating ExpressRoute circuits and gateways, Site-to-Site and Point-to-Site VPN, and BGP routing, including liaison with connectivity providers during faults.",
        deliverables: ["ExpressRoute and BGP health monitoring", "VPN tunnel failover testing", "Provider fault escalation and tracking"],
      },
      {
        number: "03",
        title: "Edge, Firewall & WAF Operations",
        description: "Day-to-day operation of Azure Firewall, Firewall Manager policies, Front Door, Application Gateway and Web Application Firewall, including rule tuning and certificate management.",
        deliverables: ["Firewall policy and rule collection maintenance", "WAF tuning and false-positive management", "TLS certificate renewal tracking"],
      },
      {
        number: "04",
        title: "DNS, Diagnostics & Network Change Management",
        description: "Managing Azure DNS, Private DNS zones and DNS Private Resolver, analysing VNet flow logs with Traffic Analytics, and running a controlled change process for all network rules.",
        deliverables: ["Private DNS and resolver management", "Traffic Analytics flow reporting", "Network change records with peer review and rollback"],
      },
    ],
    inclusions: [
      { title: "Monitoring & Response", description: "Always-on visibility of the Azure network.", items: ["24/7 NOC monitoring and alerting", "Connection Monitor path tests", "Incident response against SLA", "Post-incident reviews"] },
      { title: "Network Services Operated", description: "Core Azure networking under management.", items: ["Hub-and-spoke VNets and Virtual WAN", "Azure Firewall and Firewall Manager", "Front Door, Application Gateway and WAF", "ExpressRoute, VPN Gateway and Azure DNS"] },
      { title: "Change & Reporting", description: "Controlled change and clear reporting.", items: ["Network change management as code", "Firewall and NSG rule reviews", "Monthly network health report", "Capacity and throughput trending"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network Discovery & Baseline", description: "Mapping topology, routes, rule sets, connectivity and DNS, and baselining latency, throughput and error rates.", outcome: "Network topology map and operational baseline." },
      { step: "02", title: "Observability & Runbooks", description: "Enabling VNet flow logs, Traffic Analytics, Connection Monitor and alerting, and writing runbooks for common network faults.", outcome: "Full network telemetry and NOC-ready runbooks." },
      { step: "03", title: "24/7 Network Operations", description: "Continuous monitoring, incident response and controlled change for all managed network services.", outcome: "Stable, observable network with SLA-backed response." },
    ],
    techGroups: [
      { groupName: "Network Services", technologies: ["Azure Virtual Network", "Azure Virtual WAN", "Azure Virtual Network Manager", "ExpressRoute", "VPN Gateway"] },
      { groupName: "Edge & Security", technologies: ["Azure Firewall", "Azure Firewall Manager", "Azure Front Door", "Application Gateway WAF", "Azure DDoS Protection"] },
      { groupName: "Monitoring & DNS", technologies: ["Azure Network Watcher", "Connection Monitor", "Traffic Analytics", "Azure Monitor Network Insights", "Azure DNS Private Resolver"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Network Response", description: "Senior network engineers engaged on critical incidents within SLA.", classification: "contractual" },
      { metric: "99.99%", label: "Target Availability", description: "Zone-redundant gateways, firewalls and load balancers under active monitoring.", classification: "contractual" },
      { metric: "24/7/365", label: "NOC Coverage", description: "Continuous monitoring and response with no out-of-hours gaps.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Resilient, monitored connectivity and audited firewall change control that support FCA and PRA operational resilience expectations.", complianceTags: ["FCA", "PCI-DSS", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Monitored connectivity between Azure, HSCN and on-premises clinical sites, with controlled access to patient data services.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Global edge operations with Front Door and WAF, keeping customer-facing services fast and protected.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does this differ from your Azure infrastructure management service?", answer: "Infrastructure management covers the wider Azure foundation, including compute, storage and capacity. Network Operations is a dedicated 24/7 NOC service focused on monitoring, incident response and change control for Azure networking: VNets, firewalls, edge services, hybrid connectivity and DNS." },
      { question: "How do you control changes to firewall and NSG rules?", answer: "Every network rule change goes through a change request with peer review, is deployed through Bicep or Terraform from source control, and has a documented rollback. Emergency changes are reviewed retrospectively and recorded in the same way." },
      { question: "Can you work with our ExpressRoute connectivity provider during an outage?", answer: "Yes. With your authorisation we raise and track faults with your ExpressRoute or telecoms provider, share diagnostics such as BGP and circuit metrics, and keep your team updated until service is restored." },
      { question: "Do you still use NSG flow logs?", answer: "Microsoft is retiring NSG flow logs in favour of virtual network flow logs. We enable VNet flow logs with Traffic Analytics for new deployments and plan migration from NSG flow logs ahead of the retirement date." },
    ],
    businessChallenges: ["Slow network fault isolation", "Uncontrolled rule changes", "Limited traffic visibility"],
    devopstrioSolution: "24/7 Azure network operations centre providing monitoring, incident response and controlled change for VNets, firewalls, edge services, ExpressRoute, VPN and DNS.",
    scopeOfServices: [{ title: "Network Monitoring & Response", description: "24/7 NOC monitoring and SLA-backed incident handling." }, { title: "Network Change Management", description: "Peer-reviewed, code-based firewall, route and WAF changes." }],
    keyCapabilities: ["24/7 NOC", "ExpressRoute & VPN Operations", "Firewall & WAF Tuning", "Network Change Control"],
    technologies: ["Azure Firewall", "Azure Front Door", "Application Gateway", "ExpressRoute", "Network Watcher"],
    businessBenefits: [{ metric: "< 15 min", label: "P1 Network Response", description: "Contractual response for critical network incidents." }],
    relatedServices: ["infrastructure-management", "security-management", "hybrid-cloud-management", "managed-services"],
  },

  {
    id: "azure-cloud-migration",
    slug: "cloud-migration",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Cloud Migration",
    category: "cloud",
    badge: "Cloud Migration Practice",
    iconName: "Workflow",
    shortDescription:
      "Structured migration from on-premises data centres, VMware/Hyper-V, and other clouds to Microsoft Azure with zero data loss and minimal business interruption.",
    slaTier: "Enterprise Migration",
    seoTitle: "Azure Cloud Migration Services UK | Data Centre | Devopstrio",
    seoDescription:
      "Enterprise Azure cloud migration services UK. Seamless migration from on-premise VMware, Hyper-V, and AWS to Microsoft Azure with zero data loss.",
    heroHeadline: "Enterprise Microsoft Azure Cloud Migration",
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
      "Migrating enterprise workloads to Microsoft Azure unlocks scalability, modern security, and operational agility. However, without systematic planning, migrations risk unexpected downtime, broken application dependencies, and budget overruns.",
      "Devopstrio executes structured, low-risk Azure migrations following the Microsoft Cloud Adoption Framework. We assess your estate with Azure Migrate, establish enterprise landing zones, replicate data continuously, and execute seamless cutovers with proven rollback plans.",
    ],
    challenges: [
      "Complex inter-application dependencies risking operational failure post-migration.",
      "Fear of protracted downtime during cutover affecting revenue and customer trust.",
      "Lack of internal Azure expertise to architect modern cloud-native landing zones.",
    ],
    solutionHeading: "Methodical Azure Migration Framework",
    solutionDescription:
      "We provide end-to-end migration management across discovery, landing zone preparation, continuous replication, and cutover execution.",
    differentiatorBullets: [
      "Comprehensive dependency mapping using Azure Migrate and network traffic analysis",
      "Continuous background block-level replication minimizing final cutover windows",
      "Automated test failovers validating application integrity before production cutover",
    ],
    capabilities: [
      { number: "01", title: "Discovery & Dependency Mapping", description: "Automated agentless discovery of server inventory, resource utilization, and application dependencies.", deliverables: ["Application dependency map", "Migration readiness assessment", "Wave planning schedule"] },
      { number: "02", title: "Landing Zone Preparation", description: "Building secure, compliant Azure landing zones with networking, RBAC, and policy guardrails prior to migration.", deliverables: ["Bicep/Terraform landing zone", "ExpressRoute/VPN connectivity", "Security baseline setup"] },
      { number: "03", title: "Replication & Cutover Execution", description: "Continuous data replication with Azure Migrate and Database Migration Service, followed by coordinated cutovers.", deliverables: ["Test failover validation", "Zero-data-loss production cutover", "Post-migration hypercare support"] },
    ],
    inclusions: [
      { title: "Migration Phases", description: "Comprehensive transition coverage.", items: ["Inventory discovery & TCO modeling", "Pilot wave execution", "Production wave migrations", "30-day post-migration hypercare"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess & Plan", description: "Discovery, dependency mapping, and business case justification.", outcome: "Detailed Migration Strategy & Waves." },
      { step: "02", title: "Ready & Pilot", description: "Landing zone deployment and pilot workload migration.", outcome: "Validated Azure operational foundation." },
      { step: "03", title: "Migrate & Modernize", description: "Production wave execution and handoff to 24/7 managed operations.", outcome: "Fully migrated, resilient Azure estate." },
    ],
    techGroups: [
      { groupName: "Migration Tools", technologies: ["Azure Migrate", "Azure Database Migration Service (DMS)", "Azure Site Recovery (ASR)"] },
      { groupName: "Automation", technologies: ["Bicep", "Terraform", "PowerShell", "Azure DevOps"] },
    ],
    benefits: [
      { metric: "Zero", label: "Data Loss", description: "Continuous replication safeguards all transaction logs.", classification: "contractual" },
      { metric: "100%", label: "Rollback Ready", description: "Proven rollback procedures for every cutover wave.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Low-risk migration of core financial systems under strict regulatory audit.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How long does a typical migration to Azure take?", answer: "A pilot migration typically executes in 3-4 weeks. Enterprise estates of 50-200 VMs are delivered in structured waves over 2-4 months." },
    ],
    businessChallenges: ["Downtime risks", "Legacy hardware dependency", "Cloud skill gaps"],
    devopstrioSolution: "Structured Azure Migrate framework ensuring zero data loss and minimal cutover windows.",
    scopeOfServices: [{ title: "Discovery & Planning", description: "Estate inventory and wave scheduling." }, { title: "Cutover Execution", description: "Out-of-hours zero-data-loss cutovers." }],
    keyCapabilities: ["Azure Migrate", "Continuous Data Sync", "Rollback Playbooks"],
    technologies: ["Azure Migrate", "Azure DMS", "Bicep", "Terraform"],
    businessBenefits: [{ metric: "Zero", label: "Data Loss", description: "Ensured through rigorous validation." }],
    relatedServices: ["application-modernisation", "managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "azure-application-modernisation",
    slug: "application-modernisation",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Application Modernisation",
    category: "cloud",
    badge: "App Modernisation Practice",
    iconName: "Code2",
    shortDescription:
      "Refactoring and re-platforming applications onto Azure PaaS: containers, App Service, Azure Functions, Container Apps, managed databases and API-first architectures.",
    slaTier: "Enterprise Cloud - P1 < 15 min",
    seoTitle: "Azure Application Modernisation UK | Devopstrio",
    seoDescription:
      "Azure application modernisation UK. Re-platform and refactor apps to App Service, Container Apps, Functions, API Management and managed PaaS databases.",
    heroHeadline: "Azure Application Modernisation",
    heroSubheadline:
      "Move beyond lift-and-shift. We refactor, containerise and re-platform your applications onto managed Azure services so they are cheaper to run, easier to change and simpler to operate.",
    heroCtas: {
      primary: { label: "Request Application Portfolio Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Modernisation Workshop", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Applies to modernised workloads under signed Enterprise SLA agreement.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Target for zone-redundant production architectures under managed operations.", approved: true },
      { value: "24/7/365", label: "Post-Go-Live Operations", classification: "operational", disclaimer: "Continuous monitoring of modernised applications once handed to managed operations.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "All source code, IaC and pipelines remain in client-owned repositories.", approved: true },
    ],
    overviewParagraphs: [
      "Many organisations moved their applications to Azure as virtual machines and found the hard problems came with them: monolithic codebases that take weeks to release, unsupported .NET Framework versions, self-managed SQL Server instances and scaling that depends on adding bigger VMs. Rehosting changes where an application runs, not how it is built or operated.",
      "Devopstrio modernises applications at the code and platform level. We assess each application against the Microsoft Cloud Adoption Framework modernisation strategies, then re-platform onto App Service, Azure Container Apps or Azure Functions, break monoliths into independently deployable services where it pays off, upgrade .NET runtimes, and move data onto managed PaaS databases fronted by Azure API Management.",
    ],
    challenges: [
      "Monolithic applications where a small change requires a full regression cycle and a risky weekend release.",
      "Legacy .NET Framework and Windows Server dependencies that block security patching and cloud-native services.",
      "Rehosted VMs that cost more than expected because they cannot scale to zero or scale out on demand.",
      "Point-to-point integrations and undocumented APIs that make every new feature a cross-team negotiation.",
    ],
    solutionHeading: "Pragmatic, Application-by-Application Modernisation",
    solutionDescription:
      "We choose the lightest change that delivers the outcome for each application, from re-platforming to a managed runtime through to incremental refactoring using the strangler fig pattern, so value is delivered in releases rather than one large rewrite.",
    differentiatorBullets: [
      "Per-application decisions (replatform, refactor, rebuild or retire) backed by a scored portfolio assessment",
      "Incremental strangler fig refactoring that keeps the existing application in service throughout",
      "Containers and serverless chosen on workload fit, not preference: App Service, Container Apps, Functions or AKS",
      "Every modernised service delivered with IaC, CI/CD and observability ready for 24/7 managed operations",
    ],
    capabilities: [
      {
        number: "01",
        title: "Application Portfolio Assessment & Modernisation Roadmap",
        description: "Code, dependency and architecture analysis of each application to decide the right modernisation path and sequence the work by business value and risk.",
        deliverables: ["Scored application portfolio and target platform per app", "Technical debt and runtime compatibility report", "Phased modernisation roadmap with effort estimates"],
      },
      {
        number: "02",
        title: "Containerisation & Re-platforming",
        description: "Packaging applications as containers and moving them onto managed runtimes such as Azure App Service, Azure Container Apps and, where orchestration control is required, AKS.",
        deliverables: ["Hardened container images in Azure Container Registry", "App Service or Container Apps environments defined in Bicep/Terraform", "Autoscaling rules based on HTTP, queue and event triggers"],
      },
      {
        number: "03",
        title: "Monolith Decomposition, Serverless & .NET Upgrades",
        description: "Incrementally extracting bounded contexts into services, introducing event-driven patterns with Service Bus and Event Grid, and upgrading .NET Framework applications to current long-term support .NET releases.",
        deliverables: ["Strangler fig decomposition plan and service boundaries", "Azure Functions and event-driven integration components", ".NET runtime upgrade with automated regression tests"],
      },
      {
        number: "04",
        title: "API Management & Managed PaaS Data",
        description: "Publishing consistent, secured APIs through Azure API Management and moving self-managed databases onto Azure SQL Database, Azure SQL Managed Instance, Azure Database for PostgreSQL or Azure Cosmos DB.",
        deliverables: ["API Management gateway with policies, versioning and developer portal", "Database re-platforming and schema compatibility remediation", "Private endpoint networking and Entra ID authentication for data services"],
      },
    ],
    inclusions: [
      { title: "Assessment & Design", description: "Understanding each application before changing it.", items: ["Source code and dependency analysis", "Target architecture per application", "Total cost of ownership comparison", "Modernisation backlog and roadmap"] },
      { title: "Engineering & Delivery", description: "Hands-on refactoring and re-platforming work.", items: ["Containerisation and runtime migration", "Service extraction and API design", ".NET upgrade and library remediation", "Managed database cutover"] },
      { title: "Operational Readiness", description: "Modernised applications ready to run in production.", items: ["Bicep/Terraform for every environment", "CI/CD pipelines with automated tests", "Application Insights telemetry and dashboards", "Runbooks and handover to managed operations"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess & Prioritise", description: "We analyse code, runtime dependencies, data stores and integrations, then agree the target platform and order of work for each application.", outcome: "Prioritised modernisation roadmap with a clear path per application." },
      { step: "02", title: "Modernise Incrementally", description: "We re-platform or refactor in small releases, routing traffic gradually to new services while the existing application stays live.", outcome: "Modernised components in production without a big-bang rewrite." },
      { step: "03", title: "Operate & Optimise", description: "Modernised applications move into 24/7 managed operations with performance, cost and reliability tuning.", outcome: "Supportable, observable applications on managed Azure services." },
    ],
    techGroups: [
      { groupName: "Application Runtimes", technologies: ["Azure App Service", "Azure Container Apps", "Azure Functions", "Azure Kubernetes Service (AKS)", "Azure Container Registry"] },
      { groupName: "Integration & APIs", technologies: ["Azure API Management", "Azure Service Bus", "Azure Event Grid", "Azure Logic Apps", "Dapr"] },
      { groupName: "Data & Observability", technologies: ["Azure SQL Database", "Azure SQL Managed Instance", "Azure Database for PostgreSQL", "Azure Cosmos DB", "Application Insights"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Zone-redundant managed runtimes and databases replace single-VM deployments.", classification: "contractual" },
      { metric: "24/7/365", label: "Managed Operations", description: "Modernised applications are monitored and supported around the clock after go-live.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open container standards and client-owned code, IaC and pipelines.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Incremental modernisation of customer-facing and back-office applications with change control and audit trails suited to FCA-regulated firms.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Re-platforming clinical and patient-facing applications onto managed services with UK data residency and secure API integration.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Breaking monolithic SaaS products into independently scalable services and moving to multi-tenant PaaS architectures.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is application modernisation different from your Azure cloud migration service?", answer: "Cloud migration moves servers and data into Azure, usually through Azure Migrate waves and rehosting. Application modernisation changes the applications themselves: re-platforming them onto managed runtimes, refactoring code, upgrading frameworks and moving to PaaS databases. Many clients migrate first and modernise afterwards; others modernise instead of rehosting." },
      { question: "Do we have to rewrite our applications as microservices?", answer: "No. Microservices are not always the right answer. Many applications get most of the benefit from re-platforming onto App Service or Container Apps with a managed database. We only recommend decomposition where independent scaling or release cadence justifies the added complexity." },
      { question: "When do you recommend Azure Container Apps rather than AKS?", answer: "Azure Container Apps suits most web APIs, background workers and event-driven services because it removes cluster management and supports scale to zero. We recommend AKS where you need full Kubernetes API control, custom operators or very large, multi-team clusters." },
      { question: "Can you upgrade our .NET Framework applications to modern .NET?", answer: "Yes. We assess compatibility, remediate unsupported libraries and Windows-specific dependencies, and upgrade to a current long-term support .NET release with automated regression testing, so applications can run on Linux containers or App Service." },
    ],
    businessChallenges: ["Slow, risky releases from monolithic code", "Unsupported legacy frameworks", "Rehosted VMs that do not scale efficiently"],
    devopstrioSolution: "Application-by-application modernisation onto Azure App Service, Container Apps, Functions and managed PaaS databases, delivered incrementally with IaC, CI/CD and 24/7 managed operations.",
    scopeOfServices: [
      { title: "Portfolio Assessment", description: "Scored analysis and target platform for each application." },
      { title: "Re-platforming & Refactoring", description: "Containerisation, serverless adoption and incremental service extraction." },
      { title: "API & Data Modernisation", description: "API Management gateways and migration to managed PaaS databases." },
    ],
    keyCapabilities: ["Containerisation", "Azure Container Apps", "Azure Functions", ".NET Modernisation", "Azure API Management"],
    technologies: ["Azure App Service", "Azure Container Apps", "Azure Functions", "Azure API Management", "Azure SQL Database"],
    businessBenefits: [
      { metric: "99.99%", label: "Target Availability", description: "Resilient managed runtimes and PaaS databases." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Client-owned code, containers and IaC." },
    ],
    relatedServices: ["cloud-migration", "kubernetes-management", "platform-engineering", "database-management"],
  },

  {
    id: "azure-security-management",
    slug: "security-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Security Management",
    category: "cybersecurity",
    badge: "Cloud Security Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "Enterprise Microsoft Defender for Cloud management, Microsoft Sentinel SIEM/SOAR integration, Zero-Trust identity enforcement, and continuous regulatory compliance.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Azure Security Management UK | Devopstrio",
    seoDescription:
      "Managed Azure security services UK. 24/7 Microsoft Sentinel SIEM, Defender for Cloud, Zero-Trust identity, and continuous compliance posture management.",
    heroHeadline: "Azure Security Management",
    heroSubheadline:
      "Continuous threat detection, Microsoft Sentinel SIEM surveillance, and Zero-Trust identity enforcement engineered by certified cloud security architects.",
    heroCtas: {
      primary: { label: "Request Azure Security Posture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule SOC Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Critical Threat Triage SLA", classification: "contractual", disclaimer: "24/7 continuous SOC surveillance and automated containment.", approved: true },
      { value: "100%", label: "Zero-Trust Alignment", classification: "operational", disclaimer: "Identity, endpoint, and network access validation.", approved: true },
    ],
    overviewParagraphs: [
      "Securing Microsoft Azure requires moving beyond traditional perimeter firewalls to a comprehensive Zero-Trust architecture. Cloud environments face sophisticated credential theft, API misconfigurations, and advanced persistent threats that exploit unmonitored services.",
      "Devopstrio provides 24/7 managed cloud security. We configure and operate Microsoft Defender for Cloud across all subscriptions, ingest security telemetry into Microsoft Sentinel, automate incident containment with SOAR playbooks, and ensure compliance with ISO 27001, Cyber Essentials, and CIS benchmarks.",
    ],
    challenges: [
      "Alert fatigue from thousands of unprioritized security notifications.",
      "Over-privileged IAM roles and unmanaged service principals creating privilege escalation risks.",
      "Compliance audit failures due to non-standardized configurations and missing security logs.",
    ],
    solutionHeading: "24/7 Managed Azure Threat Defense",
    solutionDescription:
      "We deliver unified Cloud Security Posture Management (CSPM) and Cloud Workload Protection (CWPP) backed by our 24/7 Security Operations Centre.",
    differentiatorBullets: [
      "Turnkey Microsoft Sentinel integration with custom KQL detection analytics",
      "Automated threat containment playbooks isolating compromised VMs and revoking compromised tokens",
      "Continuous compliance mapping against CIS Azure, NIST, and ISO 27001 standards",
    ],
    capabilities: [
      { number: "01", title: "Microsoft Sentinel SIEM / SOAR Operations", description: "24/7 security log collection, correlation analytics, and automated response playbooks.", deliverables: ["Custom KQL analytic rules", "Automated incident triage playbooks", "24/7 SOC incident escalation"] },
      { number: "02", title: "Defender for Cloud & CSPM", description: "Continuous posture assessment, Secure Score optimization, and workload protection across VMs, containers, and databases.", deliverables: ["Secure Score remediation plans", "Vulnerability assessment automation", "Cloud security benchmark enforcement"] },
      { number: "03", title: "Identity Governance & Privileged Access (PIM)", description: "Microsoft Entra ID Privileged Identity Management, Conditional Access, and Just-In-Time access controls.", deliverables: ["PIM role activation workflows", "Conditional Access policy hardening", "Service principal credential audits"] },
    ],
    inclusions: [
      { title: "Managed Security Services", description: "Core security operational deliverables.", items: ["Microsoft Sentinel 24/7 monitoring", "Defender for Cloud administration", "Weekly vulnerability reports", "Monthly executive compliance reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Security Baseline Audit", description: "Assessing current Secure Score, IAM roles, and log coverage.", outcome: "Azure Security Posture & Gap Report." },
      { step: "02", title: "Sentinel & Defender Onboarding", description: "Ingesting logs into Sentinel and tuning detection rules to eliminate noise.", outcome: "Fully operational cloud SIEM/SOAR." },
      { step: "03", title: "24/7 SOC Surveillance", description: "Continuous monitoring, threat hunting, and automated containment.", outcome: "Rapid threat mitigation and audit readiness." },
    ],
    techGroups: [
      { groupName: "SIEM & Posture", technologies: ["Microsoft Sentinel", "Microsoft Defender for Cloud", "Azure Network Watcher", "Log Analytics"] },
      { groupName: "Identity & Access", technologies: ["Microsoft Entra ID", "Entra PIM", "Conditional Access", "Azure Key Vault"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Threat Triage SLA", description: "Rapid response to critical cloud alerts.", classification: "contractual" },
      { metric: "85%+", label: "Secure Score Target", description: "Substantial increase in Azure defensive posture.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA and PCI-DSS compliant cloud security monitoring.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does Devopstrio manage Microsoft Sentinel data ingestion costs?", answer: "We optimize Sentinel costs by configuring data collection rules (DCRs) to filter redundant event logs and utilize Azure Monitor Basic/Archive logs for long-term compliance retention." },
    ],
    businessChallenges: ["Cloud breaches", "Compliance audit failures", "Alert fatigue"],
    devopstrioSolution: "24/7 Sentinel SIEM/SOAR and Defender for Cloud management providing continuous threat containment.",
    scopeOfServices: [{ title: "SIEM Operations", description: "24/7 Sentinel alert monitoring." }, { title: "Posture Management", description: "Defender for Cloud remediation." }],
    keyCapabilities: ["Microsoft Sentinel", "Defender for Cloud", "Entra PIM", "Zero-Trust"],
    technologies: ["Microsoft Sentinel", "Defender for Cloud", "Entra ID", "Key Vault"],
    businessBenefits: [{ metric: "< 15m", label: "Triage SLA", description: "Ensuring immediate threat containment." }],
    relatedServices: ["sentinel-managed-siem", "governance", "managed-services", "consulting-services", "devops-management"],
  },

  {
    id: "azure-sentinel-managed-siem",
    slug: "sentinel-managed-siem",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Microsoft Sentinel Managed SIEM",
    category: "cybersecurity",
    badge: "Managed SOC Practice",
    iconName: "Radar",
    shortDescription:
      "Fully managed Microsoft Sentinel SIEM and SOAR: workspace design, data connectors, KQL detections, threat hunting, automated playbooks and 24/7 SOC incident response.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Microsoft Sentinel Managed SIEM UK | Devopstrio",
    seoDescription:
      "Managed Microsoft Sentinel SIEM and SOAR UK. KQL detections, threat hunting, Logic Apps playbooks, ingestion cost control and 24/7 SOC monitoring.",
    heroHeadline: "Microsoft Sentinel Managed SIEM",
    heroSubheadline:
      "A Sentinel deployment is only as good as the data it ingests, the detections it runs and the analysts who respond. We design, tune and operate Microsoft Sentinel with a 24/7 SOC behind it.",
    heroCtas: {
      primary: { label: "Request Sentinel Health Check", href: "/request-it-assessment" },
      secondary: { label: "Schedule SOC Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for high-severity Sentinel incidents under signed Enterprise SLA agreement.", approved: true },
      { value: "24/7/365", label: "SOC Monitoring", classification: "operational", disclaimer: "Continuous analyst coverage of the Sentinel incident queue across London, US, and India SOC hubs.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Sentinel workspaces, logs and playbooks remain in the client's own Azure tenant.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Analytics rules, workbooks and playbooks are delivered as code in client-owned repositories.", approved: true },
    ],
    overviewParagraphs: [
      "Microsoft Sentinel gives organisations a cloud-native SIEM and SOAR platform, but many deployments stall after the initial setup. Connectors are enabled without a plan, ingestion costs climb, out-of-the-box rules generate noise, and nobody is watching the incident queue at 3am.",
      "Devopstrio runs Sentinel as a managed service. We design the workspace and data strategy, onboard the right connectors, build and tune KQL analytics rules mapped to MITRE ATT&CK, automate response with Logic Apps playbooks, and operate the unified Microsoft Defender portal experience so Sentinel and Defender XDR incidents are triaged by our 24/7 SOC in one queue.",
    ],
    challenges: [
      "High volumes of low-fidelity alerts that bury genuine threats and exhaust in-house analysts.",
      "Sentinel ingestion bills rising faster than expected because every log source lands in the analytics tier.",
      "Gaps in coverage where key sources such as firewalls, SaaS applications or on-premises servers are not connected.",
      "No out-of-hours coverage, so incidents raised overnight wait until the next working day.",
    ],
    solutionHeading: "Sentinel Engineered, Tuned and Watched Around the Clock",
    solutionDescription:
      "We combine Sentinel engineering (data, detections and automation) with a 24/7 SOC that triages, investigates and contains incidents, so the platform delivers outcomes rather than dashboards.",
    differentiatorBullets: [
      "Detection-as-code: analytics rules, hunting queries and workbooks version-controlled and deployed through CI/CD",
      "Ingestion designed by value, routing high-volume, low-value logs to lower-cost tiers instead of the analytics tier",
      "Unified incident handling across Microsoft Sentinel and Defender XDR in the Microsoft Defender portal",
      "Documented escalation paths and automated containment agreed with you before go-live",
    ],
    capabilities: [
      {
        number: "01",
        title: "Workspace Architecture & Data Onboarding",
        description: "Designing Log Analytics workspace topology, retention and access, then onboarding Microsoft, Azure, third-party and on-premises sources through data connectors and Azure Monitor Agent data collection rules.",
        deliverables: ["Workspace design with RBAC and retention policy", "Prioritised data connector onboarding plan", "Syslog/CEF and Azure Monitor Agent collection configuration"],
      },
      {
        number: "02",
        title: "KQL Detection Engineering & Threat Hunting",
        description: "Building, tuning and maintaining scheduled and near-real-time analytics rules, with proactive hunting campaigns driven by threat intelligence and MITRE ATT&CK coverage gaps.",
        deliverables: ["Custom KQL analytics rules with tuning records", "MITRE ATT&CK coverage map", "Scheduled threat hunting reports"],
      },
      {
        number: "03",
        title: "SOAR Playbooks & Incident Automation",
        description: "Automating enrichment, notification and containment with automation rules and Logic Apps playbooks, such as disabling compromised accounts or isolating devices through Defender for Endpoint.",
        deliverables: ["Enrichment and triage playbooks", "Approved containment playbooks", "Automation rule library for incident routing"],
      },
      {
        number: "04",
        title: "24/7 SOC Triage & Ingestion Cost Control",
        description: "Round-the-clock incident triage and investigation, alongside ongoing management of ingestion volumes, commitment tiers and log tiering to keep Sentinel spend predictable.",
        deliverables: ["24/7 incident triage and escalation", "Monthly ingestion and cost optimisation review", "Incident and detection performance reporting"],
      },
    ],
    inclusions: [
      { title: "Platform Engineering", description: "Building and maintaining the Sentinel platform.", items: ["Workspace and retention design", "Data connector onboarding", "Data collection rule filtering", "Workbook and dashboard maintenance"] },
      { title: "Detection & Response", description: "Turning telemetry into action.", items: ["KQL analytics rule development", "Threat intelligence integration", "Logic Apps playbook automation", "Proactive threat hunting"] },
      { title: "SOC Operations", description: "People and process behind the platform.", items: ["24/7 incident triage", "Investigation and containment", "Monthly SOC service reviews", "Post-incident reports"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess & Design", description: "We review existing log sources, detections, ingestion costs and response processes, and agree the target data and detection strategy.", outcome: "Sentinel design, connector plan and runbook agreement." },
      { step: "02", title: "Onboard & Tune", description: "We connect priority data sources, deploy analytics rules and playbooks as code, and tune detections against your environment to reduce noise.", outcome: "Tuned Sentinel deployment ready for live monitoring." },
      { step: "03", title: "Monitor & Improve", description: "Our SOC monitors the incident queue 24/7, runs hunting campaigns and reviews detection performance and ingestion costs each month.", outcome: "Continuous detection, response and cost control." },
    ],
    techGroups: [
      { groupName: "SIEM & Data", technologies: ["Microsoft Sentinel", "Log Analytics", "Sentinel data lake", "Azure Monitor Agent", "Data Collection Rules"] },
      { groupName: "Detection & XDR", technologies: ["Microsoft Defender XDR", "Microsoft Defender for Endpoint", "Microsoft Defender for Cloud", "Microsoft Defender Threat Intelligence", "KQL"] },
      { groupName: "Automation & Delivery", technologies: ["Azure Logic Apps", "Sentinel automation rules", "Sentinel Content Hub", "GitHub / Azure DevOps", "Bicep / ARM templates"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Triage SLA", description: "High-severity incidents picked up by SOC analysts within contract.", classification: "contractual" },
      { metric: "24/7/365", label: "SOC Coverage", description: "No unmonitored nights, weekends or holidays.", classification: "operational" },
      { metric: "100%", label: "Tenant Sovereignty", description: "Your logs and workspaces stay in your own Azure tenant.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Sentinel detections and log retention aligned to FCA operational resilience and PCI-DSS logging requirements.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "24/7 monitoring of clinical systems and Microsoft 365 for NHS organisations and suppliers working to the DSPT.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Security monitoring across cloud platforms and SaaS estates to support SOC 2 and customer security assurance.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your Azure Security Management service?", answer: "Azure Security Management focuses on protecting the Azure estate itself: Defender for Cloud posture, workload protection and identity hardening. Sentinel Managed SIEM is a dedicated detection and response service that collects logs from Azure, Microsoft 365, on-premises and third-party sources and has our SOC investigate and respond to incidents 24/7." },
      { question: "How do you keep Sentinel ingestion costs under control?", answer: "We filter and transform data at collection with data collection rules, route high-volume, low-value logs to lower-cost tiers such as the Sentinel data lake or Auxiliary/Basic logs, size commitment tiers to actual usage, and review ingestion by source every month." },
      { question: "Do you work in the Microsoft Defender portal or the Azure portal?", answer: "We operate Sentinel through the unified security operations experience in the Microsoft Defender portal, which Microsoft is making the primary home for Sentinel. This lets our analysts handle Sentinel and Defender XDR incidents in a single queue." },
      { question: "Can we keep our own analysts involved?", answer: "Yes. Many clients run a co-managed model where their team handles business-hours triage and we cover out-of-hours, escalations and detection engineering. Responsibilities and escalation paths are agreed in a runbook before go-live." },
    ],
    businessChallenges: ["Alert fatigue and noisy detections", "Rising SIEM ingestion costs", "No 24/7 security monitoring"],
    devopstrioSolution: "Managed Microsoft Sentinel SIEM and SOAR with detection-as-code, ingestion cost control, Logic Apps automation and 24/7 SOC triage across Sentinel and Defender XDR.",
    scopeOfServices: [
      { title: "Sentinel Engineering", description: "Workspace design, data connectors and collection rules." },
      { title: "Detection & Automation", description: "KQL analytics rules, threat hunting and Logic Apps playbooks." },
      { title: "24/7 SOC Operations", description: "Incident triage, investigation, containment and reporting." },
    ],
    keyCapabilities: ["Microsoft Sentinel", "KQL Detection Engineering", "Threat Hunting", "Logic Apps Playbooks", "Defender XDR Integration"],
    technologies: ["Microsoft Sentinel", "Log Analytics", "Microsoft Defender XDR", "Azure Logic Apps", "KQL"],
    businessBenefits: [
      { metric: "< 15 min", label: "P1 Triage SLA", description: "Contractual response to critical incidents." },
      { metric: "24/7/365", label: "SOC Coverage", description: "Continuous monitoring of the incident queue." },
    ],
    relatedServices: ["security-management", "governance", "managed-services", "hybrid-cloud-management"],
  },

  {
    id: "azure-governance",
    slug: "governance",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Governance",
    category: "cybersecurity",
    badge: "Cloud Governance Practice",
    iconName: "Scale",
    shortDescription:
      "Azure governance and compliance management: management groups, Azure Policy, RBAC and PIM, tagging standards, landing-zone guardrails and audit-ready compliance reporting.",
    slaTier: "Enterprise Governance",
    seoTitle: "Azure Governance Services UK | Devopstrio",
    seoDescription:
      "Azure governance services UK. Management groups, Azure Policy, RBAC and PIM, tagging, landing-zone guardrails and ISO 27001, CIS and NCSC compliance.",
    heroHeadline: "Azure Governance Management",
    heroSubheadline:
      "Clear guardrails, consistent access control and audit-ready evidence across every Azure subscription, so teams can move quickly without creating compliance debt.",
    heroCtas: {
      primary: { label: "Request Azure Governance Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Governance Workshop", href: "/request-consultation" },
    },
    claims: [
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains exclusive root ownership of the tenant, management groups and all subscriptions.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Policies, initiatives and role definitions are delivered as code in client-owned repositories.", approved: true },
      { value: "24/7/365", label: "Policy Compliance Monitoring", classification: "operational", disclaimer: "Continuous Azure Policy compliance evaluation with alerting on non-compliant changes.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Applies to critical governance incidents, such as guardrail removal, under signed Enterprise SLA agreement.", approved: true },
    ],
    overviewParagraphs: [
      "As Azure estates grow, subscriptions multiply, owners change and exceptions accumulate. Without a deliberate governance model, organisations end up with standing Owner permissions, untagged resources nobody can account for, workloads deployed to unapproved regions and a scramble for evidence every time an auditor asks.",
      "Devopstrio designs and operates Azure governance as a continuous service. We structure management groups and subscriptions in line with Azure landing zone guidance, enforce standards with Azure Policy initiatives, implement least-privilege RBAC with Entra Privileged Identity Management, and map controls to frameworks such as ISO 27001, CIS Microsoft Azure Foundations and the NCSC Cloud Security Principles so compliance evidence is always current.",
    ],
    challenges: [
      "Subscription sprawl with no consistent hierarchy, ownership or policy inheritance.",
      "Permanent privileged role assignments and inconsistent RBAC across teams and suppliers.",
      "Missing or inconsistent tags that make cost allocation, ownership and data classification unreliable.",
      "Audit preparation that relies on screenshots and spreadsheets rather than continuous evidence.",
    ],
    solutionHeading: "Governance as Code, Operated Continuously",
    solutionDescription:
      "We codify your governance standards as Azure Policy, role definitions and management group structure, deploy them through pipelines, and monitor compliance continuously so drift is caught and corrected rather than discovered at audit time.",
    differentiatorBullets: [
      "Management group hierarchy and policy assignments aligned to Azure landing zone reference architecture",
      "Policy-as-code with staged rollout: audit first, then deny or remediate once impact is understood",
      "Just-in-time privileged access with PIM, access reviews and break-glass account controls",
      "Compliance dashboards mapped to ISO 27001, CIS and NCSC Cloud Security Principles for audit evidence",
    ],
    capabilities: [
      {
        number: "01",
        title: "Management Group & Subscription Architecture",
        description: "Designing the management group hierarchy, subscription model and subscription vending process so policy and access are inherited consistently across platform, workload and sandbox environments.",
        deliverables: ["Management group and subscription design", "Subscription vending process with baseline controls", "Resource naming and organisation standards"],
      },
      {
        number: "02",
        title: "Azure Policy & Landing-Zone Guardrails",
        description: "Authoring and assigning Azure Policy definitions and initiatives for allowed regions, SKUs, encryption, diagnostic settings, network controls and tagging, with automated remediation tasks where appropriate.",
        deliverables: ["Policy and initiative library as code", "Exemption register with expiry dates", "Automated remediation for non-compliant resources"],
      },
      {
        number: "03",
        title: "RBAC, PIM & Access Governance",
        description: "Implementing least-privilege role assignments, custom roles where built-in roles are too broad, and Entra Privileged Identity Management for eligible, time-bound elevation with approval and access reviews.",
        deliverables: ["RBAC model and custom role definitions", "PIM eligible assignments and approval workflows", "Quarterly access review reports"],
      },
      {
        number: "04",
        title: "Regulatory Compliance & Cost Governance",
        description: "Configuring regulatory compliance dashboards in Microsoft Defender for Cloud, tagging standards for cost allocation, budgets and resource locks, and producing audit evidence packs on demand.",
        deliverables: ["Regulatory compliance dashboards (ISO 27001, CIS, NCSC)", "Tagging standard with enforcement and cost allocation", "Audit evidence packs and governance reports"],
      },
    ],
    inclusions: [
      { title: "Governance Foundations", description: "The structure every subscription inherits.", items: ["Management group hierarchy", "Subscription vending", "Naming and tagging standards", "Resource locks for critical resources"] },
      { title: "Policy & Access", description: "Guardrails and least-privilege access.", items: ["Azure Policy initiatives as code", "Policy exemption management", "RBAC and custom roles", "Entra PIM and access reviews"] },
      { title: "Compliance & Reporting", description: "Evidence that controls are working.", items: ["Regulatory compliance dashboards", "Monthly governance compliance reports", "Budget and cost allocation governance", "Audit evidence packs"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Governance Assessment", description: "We review the management group structure, policy assignments, role assignments, tagging and compliance posture against your regulatory obligations.", outcome: "Governance gap analysis and prioritised remediation plan." },
      { step: "02", title: "Guardrail Implementation", description: "We deploy the target hierarchy, policy initiatives, RBAC model and PIM as code, starting in audit mode and moving to enforcement in agreed stages.", outcome: "Enforced, codified governance baseline across all subscriptions." },
      { step: "03", title: "Continuous Compliance", description: "We monitor policy compliance, manage exemptions, run access reviews and maintain audit evidence as the estate changes.", outcome: "Audit-ready Azure estate with controlled drift." },
    ],
    techGroups: [
      { groupName: "Governance & Policy", technologies: ["Azure Management Groups", "Azure Policy", "Azure Resource Graph", "Resource Locks", "Azure Landing Zones"] },
      { groupName: "Identity & Access", technologies: ["Microsoft Entra ID", "Entra Privileged Identity Management", "Entra Access Reviews", "Azure RBAC", "Azure Lighthouse"] },
      { groupName: "Compliance & Cost", technologies: ["Microsoft Defender for Cloud Regulatory Compliance", "Microsoft Purview Compliance Manager", "Microsoft Cost Management", "Azure Monitor", "Bicep / Terraform"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Compliance Evidence", description: "Continuous compliance data replaces last-minute evidence gathering.", classification: "operational" },
      { metric: "100%", label: "Tenant Sovereignty", description: "You retain root ownership of the tenant and every subscription.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Governance delivered as code you own and can run without us.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Policy guardrails, privileged access controls and evidence trails that support FCA and PRA operational resilience and outsourcing expectations.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "UK region restrictions, encryption policies and access reviews supporting NHS DSPT submissions and UK GDPR accountability.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Scalable subscription vending and policy baselines that keep fast-growing engineering teams within SOC 2 and ISO 27001 controls.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is Azure Governance different from your security management and Sentinel services?", answer: "Governance sets and enforces the rules for how Azure is used: structure, policy, access, tagging and compliance evidence. Security management protects workloads with Defender for Cloud, and Sentinel Managed SIEM detects and responds to active threats. The three work together, but governance is preventive and compliance-focused rather than threat detection." },
      { question: "Will enforcing Azure Policy break our existing workloads?", answer: "We roll out new policies in audit mode first, review the compliance results with your teams and agree exemptions or remediation before switching to deny or automated remediation. Exemptions are recorded with an owner and an expiry date." },
      { question: "Which compliance frameworks can you report against?", answer: "We commonly configure Defender for Cloud regulatory compliance for the Microsoft cloud security benchmark, ISO 27001, CIS Microsoft Azure Foundations and NIST SP 800-53, and map controls to the NCSC Cloud Security Principles and Cyber Essentials for UK organisations." },
      { question: "Can you govern subscriptions owned by different business units or suppliers?", answer: "Yes. Management groups and policy inheritance let us apply a common baseline across all subscriptions while allowing scoped differences, and Azure Lighthouse provides delegated, auditable access for suppliers without sharing credentials." },
    ],
    businessChallenges: ["Subscription sprawl", "Excessive standing privileges", "Manual audit evidence gathering"],
    devopstrioSolution: "Governance-as-code across management groups, Azure Policy, RBAC and PIM, with continuous compliance monitoring and audit-ready reporting against ISO 27001, CIS and NCSC.",
    scopeOfServices: [
      { title: "Governance Architecture", description: "Management groups, subscription vending and standards." },
      { title: "Policy & Access Control", description: "Azure Policy guardrails, RBAC and PIM." },
      { title: "Compliance Reporting", description: "Regulatory dashboards, access reviews and audit evidence." },
    ],
    keyCapabilities: ["Azure Policy", "Management Groups", "Entra PIM", "Tagging Standards", "Regulatory Compliance Reporting"],
    technologies: ["Azure Policy", "Azure Management Groups", "Microsoft Entra ID", "Microsoft Defender for Cloud", "Bicep / Terraform"],
    businessBenefits: [
      { metric: "Audit-ready", label: "Compliance Evidence", description: "Continuous evidence across every subscription." },
      { metric: "100%", label: "Tenant Sovereignty", description: "Client retains root ownership of the estate." },
    ],
    relatedServices: ["security-management", "sentinel-managed-siem", "finops-services", "cloud-strategy-advisory"],
  },

  {
    id: "azure-devops-management",
    slug: "devops-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure DevOps Services",
    category: "devops",
    badge: "Platform Engineering",
    iconName: "Terminal",
    shortDescription:
      "Enterprise Azure DevOps, GitHub Enterprise administration, CI/CD pipeline automation, Infrastructure as Code with Bicep/Terraform, and developer platform management.",
    slaTier: "Platform Engineering",
    seoTitle: "Azure DevOps Services UK | Devopstrio",
    seoDescription:
      "Enterprise Azure DevOps management services UK. Automated CI/CD pipelines, GitHub Actions, Terraform and Bicep automation, and internal platform tooling.",
    heroHeadline: "Azure DevOps Services",
    heroSubheadline:
      "Accelerate release velocity, automate deployment governance, and standardize cloud infrastructure with modern GitOps and Azure Pipelines.",
    heroCtas: {
      primary: { label: "Request DevOps Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Platform Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "10x", label: "Deployment Frequency", classification: "representative", disclaimer: "Enabled via standardized automated CI/CD release pipelines.", approved: true },
      { value: "100%", label: "Infrastructure as Code", classification: "operational", disclaimer: "Zero manual portal changes; all resources declared in code.", approved: true },
    ],
    overviewParagraphs: [
      "Modern engineering organizations require automated, reliable deployment pipelines to deliver software at speed. Manual deployments, fragile build agents, and unversioned infrastructure configs create bottlenecks and introduce production outages.",
      "Devopstrio manages and modernizes your Azure DevOps and GitHub environments. We build self-healing CI/CD pipelines, implement secure artifact management, automate Infrastructure as Code (IaC) with Bicep and Terraform, and manage scalable self-hosted build runners.",
    ],
    challenges: [
      "Slow, manual deployment processes delaying feature delivery to customers.",
      "Configuration drift caused by developers making direct portal edits without code reviews.",
      "Lack of automated security scanning (SAST/DAST) in deployment pipelines.",
    ],
    solutionHeading: "Turnkey Platform Engineering",
    solutionDescription:
      "We establish secure, scalable developer platforms that empower your engineers to deploy safely with automated governance.",
    differentiatorBullets: [
      "Standardized multi-stage pipelines with automated approval gates and canary rollouts",
      "GitOps-driven infrastructure management using Terraform and Azure Bicep",
      "Integrated pipeline security scanning using GitHub Advanced Security and Defender for DevOps",
    ],
    capabilities: [
      { number: "01", title: "CI/CD Pipeline Engineering", description: "Designing and maintaining production pipelines in Azure DevOps and GitHub Actions with automated testing.", deliverables: ["Multi-stage pipeline templates", "Automated artifact publishing", "Zero-downtime release strategies"] },
      { number: "02", title: "Infrastructure as Code (IaC) Automation", description: "Modular Bicep and Terraform architectures with automated state management and drift detection.", deliverables: ["Modular IaC component libraries", "Automated plan/apply pipelines", "Drift detection reporting"] },
      { number: "03", title: "DevSecOps & Supply Chain Security", description: "Embedding secret scanning, dependency analysis, and container vulnerability scanning into the build lifecycle.", deliverables: ["Automated SAST/SCA gate enforcement", "Container image signing (Notary/Cosign)", "Secret rotation pipelines"] },
    ],
    inclusions: [
      { title: "Platform Management", description: "Comprehensive DevOps operations.", items: ["Azure DevOps/GitHub administration", "Self-hosted runner pool management", "Pipeline troubleshooting support", "IaC repository maintenance"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "DevOps Maturity Assessment", description: "Auditing release frequency, pipeline reliability, and security gates.", outcome: "DevOps Modernization Roadmap." },
      { step: "02", title: "Pipeline Standardization", description: "Implementing modular IaC and reusable CI/CD pipeline templates.", outcome: "Automated, secure build and deployment workflows." },
      { step: "03", title: "Ongoing Platform SRE", description: "Managing runner infrastructure, pipeline monitoring, and continuous optimization.", outcome: "Rapid, zero-friction software delivery." },
    ],
    techGroups: [
      { groupName: "DevOps & SCM", technologies: ["Azure DevOps", "Azure Pipelines", "GitHub Enterprise", "GitHub Actions"] },
      { groupName: "IaC & Automation", technologies: ["Bicep", "Terraform", "Terragrunt", "Ansible"] },
      { groupName: "Containers & Registries", technologies: ["Azure Container Registry (ACR)", "Docker", "Helm"] },
    ],
    benefits: [
      { metric: "10x", label: "Release Velocity", description: "Accelerate software delivery to production.", classification: "representative" },
      { metric: "Zero", label: "Configuration Drift", description: "100% Infrastructure as Code enforcement.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Continuous delivery architectures for high-velocity software engineering.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Do you support GitHub Actions as well as Azure DevOps?", answer: "Yes. We support both Azure DevOps Pipelines and GitHub Actions, including enterprise runner scaling and hybrid workflows." },
    ],
    businessChallenges: ["Manual releases", "Deployment failures", "Inconsistent infrastructure"],
    devopstrioSolution: "Managed platform engineering delivering automated Azure DevOps Pipelines, GitHub Actions, and production-ready Bicep and Terraform IaC.",
    scopeOfServices: [{ title: "Pipeline Management", description: "CI/CD build and release automation." }],
    keyCapabilities: ["Azure Pipelines", "GitHub Actions", "Bicep / Terraform", "DevSecOps"],
    technologies: ["Azure DevOps", "GitHub", "Bicep", "Terraform"],
    businessBenefits: [{ metric: "10x", label: "Release Speed", description: "Automated delivery pipelines." }],
    relatedServices: ["platform-engineering", "kubernetes-management", "managed-services", "security-management"],
  },

  {
    id: "azure-platform-engineering",
    slug: "platform-engineering",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Platform Engineering",
    category: "devops",
    badge: "Internal Developer Platforms",
    iconName: "Layers",
    shortDescription:
      "Internal developer platforms on Azure: golden paths, self-service environments, developer portals and reusable Bicep/Terraform modules, run as a product for your engineers.",
    slaTier: "Platform Engineering",
    seoTitle: "Azure Platform Engineering UK | Devopstrio",
    seoDescription:
      "Azure platform engineering UK. Internal developer platforms, golden paths, Backstage portals, self-service environments and reusable IaC modules.",
    heroHeadline: "Azure Platform Engineering",
    heroSubheadline:
      "Give developers self-service access to secure, compliant Azure environments through golden paths and a developer portal, without every team reinventing infrastructure.",
    heroCtas: {
      primary: { label: "Request Platform Maturity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Platform Engineering Workshop", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Platform components, templates and modules are built on open tooling and stored in client-owned repositories.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "The platform runs in the client's own Azure tenant and subscriptions.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Target for production platform services under signed Enterprise SLA agreement.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Applies to platform outages affecting production workloads under signed Enterprise SLA agreement.", approved: true },
    ],
    overviewParagraphs: [
      "As engineering organisations scale on Azure, each product team often builds its own way of provisioning infrastructure, wiring up networking, handling secrets and meeting security requirements. The result is duplicated effort, inconsistent environments, long waits for tickets to be actioned and a high cognitive load on developers who would rather ship features.",
      "Devopstrio builds and runs internal developer platforms on Azure. We work with your teams to define golden paths for the most common workload types, package them as reusable Bicep and Terraform modules and software templates, expose them through a developer portal such as Backstage, and provide self-service environments through Azure Deployment Environments and cloud developer workstations. We run the platform as a product, with a roadmap, user feedback and measured developer experience.",
    ],
    challenges: [
      "Developers waiting days for infrastructure tickets to be fulfilled by a central operations team.",
      "Every team building its own infrastructure patterns, producing inconsistent security and cost outcomes.",
      "Onboarding new engineers takes weeks because environments and tooling are undocumented and hand-built.",
      "No clear view of which services exist, who owns them or whether they meet platform standards.",
    ],
    solutionHeading: "The Platform as a Product",
    solutionDescription:
      "We treat your internal platform as a product with developers as its customers: discovering their needs, building paved roads that make the secure, compliant option the easiest one, and measuring adoption and developer experience to guide the roadmap.",
    differentiatorBullets: [
      "Golden paths built with your developers, based on the workloads they actually ship",
      "Self-service with guardrails: environments are provisioned from approved, policy-compliant templates",
      "Open, portable tooling such as Backstage, Bicep and Terraform, with no proprietary platform layer",
      "Platform success measured with developer experience and DORA-style delivery metrics, not ticket counts",
    ],
    capabilities: [
      {
        number: "01",
        title: "Platform Strategy & Operating Model",
        description: "Defining the platform's purpose, target users, team topology and product roadmap, including the boundary between platform, product and security teams.",
        deliverables: ["Platform vision and capability map", "Platform team operating model and responsibilities", "Prioritised platform product roadmap"],
      },
      {
        number: "02",
        title: "Golden Paths & Reusable IaC Modules",
        description: "Designing opinionated, end-to-end templates for common workloads such as web APIs, event-driven services and data pipelines, backed by versioned Bicep and Terraform modules with security and tagging built in.",
        deliverables: ["Golden path templates for priority workload types", "Versioned Bicep/Terraform module registry", "Module testing and release process"],
      },
      {
        number: "03",
        title: "Developer Portal & Service Catalogue",
        description: "Implementing a Backstage-based developer portal with a software catalogue, scaffolder templates, TechDocs and ownership metadata, integrated with Entra ID and your source control.",
        deliverables: ["Developer portal with Entra ID sign-in", "Software catalogue with ownership and scorecards", "Self-service scaffolder templates"],
      },
      {
        number: "04",
        title: "Self-Service Environments & Developer Experience",
        description: "Providing on-demand, policy-compliant environments with Azure Deployment Environments, cloud developer workstations such as Microsoft Dev Box, and measuring developer experience to drive continuous improvement.",
        deliverables: ["Azure Deployment Environments catalogues and environment types", "Pre-configured cloud developer workstation images", "Developer experience survey and metrics dashboard"],
      },
    ],
    inclusions: [
      { title: "Platform Design", description: "Shaping the platform around your developers.", items: ["Developer journey mapping", "Platform capability map", "Team topology and ownership model", "Platform product roadmap"] },
      { title: "Platform Build", description: "Engineering the paved roads.", items: ["Golden path templates", "Reusable Bicep/Terraform modules", "Backstage developer portal", "Self-service environment catalogues"] },
      { title: "Platform Operations", description: "Running the platform as a product.", items: ["Platform availability monitoring", "Template and module lifecycle management", "Developer support and enablement", "Quarterly adoption and experience reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discover & Define", description: "We interview developers, map their journeys from idea to production, and identify the highest-friction steps and most common workload types.", outcome: "Platform vision, capability map and first golden paths agreed." },
      { step: "02", title: "Build the Thinnest Viable Platform", description: "We deliver the first golden paths, module registry, portal and self-service environments, and onboard pilot teams to validate them.", outcome: "Working platform in use by pilot teams." },
      { step: "03", title: "Scale & Operate as a Product", description: "We onboard further teams, extend the catalogue based on feedback and run the platform with defined service levels and experience metrics.", outcome: "Widely adopted platform with a measured, evolving roadmap." },
    ],
    techGroups: [
      { groupName: "Developer Portal & Templates", technologies: ["Backstage", "Backstage Software Templates", "TechDocs", "GitHub / Azure Repos", "GitHub Copilot"] },
      { groupName: "Self-Service Environments", technologies: ["Azure Deployment Environments", "Microsoft Dev Box", "Azure Container Apps", "Azure Kubernetes Service (AKS)", "Azure Developer CLI (azd)"] },
      { groupName: "Infrastructure Modules & Guardrails", technologies: ["Bicep", "Terraform", "Azure Verified Modules", "Azure Policy", "Azure Container Registry"] },
    ],
    benefits: [
      { metric: "Self-service", label: "Environment Provisioning", description: "Developers provision approved environments on demand instead of raising tickets.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open-source portal tooling and client-owned modules and templates.", classification: "operational" },
      { metric: "100%", label: "Tenant Sovereignty", description: "The platform runs entirely within your own Azure tenant.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Golden paths that embed FCA-relevant controls, segregation of duties and audit trails into every new service by default.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Self-service environments restricted to UK regions with encryption and access controls pre-configured for patient data workloads.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Developer portals and paved roads that let growing engineering teams ship new services quickly while staying within SOC 2 controls.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is platform engineering different from your Azure DevOps management service?", answer: "Azure DevOps management administers your CI/CD tooling: pipelines, runners, Azure DevOps and GitHub organisations. Platform engineering builds an internal developer platform on top: golden paths, a developer portal, self-service environments and reusable infrastructure modules, run as a product for your engineering teams." },
      { question: "Do we have to use Backstage?", answer: "No. Backstage is a common choice because it is open source and extensible, but we can also build on GitHub-native tooling, Azure Deployment Environments or an existing portal. The golden paths and IaC modules are the core of the platform; the portal is how developers reach them." },
      { question: "How do you measure whether the platform is working?", answer: "We track adoption of golden paths, time to provision environments, time for a new engineer to make a first production change, delivery metrics such as deployment frequency and change failure rate, and regular developer experience surveys." },
      { question: "Will a platform reduce our teams' flexibility?", answer: "Golden paths are the recommended route, not the only route. Teams can extend or step off a path when they have a genuine need, provided they still meet the guardrails enforced by Azure Policy and pipeline checks." },
    ],
    businessChallenges: ["Slow, ticket-based infrastructure provisioning", "Inconsistent patterns across teams", "High developer cognitive load"],
    devopstrioSolution: "Internal developer platforms on Azure with golden paths, a Backstage developer portal, reusable Bicep/Terraform modules and self-service environments, operated as a product.",
    scopeOfServices: [
      { title: "Platform Strategy", description: "Operating model, capability map and product roadmap." },
      { title: "Golden Paths & Portal", description: "Templates, IaC modules and a developer portal." },
      { title: "Self-Service Environments", description: "Azure Deployment Environments and cloud developer workstations." },
    ],
    keyCapabilities: ["Internal Developer Platforms", "Golden Paths", "Backstage", "Azure Deployment Environments", "Reusable IaC Modules"],
    technologies: ["Backstage", "Azure Deployment Environments", "Microsoft Dev Box", "Bicep", "Terraform"],
    businessBenefits: [
      { metric: "Self-service", label: "Environments", description: "On-demand, policy-compliant environments for developers." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open tooling and client-owned platform code." },
    ],
    relatedServices: ["devops-management", "kubernetes-management", "application-modernisation", "governance"],
  },

  {
    id: "azure-kubernetes-management",
    slug: "kubernetes-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Kubernetes Service (AKS) Managed Operations",
    category: "devops",
    badge: "Cloud-Native Practice",
    iconName: "Boxes",
    shortDescription:
      "Production Azure Kubernetes Service (AKS) cluster administration, zero-downtime upgrades, automated node scaling, ingress controllers, and 24/7 container SRE.",
    slaTier: "Cloud-Native - P1 < 15 min",
    seoTitle: "Azure Kubernetes Service (AKS) Management UK | Devopstrio",
    seoDescription:
      "Enterprise Azure Kubernetes Service (AKS) managed operations UK. Production cluster upgrades, autoscaling, ingress controllers, GitOps, and 24/7 SRE pods.",
    heroHeadline: "Azure Kubernetes Service (AKS) Managed Operations",
    heroSubheadline:
      "Production AKS cluster management, zero-downtime version upgrades, Karpenter/node autoscaling, and 24/7 container SRE reliability.",
    heroCtas: {
      primary: { label: "Request AKS Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Kubernetes Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero Downtime", label: "Cluster Upgrades", classification: "operational", disclaimer: "Rolling upgrades with automated validation and node cordon/drain.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for production cluster outages.", approved: true },
    ],
    overviewParagraphs: [
      "Running Kubernetes in production requires deep expertise in cluster networking, storage classes, security policies, and continuous lifecycle maintenance. As Kubernetes releases new versions every four months, falling behind risks end-of-support and security vulnerabilities.",
      "Devopstrio manages mission-critical Azure Kubernetes Service (AKS) clusters. We handle zero-downtime control plane and node pool upgrades, optimize cluster autoscaling, enforce network policies (Azure CNI / Cilium), and secure container workloads with Defender for Containers.",
    ],
    challenges: [
      "Fear of breaking production workloads during mandatory quarterly AKS version upgrades.",
      "High compute costs caused by inefficient pod resource requests and unoptimized node pools.",
      "Networking bottlenecks and IP exhaustion issues with legacy Azure CNI configurations.",
    ],
    solutionHeading: "24/7 Production AKS Stewardship",
    solutionDescription:
      "We provide comprehensive operations for your AKS infrastructure, letting your developers focus entirely on writing application code.",
    differentiatorBullets: [
      "Automated blue/green and canary cluster upgrade validation eliminating downtime",
      "Modern Azure CNI Overlay networking preventing virtual network IP exhaustion",
      "Integration of GitOps workflows using ArgoCD or Flux for automated application delivery",
    ],
    capabilities: [
      { number: "01", title: "Cluster Lifecycle & Version Upgrades", description: "Automated testing and execution of quarterly Kubernetes minor version upgrades with zero downtime.", deliverables: ["Pre-upgrade API deprecation audits", "Node cordon and drain validation", "Automated cluster rollback capabilities"] },
      { number: "02", title: "Node Pool Optimization & Autoscaling", description: "Configuring spot node pools, system node isolation, and Cluster Autoscaler / Karpenter for cost-efficient compute.", deliverables: ["Workload rightsizing reports", "Spot instance node configurations", "Autoscaling latency tuning"] },
      { number: "03", title: "Ingress & Service Mesh Management", description: "Configuring Application Gateway Ingress Controller (AGIC), NGINX ingress, cert-manager SSL automation, and Istio.", deliverables: ["Automated Let's Encrypt / Key Vault SSL certs", "WAF ingress protection", "Traffic routing rules"] },
    ],
    inclusions: [
      { title: "Managed AKS Deliverables", description: "End-to-end container cluster support.", items: ["24/7 cluster monitoring & alerting", "Node OS security patch management", "Backup & restore via Velero/Azure Backup", "Monthly capacity & cost optimization"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cluster Health Audit", description: "Assessing API deprecations, resource limits, and network architecture.", outcome: "AKS Health Scorecard." },
      { step: "02", title: "Baseline Standardization", description: "Upgrading to latest supported K8s version and hardening network policies.", outcome: "Production-ready, CAF-compliant AKS foundation." },
      { step: "03", title: "24/7 Container SRE", description: "Continuous monitoring, automated node maintenance, and incident triage.", outcome: "99.99% container platform availability." },
    ],
    techGroups: [
      { groupName: "Kubernetes & Core", technologies: ["Azure Kubernetes Service (AKS)", "Azure CNI Overlay", "Karpenter", "Helm"] },
      { groupName: "GitOps & Ingress", technologies: ["ArgoCD", "Flux", "Application Gateway Ingress (AGIC)", "NGINX Ingress"] },
      { groupName: "Observability & Security", technologies: ["Prometheus", "Grafana", "Defender for Containers", "Velero"] },
    ],
    benefits: [
      { metric: "Zero", label: "Upgrade Downtime", description: "Rolling maintenance cycles with health verification.", classification: "operational" },
      { metric: "40%", label: "Compute Savings", description: "Intelligent autoscaling and spot node pool optimization.", classification: "representative" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Scalable microservices infrastructure for cloud-native software products.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How do you handle AKS version end-of-life deprecations?", answer: "We track Kubernetes release cycles proactively, audit client code for deprecated APIs, and execute scheduled minor version upgrades well before Microsoft's end-of-life dates." },
    ],
    businessChallenges: ["Kubernetes complexity", "Version deprecations", "Runaway cluster costs"],
    devopstrioSolution: "Managed AKS operations ensuring zero-downtime upgrades and optimized cluster scaling.",
    scopeOfServices: [{ title: "Cluster Lifecycle", description: "Quarterly zero-downtime upgrades." }, { title: "Autoscaling", description: "Cost-optimized node management." }],
    keyCapabilities: ["Zero-Downtime Upgrades", "Azure CNI Overlay", "GitOps", "Defender for Containers"],
    technologies: ["AKS", "Azure CNI", "ArgoCD", "Helm", "Prometheus"],
    businessBenefits: [{ metric: "Zero", label: "Downtime Upgrades", description: "Ensured by proven SRE processes." }],
    relatedServices: ["devops-management", "managed-services", "security-management"],
  },

  {
    id: "azure-virtual-desktop",
    slug: "virtual-desktop",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Virtual Desktop (AVD) Managed Services",
    category: "cloud",
    badge: "Modern Workplace",
    iconName: "MonitorCheck",
    shortDescription:
      "Enterprise Azure Virtual Desktop (AVD) and Windows 365 cloud PC management, FSLogix user profiles, multi-session scaling, and remote workplace security.",
    slaTier: "Workplace IT - P1 < 15 min",
    seoTitle: "Azure Virtual Desktop (AVD) Managed Services | Devopstrio",
    seoDescription:
      "Certified Azure Virtual Desktop (AVD) managed services UK. Multi-session Windows 11 host pool management, FSLogix profiles, auto-scaling, and secure VDI.",
    heroHeadline: "Azure Virtual Desktop (AVD) Managed Services",
    heroSubheadline:
      "Secure, high-performance virtual desktop infrastructure with multi-session Windows 11, automated host pool scaling, and 24/7 user support.",
    heroCtas: {
      primary: { label: "Request AVD Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule VDI Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "40-60%", label: "VDI Cost Reduction", classification: "representative", disclaimer: "Multi-session host pooling vs dedicated single-user VDI VMs.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Rapid recovery for session host and broker outages.", approved: true },
    ],
    overviewParagraphs: [
      "Modern hybrid teams require secure, high-performance access to corporate applications from anywhere. Traditional on-premises VDI solutions (Citrix/VMware Horizon) involve expensive hardware refreshes and complex maintenance.",
      "Devopstrio manages Azure Virtual Desktop (AVD) environments from end to end. We architect cost-efficient Windows 11 multi-session host pools, optimize FSLogix profiles on Azure Files, enforce Conditional Access security, and automate start-on-connect scaling to minimize compute costs.",
    ],
    challenges: [
      "High virtual desktop costs due to idle session hosts running 24/7.",
      "Slow user logins and profile corruption caused by unoptimized FSLogix configurations.",
      "Security concerns regarding remote workers accessing sensitive data from unmanaged personal devices.",
    ],
    solutionHeading: "Turnkey Managed AVD",
    solutionDescription:
      "We provide complete lifecycle management of your virtual desktop fleet, ensuring fast user logins, rock-solid security, and optimized compute costs.",
    differentiatorBullets: [
      "Automated scaling plans powering down idle session hosts during off-peak hours",
      "FSLogix profile containers configured on Azure Files Premium with Cloud Cache redundancy",
      "Seamless integration with Microsoft 365 Apps and Teams optimization",
    ],
    capabilities: [
      { number: "01", title: "Host Pool Engineering & Scaling", description: "Designing multi-session and personal host pools with automated scaling plans to match user demand curves.", deliverables: ["Automated scaling plans", "Golden image management", "Automated session host provisioning"] },
      { number: "02", title: "FSLogix Profile Optimization", description: "Configuring and maintaining FSLogix profile containers for rapid, sub-15-second user logon times.", deliverables: ["Azure Files Premium storage sizing", "Profile disk compaction scripts", "Redundant Cloud Cache setup"] },
      { number: "03", title: "Workplace Security & Compliance", description: "Securing virtual desktops with Microsoft Entra ID Conditional Access, multi-factor authentication, and screen capture protection.", deliverables: ["Watermarking & anti-screen capture", "Endpoint compliance validation", "Session idle timeout policies"] },
    ],
    inclusions: [
      { title: "AVD Operational Deliverables", description: "Ongoing virtual desktop stewardship.", items: ["Monthly golden image patching", "FSLogix storage capacity monitoring", "Host pool scaling optimization", "24/7 session host infrastructure support"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "VDI Assessment", description: "Auditing user concurrency, application requirements, and network latency.", outcome: "AVD Sizing & Architecture Plan." },
      { step: "02", title: "Pilot Deployment", description: "Deploying landing zone, FSLogix storage, and pilot host pools.", outcome: "Validated user experience and login speed." },
      { step: "03", title: "Production Scaling & SRE", description: "Expanding to full workforce with automated scaling and 24/7 support.", outcome: "Secure, cost-efficient remote desktop infrastructure." },
    ],
    techGroups: [
      { groupName: "Virtual Desktop Core", technologies: ["Azure Virtual Desktop (AVD)", "Windows 11 Multi-Session", "FSLogix", "Windows 365 Cloud PC"] },
      { groupName: "Storage & Security", technologies: ["Azure Files Premium", "Microsoft Entra ID", "Conditional Access", "Azure Bastion"] },
    ],
    benefits: [
      { metric: "50%", label: "Lower VDI Cost", description: "Multi-session density and automated power management.", classification: "representative" },
      { metric: "< 15s", label: "Logon Time", description: "Optimized FSLogix profile architecture.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Secure virtual desktops for remote bankers and traders with zero local data caching.", complianceTags: ["FCA", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "Can we use our existing Microsoft 365 licenses with Azure Virtual Desktop?", answer: "Yes. Microsoft 365 E3/E5, Business Premium, and Windows Enterprise E3/E5 licenses include Windows 10/11 multi-session usage rights at no extra OS license cost." },
    ],
    businessChallenges: ["Legacy VDI expense", "Slow login times", "Remote security risks"],
    devopstrioSolution: "Managed AVD providing multi-session scaling, FSLogix optimization, and 24/7 support.",
    scopeOfServices: [{ title: "Host Pool Management", description: "Golden images and automated scaling." }],
    keyCapabilities: ["Multi-Session Win 11", "FSLogix Optimization", "Auto-Scaling", "Zero Local Caching"],
    technologies: ["AVD", "FSLogix", "Azure Files", "Entra ID"],
    businessBenefits: [{ metric: "50%", label: "VDI Savings", description: "Compared to legacy solutions." }],
    relatedServices: ["managed-services", "security-management", "cost-optimization"],
  },

  {
    id: "azure-database-management",
    slug: "database-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Database Management",
    category: "infrastructure",
    badge: "Database Operations",
    iconName: "Activity",
    shortDescription:
      "24/7 database administration for Azure SQL, Cosmos DB, Managed Instances, automated performance tuning, index optimization, and high availability.",
    slaTier: "Enterprise DBA - P1 < 15 min",
    seoTitle: "Azure Database Management | Azure SQL DBA | Devopstrio",
    seoDescription:
      "Enterprise Azure database management and DBA services UK. 24/7 administration for Azure SQL Database, Managed Instances, Cosmos DB, and query tuning.",
    heroHeadline: "Azure Database Management",
    heroSubheadline:
      "24/7 DBA operations, automated performance tuning, query optimization, and high availability for Azure SQL Database, Managed Instance, and Cosmos DB.",
    heroCtas: {
      primary: { label: "Request Database Performance Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule DBA Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-region failover groups and zone-redundant deployments.", approved: true },
      { value: "< 15 min", label: "Critical DBA Triage", classification: "contractual", disclaimer: "Direct intervention by certified Azure Database Administrators.", approved: true },
    ],
    overviewParagraphs: [
      "Enterprise applications require fast, reliable database performance. Slow queries, unindexed tables, and locking bottlenecks degrade user experience and inflate cloud compute costs.",
      "Devopstrio provides dedicated 24/7 Azure database administration. We manage Azure SQL Database, SQL Managed Instances, Azure Cosmos DB, and open-source databases (PostgreSQL/MySQL), handling index maintenance, failover group testing, automated backups, and security hardening.",
    ],
    challenges: [
      "Frequent query timeouts and database deadlocks during peak business transactions.",
      "Lack of internal DBA specialists to monitor index fragmentation and optimize execution plans.",
      "Unverified backup restores risking data loss during ransomware or hardware corruption incidents.",
    ],
    solutionHeading: "24/7 Proactive Database Stewardship",
    solutionDescription:
      "We provide continuous telemetry monitoring, query performance insights, and automated maintenance to keep your databases operating at peak efficiency.",
    differentiatorBullets: [
      "Continuous query execution plan analysis and automated missing index recommendations",
      "Automated point-in-time restore (PITR) testing validating recovery capabilities",
      "Zero-downtime database scaling matching compute tiers to workload requirements",
    ],
    capabilities: [
      { number: "01", title: "Query Performance Tuning & Optimization", description: "Analyzing Query Store telemetry, eliminating blocking queries, and tuning indexing strategies.", deliverables: ["Query Store bottleneck analysis", "Index maintenance automation", "Execution plan optimization"] },
      { number: "02", title: "High Availability & Failover Groups", description: "Configuring auto-failover groups, zone-redundant storage, and geo-replication for business continuity.", deliverables: ["Auto-failover group configuration", "Quarterly disaster recovery testing", "Geo-replication latency monitoring"] },
      { number: "03", title: "Database Security & Transparent Encryption", description: "Implementing Transparent Data Encryption (TDE), Dynamic Data Masking, and Azure Private Endpoints.", deliverables: ["Customer-managed Key Vault TDE", "Sensitive data discovery & classification", "Auditing and vulnerability assessments"] },
    ],
    inclusions: [
      { title: "Managed DBA Services", description: "Ongoing operational coverage.", items: ["24/7 database availability monitoring", "Automated point-in-time backups", "Monthly performance & index optimization", "Quarterly DR failover drills"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Database Health Review", description: "Evaluating wait statistics, query bottlenecks, and backup integrity.", outcome: "Azure DBA Health Scorecard." },
      { step: "02", title: "Tuning & Hardening", description: "Optimizing index structures, configuring auto-failover, and securing private endpoints.", outcome: "High-performance, hardened database tier." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Real-time query telemetry tracking and rapid incident resolution.", outcome: "Consistent sub-second query response times." },
    ],
    techGroups: [
      { groupName: "Databases", technologies: ["Azure SQL Database", "Azure SQL Managed Instance", "Azure Cosmos DB", "Azure Database for PostgreSQL"] },
      { groupName: "Performance & Tools", technologies: ["Query Store", "Azure SQL Analytics", "SQL Server Management Studio (SSMS)", "Azure Data Studio"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Ensured by active geo-replication.", classification: "contractual" },
      { metric: "60%", label: "Faster Queries", description: "Systematic index and execution plan tuning.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "Ultra-low-latency transaction processing with strict audit logging.", complianceTags: ["PCI-DSS", "FCA"], iconType: "finance" },
    ],
    faqs: [
      { question: "Do you support Azure Cosmos DB as well as relational SQL databases?", answer: "Yes. We manage Azure Cosmos DB, tuning request units (RU/s), partition key strategies, and global multi-region replication." },
    ],
    businessChallenges: ["Slow queries", "Unverified backups", "High database licensing"],
    devopstrioSolution: "24/7 Azure DBA management providing performance tuning and high-availability operations.",
    scopeOfServices: [{ title: "Query Optimization", description: "Performance tuning and index maintenance." }],
    keyCapabilities: ["Azure SQL", "Query Store Tuning", "Geo-Replication", "Automated PITR Backups"],
    technologies: ["Azure SQL", "Cosmos DB", "SQL Managed Instance", "Query Store"],
    businessBenefits: [{ metric: "60%", label: "Query Speedup", description: "Measured across client databases." }],
    relatedServices: ["data-platform-management", "managed-services", "infrastructure-management", "backup-disaster-recovery"],
  },

  {
    id: "azure-data-platform-management",
    slug: "data-platform-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Data Platform Management",
    category: "infrastructure",
    badge: "Data Engineering Operations",
    iconName: "Database",
    shortDescription:
      "Managed operations for Microsoft Fabric, Azure Synapse, Data Factory, Azure Databricks and Data Lake Storage Gen2, with Purview governance and analytics cost control.",
    slaTier: "Enterprise Data - P1 < 15 min",
    seoTitle: "Azure Data Platform Management UK | Devopstrio",
    seoDescription:
      "Managed Azure data platform services UK. Fabric, Synapse, Data Factory and Databricks operations, pipeline monitoring, Purview governance and cost control.",
    heroHeadline: "Azure Data Platform Management",
    heroSubheadline:
      "Reliable pipelines, governed data and controlled analytics spend across Microsoft Fabric, Azure Synapse, Azure Data Factory and Azure Databricks, run by certified data platform engineers.",
    heroCtas: {
      primary: { label: "Request Data Platform Health Check", href: "/request-it-assessment" },
      secondary: { label: "Schedule Data Platform Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Pipeline Incident Triage", classification: "contractual", disclaimer: "Contractual commitment under signed Enterprise SLA agreement for production data pipelines.", approved: true },
      { value: "24/7/365", label: "Pipeline & Job Monitoring", classification: "operational", disclaimer: "Continuous monitoring of scheduled pipelines, Spark jobs and capacity health.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains exclusive ownership of all workspaces, storage accounts and data.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "All pipelines, notebooks and infrastructure code remain in client-owned repositories.", approved: true },
    ],
    overviewParagraphs: [
      "Analytics platforms on Azure have grown into estates of their own: Data Factory and Fabric pipelines feeding a Data Lake Storage Gen2 lakehouse, Spark workloads on Azure Databricks or Fabric, Synapse SQL pools serving reporting, and Power BI semantic models consuming the results. When an overnight load fails or a capacity is throttled, finance dashboards and regulatory reports are late the next morning.",
      "Devopstrio runs the data engineering platform layer for you. We monitor pipeline runs and Spark jobs, manage Fabric capacities and Databricks workspaces, maintain lake storage structure and access, govern data with Microsoft Purview, and keep compute spend under control. Transactional database administration for Azure SQL and Cosmos DB is covered separately by our Azure Database Management service.",
    ],
    challenges: [
      "Overnight Data Factory or Fabric pipeline failures discovered only when business users report stale dashboards.",
      "Fabric capacity throttling and Databricks clusters left running, driving unpredictable analytics costs.",
      "No consistent view of where sensitive data lives in the lake, who can access it, or how it flows between systems.",
      "Notebooks, pipelines and workspace settings changed directly in production with no source control or release process.",
    ],
    solutionHeading: "Operated, Governed Analytics Platforms",
    solutionDescription:
      "We combine pipeline observability, capacity and cluster management, Git-based deployment and Microsoft Purview governance into a single managed service for your Azure analytics estate.",
    differentiatorBullets: [
      "Run-level alerting on Data Factory, Synapse and Fabric pipelines with documented re-run and backfill procedures",
      "Fabric capacity and Databricks cluster policies that cap spend without blocking engineering teams",
      "Purview scanning, classification and lineage across Data Lake Storage Gen2, Fabric and Databricks Unity Catalog",
      "Workspace, pipeline and notebook changes promoted through Git integration and deployment pipelines",
    ],
    capabilities: [
      {
        number: "01",
        title: "Pipeline Monitoring & Data Operations",
        description: "Monitoring Azure Data Factory, Synapse and Fabric Data Factory pipelines, triaging failures and managing re-runs, backfills and dependency chains.",
        deliverables: ["Pipeline failure and SLA-breach alerting", "Re-run and backfill runbooks", "Daily data load status reporting"],
      },
      {
        number: "02",
        title: "Microsoft Fabric & Azure Synapse Administration",
        description: "Administering Fabric capacities, workspaces, OneLake and lakehouses alongside existing Synapse workspaces, dedicated SQL pools and Spark pools.",
        deliverables: ["Fabric capacity sizing and pause/resume schedules", "Workspace roles and tenant setting reviews", "Synapse-to-Fabric migration assessment"],
      },
      {
        number: "03",
        title: "Azure Databricks & Data Lake Operations",
        description: "Managing Azure Databricks workspaces, Unity Catalog, cluster policies and job compute, and the Data Lake Storage Gen2 accounts behind them.",
        deliverables: ["Cluster policies and auto-termination standards", "Unity Catalog metastore and permission management", "ADLS Gen2 hierarchy, ACL and lifecycle policies"],
      },
      {
        number: "04",
        title: "Data Governance & Cost Control",
        description: "Using Microsoft Purview for data map scanning, classification and lineage, and tracking analytics spend across capacities, clusters and storage.",
        deliverables: ["Purview scan and classification schedules", "End-to-end lineage for priority data products", "Monthly analytics cost and utilisation report"],
      },
    ],
    inclusions: [
      { title: "Pipeline & Job Operations", description: "Day-to-day running of scheduled data workloads.", items: ["24/7 pipeline run monitoring", "Spark job failure triage", "Integration runtime health checks", "Re-run and backfill execution"] },
      { title: "Platform Administration", description: "Workspace, capacity and storage management.", items: ["Fabric capacity and workspace administration", "Databricks workspace and Unity Catalog management", "ADLS Gen2 access and lifecycle policies", "Private endpoint and managed VNet configuration"] },
      { title: "Governance & Reporting", description: "Visibility over data, access and spend.", items: ["Microsoft Purview data map maintenance", "Sensitive data classification reviews", "Monthly cost and capacity utilisation report", "Quarterly platform architecture review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Data Estate Assessment", description: "We review pipelines, workspaces, capacities, clusters, lake structure and access across your Azure analytics estate.", outcome: "Data Platform Health Scorecard with prioritised remediation plan." },
      { step: "02", title: "Operational Baseline", description: "Implementation of pipeline alerting, cluster and capacity policies, Git-based deployment and Purview scanning.", outcome: "Observable, governed and cost-controlled data platform." },
      { step: "03", title: "Continuous Data Operations", description: "24/7 monitoring of pipelines and jobs, incident resolution, access management and monthly cost reviews.", outcome: "Dependable daily data delivery to reporting and analytics teams." },
    ],
    techGroups: [
      { groupName: "Analytics Platforms", technologies: ["Microsoft Fabric", "Azure Synapse Analytics", "Azure Databricks", "Power BI"] },
      { groupName: "Integration & Storage", technologies: ["Azure Data Factory", "Fabric Data Factory", "Azure Data Lake Storage Gen2", "OneLake", "Azure Event Hubs"] },
      { groupName: "Governance & Operations", technologies: ["Microsoft Purview", "Databricks Unity Catalog", "Azure Monitor", "Fabric Capacity Metrics app", "Azure DevOps / GitHub"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Pipeline SLA", description: "Senior data platform engineers respond to critical pipeline failures.", classification: "contractual" },
      { metric: "24/7/365", label: "Job Monitoring", description: "Overnight loads are watched and recovered before the business day starts.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Pipelines, notebooks and infrastructure code stay in your repositories.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Governed lakehouse pipelines feeding regulatory, risk and finance reporting with traceable lineage.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Secure analytics platforms with sensitive data classification and controlled access to patient and research datasets.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Product and usage analytics platforms on Fabric or Databricks with spend kept in line with growth.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Should we move from Azure Synapse Analytics to Microsoft Fabric?", answer: "Not automatically. Synapse remains supported, but Microsoft's new analytics investment is focused on Fabric. We assess your dedicated SQL pools, Spark workloads and pipelines, identify what migrates cleanly, and plan a phased move only where it makes operational and commercial sense." },
      { question: "Do you manage Azure Databricks as well as Microsoft Fabric?", answer: "Yes. We manage Azure Databricks workspaces, Unity Catalog, cluster policies and job compute, and many clients run Databricks and Fabric side by side over the same Data Lake Storage Gen2 or OneLake data." },
      { question: "How do you keep Fabric and Databricks costs under control?", answer: "We right-size Fabric capacities and schedule pause and resume where workloads allow, enforce Databricks cluster policies with auto-termination and job clusters, apply storage lifecycle tiering, and report spend by workspace each month." },
      { question: "Is this the same as your Azure database management service?", answer: "No. Azure Database Management covers transactional databases such as Azure SQL, SQL Managed Instance and Cosmos DB. This service covers analytics and data engineering platforms: pipelines, lakehouses, Spark and data governance." },
    ],
    businessChallenges: ["Failed overnight data loads", "Unpredictable analytics spend", "Ungoverned sensitive data in the lake"],
    devopstrioSolution: "Managed operations for Azure analytics platforms covering pipeline monitoring, Fabric and Databricks administration, Purview governance and cost control.",
    scopeOfServices: [
      { title: "Pipeline Operations", description: "Monitoring, triage and recovery of Data Factory, Synapse and Fabric pipelines." },
      { title: "Platform Administration", description: "Fabric capacity, Databricks workspace and Data Lake Storage Gen2 management." },
      { title: "Data Governance", description: "Microsoft Purview scanning, classification and lineage." },
    ],
    keyCapabilities: ["Pipeline Monitoring", "Fabric Capacity Management", "Databricks Cluster Policies", "Purview Data Governance"],
    technologies: ["Microsoft Fabric", "Azure Synapse Analytics", "Azure Data Factory", "Azure Databricks", "ADLS Gen2", "Microsoft Purview"],
    businessBenefits: [
      { metric: "24/7/365", label: "Pipeline Coverage", description: "Continuous monitoring of scheduled data workloads." },
      { metric: "Monthly", label: "Cost Reviews", description: "Analytics spend reported by workspace and capacity." },
    ],
    relatedServices: ["database-management", "cost-optimization", "governance", "devops-management"],
  },

  {
    id: "azure-backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Backup Services",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "ShieldAlert",
    shortDescription:
      "Enterprise Azure Site Recovery (ASR), Azure Backup vault management, immutable ransomware defense, RPO < 15 min, and automated disaster recovery failover drills.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "Azure Backup Services UK | Devopstrio",
    seoDescription:
      "Enterprise Azure Backup and Site Recovery (ASR) managed services UK. Immutable ransomware backups, RPO under 15 min, RTO under 1 hr, and DR failover tests.",
    heroHeadline: "Azure Backup Services",
    heroSubheadline:
      "Immutable ransomware protection, Azure Site Recovery (ASR) automation, and guaranteed RTO/RPO SLAs to protect your critical business operations.",
    heroCtas: {
      primary: { label: "Request Disaster Recovery Readiness Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule DR Strategy Call", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Target RPO", classification: "contractual", disclaimer: "Continuous replication for critical database and transactional services.", approved: true },
      { value: "< 1 hour", label: "Target RTO", classification: "contractual", disclaimer: "Automated Azure Site Recovery failover orchestration.", approved: true },
    ],
    overviewParagraphs: [
      "In an era of rising ransomware threats and hardware outages, unverified backups are an existential risk. Many enterprises only discover that their backup snapshots are corrupted or unrecoverable during an actual disaster.",
      "Devopstrio designs, manages, and regularly tests comprehensive Azure Backup and Disaster Recovery solutions. Utilizing Azure Site Recovery (ASR), immutable Recovery Services vaults, and automated test failovers, we ensure your business can recover rapidly with zero data loss.",
    ],
    challenges: [
      "Uncertainty whether existing backups can be restored within acceptable business timeframes.",
      "Vulnerability to ransomware deleting or encrypting backup snapshots stored in the same subscription.",
      "Lack of automated failover runbooks requiring frantic manual configuration during outages.",
    ],
    solutionHeading: "Guaranteed Business Continuity",
    solutionDescription:
      "We provide immutable, air-gapped backup vaults and automated Azure Site Recovery orchestration, backed by regular scheduled disaster recovery drills.",
    differentiatorBullets: [
      "Immutable vaults with multi-user authorization (MUA) preventing unauthorized deletion",
      "Automated quarterly non-disruptive DR test failovers into isolated test VNets",
      "Contractual RTO and RPO commitments backed by financial service credits",
    ],
    capabilities: [
      { number: "01", title: "Azure Site Recovery (ASR) Orchestration", description: "Configuring continuous replication between Azure regions (or on-prem to Azure) with automated recovery plans.", deliverables: ["ASR recovery plan runbooks", "Automated VNet failover mapping", "Continuous replication health monitoring"] },
      { number: "02", title: "Immutable Ransomware Backup Vaults", description: "Deploying air-gapped Azure Backup vaults with immutability policies, soft delete, and Multi-User Authorization (MUA).", deliverables: ["Immutability lock configuration", "MUA security guardrails", "Daily backup job verification"] },
      { number: "03", title: "Quarterly Disaster Recovery Drills", description: "Conducting end-to-end simulated disaster recovery tests to validate application integrity and RTO/RPO compliance.", deliverables: ["Isolated test network failover", "Executive DR audit report", "Recovery playbook refinement"] },
    ],
    inclusions: [
      { title: "DR Deliverables", description: "Complete continuity coverage.", items: ["Daily backup verification", "Failed backup remediation within 2 hours", "Quarterly non-disruptive test failovers", "Annual DR executive audit report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "BIA & RTO/RPO Definition", description: "Mapping application tiers to business impact and defining recovery objectives.", outcome: "Business Continuity Strategy Document." },
      { step: "02", title: "ASR & Vault Implementation", description: "Configuring replication policies, immutable vaults, and automated failover runbooks.", outcome: "Resilient disaster recovery topology." },
      { step: "03", title: "Continuous Validation", description: "Daily job monitoring and quarterly non-disruptive disaster recovery testing.", outcome: "Guaranteed recovery compliance." },
    ],
    techGroups: [
      { groupName: "Disaster Recovery", technologies: ["Azure Site Recovery (ASR)", "Azure Backup", "Recovery Services Vault", "Azure Automation"] },
      { groupName: "Security & Storage", technologies: ["Immutable Storage", "Multi-User Authorization (MUA)", "Geo-Redundant Storage (GRS)"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Target RPO", description: "Minimal data loss for critical services.", classification: "contractual" },
      { metric: "< 1 hour", label: "Target RTO", classification: "contractual", description: "Rapid service restoration during outages." },
    ],
    industries: [
      { name: "Financial Services", description: "FCA-compliant operational resilience and continuous disaster recovery testing.", complianceTags: ["FCA", "ISO 22301", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "Can we test Azure Site Recovery without disrupting live production users?", answer: "Yes. Azure Site Recovery features non-disruptive test failover capabilities, spinning up replica VMs in an isolated test VNet while production remains unaffected." },
    ],
    businessChallenges: ["Ransomware backup deletion", "Unverified recovery", "Lengthy downtime"],
    devopstrioSolution: "Managed ASR and immutable Azure Backup vaults with automated quarterly failover testing.",
    scopeOfServices: [{ title: "ASR Orchestration", description: "Continuous replication and recovery plans." }],
    keyCapabilities: ["RPO < 15m", "RTO < 1h", "Immutable Vaults", "Quarterly DR Drills"],
    technologies: ["Azure Site Recovery", "Azure Backup", "GRS Storage"],
    businessBenefits: [{ metric: "< 1h", label: "RTO Target", description: "Rapid automated recovery." }],
    relatedServices: ["disaster-recovery", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "azure-disaster-recovery",
    slug: "disaster-recovery",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Disaster Recovery (ASR)",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "LifeBuoy",
    shortDescription:
      "Azure Site Recovery replication and failover, cross-region DR design, recovery plans and scheduled test failovers for Azure, VMware and Hyper-V workloads.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "Azure Disaster Recovery (ASR) Services UK | Devopstrio",
    seoDescription:
      "Managed Azure Site Recovery services UK. Cross-region DR design, recovery plans, scheduled test failovers and VMware or Hyper-V to Azure disaster recovery.",
    heroHeadline: "Azure Disaster Recovery with Azure Site Recovery",
    heroSubheadline:
      "Replication, orchestrated failover and regular DR drills for Azure, VMware and Hyper-V workloads, designed around recovery objectives your business has agreed.",
    heroCtas: {
      primary: { label: "Request DR Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule DR Design Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Target RPO", classification: "representative", disclaimer: "Representative target for critical tiers using continuous ASR replication. Actual RPO depends on workload change rate, bandwidth and the agreed design.", approved: true },
      { value: "< 1 hour", label: "Target RTO", classification: "representative", disclaimer: "Representative target for automated recovery plans. Actual RTO depends on application dependencies and the agreed recovery design.", approved: true },
      { value: "< 15 min", label: "P1 DR Incident Triage", classification: "contractual", disclaimer: "Contractual commitment under signed Enterprise SLA agreement.", approved: true },
      { value: "24/7/365", label: "Replication Health Monitoring", classification: "operational", disclaimer: "Continuous monitoring of replication status, RPO health and failover readiness.", approved: true },
    ],
    overviewParagraphs: [
      "Backups protect data; disaster recovery restores service. When a region, data centre or core platform is lost, the question is how quickly applications come back in a working, connected state and how much recent data is lost. That depends on replication, network design, start-up order and people knowing what to do, all tested before the day it is needed.",
      "Devopstrio designs and operates disaster recovery on Azure Site Recovery. We replicate Azure VMs between regions or zones, protect on-premises VMware, Hyper-V and physical servers into Azure, build recovery plans with scripted steps, and run scheduled test failovers so recovery times are measured, not assumed. Backup vaults and retention are covered by our Azure Backup service.",
    ],
    challenges: [
      "No agreed RPO and RTO per application, so DR investment is either excessive or inadequate.",
      "Failover depends on manual steps, tribal knowledge and DNS or firewall changes nobody has rehearsed.",
      "DR has never been tested end to end, or tests are skipped because they risk disrupting production.",
      "No clear plan for recovering to a clean point in time after ransomware has spread to replicated systems.",
    ],
    solutionHeading: "Tested, Orchestrated Recovery",
    solutionDescription:
      "We build disaster recovery around business-agreed objectives, automate failover with Azure Site Recovery recovery plans, and prove it works through scheduled, non-disruptive DR drills.",
    differentiatorBullets: [
      "RPO and RTO defined per application tier with business owners before any replication is configured",
      "Recovery plans that sequence application tiers and run Azure Automation runbooks for DNS, load balancer and configuration steps",
      "Scheduled test failovers into isolated VNets with a written report of measured recovery times",
      "Ransomware recovery scenarios using earlier ASR recovery points and clean-room validation",
    ],
    capabilities: [
      {
        number: "01",
        title: "Recovery Objectives & DR Architecture",
        description: "Business impact analysis, RPO and RTO definition per tier, and cross-region or zone-to-zone DR design including networking, identity and dependencies.",
        deliverables: ["Application tiering and RPO/RTO register", "Target region network and IP design", "DR architecture and cost model"],
      },
      {
        number: "02",
        title: "Azure Site Recovery Replication",
        description: "Configuring and operating ASR replication for Azure VMs, on-premises VMware via the replication appliance, Hyper-V hosts and physical servers.",
        deliverables: ["Replication policies and recovery point retention", "VMware and Hyper-V protection to Azure", "Replication health and RPO alerting"],
      },
      {
        number: "03",
        title: "Recovery Plans & Runbooks",
        description: "Building ASR recovery plans that group machines, control boot order and invoke Azure Automation runbooks for post-failover configuration.",
        deliverables: ["Multi-tier recovery plans", "Automated DNS and network cutover scripts", "Failover and failback operating procedures"],
      },
      {
        number: "04",
        title: "DR Drills & Ransomware Recovery",
        description: "Running scheduled test failovers and rehearsing ransomware scenarios, including recovery to a known-good point into an isolated environment.",
        deliverables: ["Scheduled non-disruptive test failovers", "Measured RTO/RPO drill reports", "Ransomware recovery playbook"],
      },
    ],
    inclusions: [
      { title: "DR Design", description: "Recovery objectives and target architecture.", items: ["Business impact analysis workshops", "RPO/RTO definition per application", "Cross-region and zone-to-zone design", "Target network and identity readiness"] },
      { title: "Replication Operations", description: "Day-to-day Azure Site Recovery management.", items: ["24/7 replication health monitoring", "Replication appliance and agent updates", "Capacity and quota checks in the target region", "Protection of newly deployed servers"] },
      { title: "Testing & Assurance", description: "Evidence that recovery works.", items: ["Scheduled test failovers", "Drill reports with measured recovery times", "Runbook and recovery plan updates", "Annual DR review with business owners"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Impact Analysis & Objectives", description: "Mapping applications, dependencies and business impact to agree RPO and RTO for each tier.", outcome: "Signed-off recovery objectives and DR architecture." },
      { step: "02", title: "Replication & Orchestration Build", description: "Configuring ASR replication, target networking, recovery plans and automation runbooks.", outcome: "Protected workloads with orchestrated failover." },
      { step: "03", title: "Drills & Continuous Assurance", description: "Monitoring replication health and running scheduled test failovers with documented results.", outcome: "Recovery capability proven on a regular schedule." },
    ],
    techGroups: [
      { groupName: "Disaster Recovery", technologies: ["Azure Site Recovery", "ASR Replication Appliance", "Recovery Plans", "Azure Automation"] },
      { groupName: "Protected Platforms", technologies: ["Azure Virtual Machines", "VMware vSphere", "Microsoft Hyper-V", "Physical Windows and Linux servers"] },
      { groupName: "Recovery Networking", technologies: ["Azure Virtual Network", "Azure DNS", "Azure Traffic Manager", "Azure Front Door", "Azure Firewall"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Target RPO", description: "Representative target for critical tiers using continuous replication; subject to agreed design.", classification: "representative" },
      { metric: "< 1 hour", label: "Target RTO", description: "Representative target for orchestrated recovery plans; subject to agreed design.", classification: "representative" },
      { metric: "Tested", label: "Recovery Capability", description: "Scheduled test failovers measure recovery rather than assume it.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Disaster recovery aligned to operational resilience requirements, with tested recovery of important business services.", complianceTags: ["FCA", "ISO 22301", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Recovery of clinical and research systems with documented, rehearsed failover procedures.", complianceTags: ["NHS DSPT", "UK GDPR", "ISO 22301"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Cross-region failover for customer-facing platforms with recovery evidence for customer due diligence.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "What is the difference between this service and Azure Backup?", answer: "Azure Backup protects data with retained restore points in Recovery Services or Backup vaults. Disaster recovery with Azure Site Recovery keeps replicas of whole servers in another region or site so applications can be failed over and running again quickly. Most organisations need both." },
      { question: "Can you protect on-premises VMware and Hyper-V servers in Azure?", answer: "Yes. VMware VMs are replicated to Azure through the ASR replication appliance, and Hyper-V VMs through the Site Recovery provider on the hosts or via System Center VMM. On failover they run as Azure VMs, and we plan failback once the primary site is restored." },
      { question: "Will a DR test disrupt production?", answer: "No. ASR test failovers create replica VMs in an isolated virtual network while replication continues. We validate the applications, record recovery times and then clean up the test environment." },
      { question: "How does ASR help after a ransomware attack?", answer: "ASR keeps a range of crash-consistent and app-consistent recovery points, so you can fail over to a point before encryption began. We combine this with isolated recovery networks and security validation before reconnecting users, alongside immutable backups for longer-term restore." },
    ],
    businessChallenges: ["Undefined recovery objectives", "Untested failover", "Manual, undocumented recovery steps"],
    devopstrioSolution: "Managed Azure Site Recovery with business-agreed RPO/RTO, orchestrated recovery plans and scheduled test failovers.",
    scopeOfServices: [
      { title: "DR Design", description: "Business impact analysis, RPO/RTO definition and cross-region architecture." },
      { title: "ASR Operations", description: "Replication management for Azure, VMware, Hyper-V and physical servers." },
      { title: "DR Testing", description: "Scheduled test failovers with measured results and runbook updates." },
    ],
    keyCapabilities: ["Azure Site Recovery", "Cross-Region DR Design", "Recovery Plans & Runbooks", "Scheduled DR Drills"],
    technologies: ["Azure Site Recovery", "Azure Automation", "VMware vSphere", "Hyper-V", "Azure Traffic Manager"],
    businessBenefits: [
      { metric: "Tested", label: "Recovery Readiness", description: "Failover proven through scheduled drills." },
      { metric: "< 1h", label: "RTO Target", description: "Representative target for orchestrated recovery; subject to agreed design." },
    ],
    relatedServices: ["backup-disaster-recovery", "infrastructure-management", "network-operations", "security-management"],
  },

  {
    id: "azure-hybrid-cloud-management",
    slug: "hybrid-cloud-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Hybrid Cloud Management",
    category: "cloud",
    badge: "Hybrid Practice",
    iconName: "Layers",
    shortDescription:
      "Enterprise Azure Arc deployment, on-premises VMware/Hyper-V integration, multi-cloud Kubernetes governance, and unified policy management from the Azure portal.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "Azure Hybrid Cloud Management UK | Devopstrio",
    seoDescription:
      "Enterprise Azure Hybrid Cloud and Azure Arc managed services UK. Extend Azure governance, security, and operations to on-premises VMware and multicloud.",
    heroHeadline: "Azure Hybrid Cloud Management",
    heroSubheadline:
      "Extend Azure security, governance, and management to your on-premises data centres and edge locations with enterprise Azure Arc stewardship.",
    heroCtas: {
      primary: { label: "Request Hybrid Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Azure Arc Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "100%", label: "Unified Governance", classification: "operational", disclaimer: "Single control plane managing on-premises and cloud servers.", approved: true },
      { value: "Single Pane", label: "Security Visibility", classification: "operational", disclaimer: "Defender for Cloud extending to all physical and virtual nodes.", approved: true },
    ],
    overviewParagraphs: [
      "Most established enterprises operate hybrid environments, balancing on-premises data centre investments with public cloud agility. Managing separate tools for on-prem servers and cloud resources creates operational silos and fragmented security.",
      "Devopstrio leverages Microsoft Azure Arc to project your on-premises Windows, Linux, and Kubernetes servers directly into the Azure Resource Manager. We unify patch management, enforce Azure Policy across all environments, and extend Microsoft Defender for Cloud to your physical data centres.",
    ],
    challenges: [
      "Fragmented management tools between on-premises VMware/Hyper-V and public cloud.",
      "Inconsistent security patching and compliance visibility across physical and virtual fleets.",
      "Difficulty managing Kubernetes clusters distributed across edge locations and cloud regions.",
    ],
    solutionHeading: "Unified Hybrid Control Plane",
    solutionDescription:
      "We implement and manage Azure Arc to transform your heterogeneous infrastructure into a cohesive, policy-driven cloud operating model.",
    differentiatorBullets: [
      "Azure Arc agent deployment and lifecycle management across all on-premises servers",
      "Unified Azure Policy and compliance auditing across on-prem and cloud nodes",
      "Azure Extended Security Updates (ESU) delivery for legacy Windows Server workloads via Arc",
    ],
    capabilities: [
      { number: "01", title: "Azure Arc-Enabled Servers", description: "Connecting on-premises Windows and Linux servers to Azure for unified inventory, tagging, and monitoring.", deliverables: ["Automated Arc agent onboarding", "Centralized inventory tagging", "Azure Monitor agent configuration"] },
      { number: "02", title: "Unified Patch Management", description: "Utilizing Azure Update Manager to orchestrate patch cycles across on-premises and Azure VMs simultaneously.", deliverables: ["Cross-environment patch schedules", "Unified compliance reporting", "Automated rollback verification"] },
      { number: "03", title: "Azure Arc-Enabled Kubernetes", description: "Standardizing Kubernetes cluster configurations across edge, on-prem, and clouds using GitOps and Azure Policy.", deliverables: ["GitOps configuration management", "Cluster inventory and health tracking", "Container security policy enforcement"] },
    ],
    inclusions: [
      { title: "Hybrid Operational Coverage", description: "End-to-end management.", items: ["Arc agent lifecycle management", "Unified patch management", "Cross-environment Defender security", "Monthly hybrid health reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Hybrid Estate Discovery", description: "Auditing on-premises VMware/Hyper-V server fleets and network connectivity.", outcome: "Hybrid Architecture & Arc Plan." },
      { step: "02", title: "Azure Arc Deployment", description: "Automated deployment of Arc agents and configuration of Azure Policy baselines.", outcome: "Single pane of glass management active." },
      { step: "03", title: "Continuous Hybrid Operations", description: "24/7 unified monitoring, patching, and compliance governance.", outcome: "Standardized hybrid enterprise operations." },
    ],
    techGroups: [
      { groupName: "Hybrid Platform", technologies: ["Azure Arc", "Azure Arc-Enabled Servers", "Azure Arc-Enabled Kubernetes", "Azure Update Manager"] },
      { groupName: "On-Premises", technologies: ["VMware vSphere", "Microsoft Hyper-V", "Windows Server", "RHEL / Ubuntu"] },
    ],
    benefits: [
      { metric: "100%", label: "Centralized Visibility", description: "Manage on-prem nodes directly in Azure Portal.", classification: "operational" },
      { metric: "50%", label: "Faster Patch Cycles", description: "Unified Azure Update Manager automation.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "Maintaining compliance across legacy mainframe/on-prem systems and Azure.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "Do we need an ExpressRoute connection to use Azure Arc?", answer: "No. Azure Arc communicates securely with Azure over outbound HTTPS (port 443). ExpressRoute or dedicated VPNs are supported but not required." },
    ],
    businessChallenges: ["Hybrid silos", "Inconsistent patching", "Fragmented monitoring"],
    devopstrioSolution: "Enterprise Azure Arc stewardship providing a single control plane across all servers.",
    scopeOfServices: [{ title: "Arc Server Management", description: "On-prem to Azure inventory integration." }],
    keyCapabilities: ["Azure Arc", "Azure Update Manager", "Arc Kubernetes", "Unified Policies"],
    technologies: ["Azure Arc", "Azure Update Manager", "VMware", "Hyper-V"],
    businessBenefits: [{ metric: "100%", label: "Single Pane", description: "Total visibility across environments." }],
    relatedServices: ["arc-management", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "azure-arc-management",
    slug: "arc-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Arc Management",
    category: "cloud",
    badge: "Azure Arc Operations",
    iconName: "Network",
    shortDescription:
      "Onboarding and operation of Azure Arc-enabled servers, Kubernetes and SQL Server, bringing Azure Policy, Defender for Cloud, Update Manager and Monitor to resources outside Azure.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "Azure Arc Management Services UK | Devopstrio",
    seoDescription:
      "Managed Azure Arc services UK. Arc onboarding at scale, Azure Policy, Defender for Cloud and Update Manager for on-premises and multicloud servers.",
    heroHeadline: "Azure Arc Management",
    heroSubheadline:
      "Manage on-premises, edge and other-cloud servers, Kubernetes clusters and SQL Server instances through Azure Resource Manager, with the same policy, security and patching you use in Azure.",
    heroCtas: {
      primary: { label: "Request Azure Arc Readiness Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Azure Arc Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment under signed Enterprise SLA agreement.", approved: true },
      { value: "24/7/365", label: "Arc Estate Monitoring", classification: "operational", disclaimer: "Continuous monitoring of Arc agent connectivity, extensions and resource health.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Arc resources are projected into client-owned subscriptions and tenants.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Onboarding scripts, policies and configuration remain in client-owned repositories.", approved: true },
    ],
    overviewParagraphs: [
      "Azure Arc projects servers, Kubernetes clusters and SQL Server instances running outside Azure into Azure Resource Manager. Once connected, they can be tagged, governed with Azure Policy, protected by Microsoft Defender for Cloud, patched with Azure Update Manager and monitored with Azure Monitor, in the same way as native Azure resources.",
      "Getting there at scale takes more than installing an agent. Devopstrio plans and runs Arc onboarding across your data centres and other clouds, manages the Connected Machine agent and extensions, assigns policy and security baselines, enables Arc-enabled SQL Server and Kubernetes, and handles Extended Security Updates for eligible legacy workloads. Wider hybrid networking and connectivity design is covered by our Azure Hybrid Cloud Management service.",
    ],
    challenges: [
      "Thousands of on-premises and AWS or GCP servers with no consistent way to onboard, tag and organise them in Azure.",
      "Azure Policy, Defender for Cloud and Update Manager in place for Azure VMs but not extended to servers outside Azure.",
      "Arc agents installed in pilots but left unmanaged, with outdated agent versions, failed extensions and disconnected machines.",
      "Unsupported Windows Server and SQL Server versions that still need security updates while migration is planned.",
    ],
    solutionHeading: "Azure Operations Beyond Azure",
    solutionDescription:
      "We onboard and operate your Azure Arc estate so that servers, clusters and SQL Server instances outside Azure are governed, secured, patched and monitored through the same Azure tooling as your cloud workloads.",
    differentiatorBullets: [
      "Scripted Arc onboarding at scale using service principals, Group Policy, Configuration Manager or Ansible",
      "Azure Policy and Machine Configuration baselines applied to Arc-enabled servers and Kubernetes clusters",
      "Defender for Servers, Update Manager and Azure Monitor Agent deployed as managed Arc extensions",
      "Extended Security Updates enabled and billed through Azure Arc for eligible Windows Server and SQL Server",
    ],
    capabilities: [
      {
        number: "01",
        title: "Arc Onboarding at Scale",
        description: "Planning resource organisation, network egress and private connectivity, then onboarding servers and clusters in automated waves.",
        deliverables: ["Onboarding design for subscriptions, resource groups and tags", "At-scale onboarding scripts and service principals", "Network egress, Arc gateway or Private Link configuration"],
      },
      {
        number: "02",
        title: "Arc-Enabled Servers & Extensions",
        description: "Operating the Connected Machine agent and extensions across Windows and Linux servers in data centres, edge sites, AWS and Google Cloud.",
        deliverables: ["Agent version and connectivity management", "Extension deployment and failure remediation", "Disconnected and stale machine clean-up"],
      },
      {
        number: "03",
        title: "Policy, Security & Patching via Arc",
        description: "Applying Azure Policy, Machine Configuration, Defender for Cloud, Azure Update Manager and Azure Monitor to Arc-enabled resources.",
        deliverables: ["Policy and Machine Configuration baselines", "Defender for Servers and vulnerability assessment", "Update Manager schedules for non-Azure servers"],
      },
      {
        number: "04",
        title: "Arc-Enabled Kubernetes, SQL Server & ESUs",
        description: "Connecting Kubernetes clusters with GitOps (Flux) configuration, enabling SQL Server by Azure Arc, and delivering Extended Security Updates for eligible legacy versions.",
        deliverables: ["Arc-enabled Kubernetes with Flux GitOps", "SQL Server inventory, best-practice assessment and licensing view", "ESU enablement and coverage reporting"],
      },
    ],
    inclusions: [
      { title: "Onboarding & Inventory", description: "Bringing resources under Azure management.", items: ["Arc onboarding waves for servers and clusters", "Resource organisation and tagging standards", "Private Link or Arc gateway connectivity", "Inventory reconciliation against CMDB"] },
      { title: "Governance & Security", description: "Azure controls extended to Arc resources.", items: ["Azure Policy and Machine Configuration assignments", "Defender for Cloud plans for Arc servers", "Azure Update Manager patch schedules", "Azure Monitor Agent and data collection rules"] },
      { title: "Lifecycle Operations", description: "Keeping the Arc estate healthy.", items: ["Connected Machine agent upgrades", "Extension health monitoring", "ESU enablement and tracking", "Monthly Arc estate health report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Arc Readiness Assessment", description: "Reviewing servers, clusters, SQL Server instances, network egress and identity to plan onboarding and target controls.", outcome: "Azure Arc onboarding plan and control baseline." },
      { step: "02", title: "Onboarding & Control Rollout", description: "Onboarding resources in automated waves and applying policy, security, patching and monitoring extensions.", outcome: "Non-Azure resources governed and secured through Azure." },
      { step: "03", title: "Continuous Arc Operations", description: "24/7 monitoring of agent connectivity and extension health, patching, compliance reporting and ESU management.", outcome: "A consistently managed estate across Azure, on-premises and other clouds." },
    ],
    techGroups: [
      { groupName: "Azure Arc", technologies: ["Azure Arc-enabled servers", "Azure Arc-enabled Kubernetes", "SQL Server enabled by Azure Arc", "Azure Arc resource bridge", "Connected Machine agent"] },
      { groupName: "Azure Management Services", technologies: ["Azure Policy", "Machine Configuration", "Microsoft Defender for Cloud", "Azure Update Manager", "Azure Monitor"] },
      { groupName: "Connected Environments", technologies: ["VMware vSphere", "System Center VMM", "Azure Local", "AWS EC2", "Google Compute Engine"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Incident SLA", description: "Senior hybrid engineers respond to critical incidents across Arc-managed resources.", classification: "contractual" },
      { metric: "24/7/365", label: "Estate Monitoring", description: "Agent connectivity and extension health tracked continuously.", classification: "operational" },
      { metric: "100%", label: "Tenant Sovereignty", description: "Arc resources live in your own subscriptions and tenant.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Consistent policy, security and patch evidence for on-premises systems that must stay outside the public cloud.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Azure security and compliance controls extended to on-premises clinical and research servers.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "One Azure control plane for servers and Kubernetes clusters spread across Azure, AWS and Google Cloud.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "What does Azure Arc cost?", answer: "Connecting servers and Kubernetes clusters to Azure Arc and using core inventory, tagging and resource organisation has no Arc charge. Services you enable on top, such as Defender for Cloud, Azure Monitor data ingestion, Update Manager for Arc servers, Machine Configuration and ESUs, are billed under their own pricing. We model these costs before onboarding." },
      { question: "Can Azure Arc deliver Extended Security Updates for older Windows Server and SQL Server?", answer: "Yes, for versions Microsoft makes eligible. ESUs can be enabled and billed monthly through Azure Arc rather than purchased as annual volume licences, and can be switched off per server as machines are migrated or retired." },
      { question: "Can servers in AWS or Google Cloud be managed with Azure Arc?", answer: "Yes. Arc-enabled servers support Windows and Linux machines in any cloud or data centre, and multicloud connectors can discover AWS and GCP instances for onboarding. They then receive the same Azure Policy, Defender and Update Manager controls as other Arc servers." },
      { question: "How is this different from your Azure Hybrid Cloud Management service?", answer: "Hybrid Cloud Management covers the wider hybrid architecture, including connectivity between on-premises and Azure. Arc Management focuses specifically on onboarding and operating Azure Arc-enabled resources and the Azure services applied to them." },
    ],
    businessChallenges: ["Unmanaged servers outside Azure", "Inconsistent policy and security coverage", "Unsupported legacy operating systems"],
    devopstrioSolution: "Managed Azure Arc onboarding and operations, extending Azure Policy, Defender for Cloud, Update Manager and Monitor to on-premises and multicloud resources.",
    scopeOfServices: [
      { title: "Arc Onboarding", description: "At-scale onboarding of servers, Kubernetes clusters and SQL Server instances." },
      { title: "Arc Governance & Security", description: "Azure Policy, Defender for Cloud and Update Manager for Arc resources." },
      { title: "Arc Lifecycle Operations", description: "Agent, extension and ESU management with monthly health reporting." },
    ],
    keyCapabilities: ["Arc Onboarding at Scale", "Arc-Enabled Kubernetes", "SQL Server enabled by Azure Arc", "ESUs via Azure Arc"],
    technologies: ["Azure Arc", "Azure Policy", "Microsoft Defender for Cloud", "Azure Update Manager", "Azure Monitor"],
    businessBenefits: [
      { metric: "24/7/365", label: "Arc Monitoring", description: "Continuous agent and extension health tracking." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Onboarding and policy code remains client-owned." },
    ],
    relatedServices: ["hybrid-cloud-management", "security-management", "governance", "kubernetes-management"],
  },
];
