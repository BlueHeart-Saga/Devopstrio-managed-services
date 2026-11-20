import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "managed-it-services",
    slug: "managed-it-services",
    title: "Managed IT Services",
    category: "it-management",
    badge: "Core Enterprise Service",
    iconName: "MonitorCheck",
    shortDescription:
      "Comprehensive, proactive workplace IT management, device fleet monitoring, remote user support, and infrastructure administration with guaranteed SLAs.",
    slaTier: "Enterprise IT - P1 < 15 min",

    // SEO and Hero
    seoTitle: "Managed IT Services for Modern Businesses | Devopstrio",
    seoDescription:
      "Proactive managed IT services, 24/7 technical helpdesk, Microsoft Intune endpoint management, and seamless onboarding backed by London-based principal engineers.",
    heroHeadline: "Managed IT Services for Modern Businesses",
    heroSubheadline:
      "Proactive IT management, secure workplace operations, and reliable 24/7 technical support backed by London-based principal engineers.",
    heroCtas: {
      primary: { label: "Request Free IT Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule 30-Min Architecture Discovery", href: "/request-consultation" },
    },
    claims: [
      {
        value: "< 15 min",
        label: "P1 Incident Triage SLA",
        classification: "contractual",
        disclaimer: "Contractual commitment under signed Enterprise SLA agreement.",
        approved: true,
      },
      {
        value: "99.99%",
        label: "Target Platform Availability",
        classification: "contractual",
        disclaimer: "Measured across managed core network and endpoint infrastructure with financial service credits.",
        approved: true,
      },
      {
        value: "24/7/365",
        label: "Follow-The-Sun Engineering",
        classification: "operational",
        disclaimer: "Multi-region SRE operations across London, US, and India.",
        approved: true,
      },
      {
        value: "100%",
        label: "Client Root Sovereignty",
        classification: "operational",
        disclaimer: "Client retains exclusive root ownership of all licenses, tenants, and hardware.",
        approved: true,
      },
    ],

    // Overview
    overviewParagraphs: [
      "In modern hybrid organizations, technology should be an invisible accelerator—not a daily source of employee friction. Traditional MSP helpdesks rely on junior gatekeepers, rigid ticket queues, and slow response scripts. When a laptop fails or permissions stall, business momentum grinds to a halt.",
      "Devopstrio delivers an integrated Managed IT partnership. We standardize your workstation fleet, deploy automated mobile device management (Intune & Jamf), enforce enterprise identity security (Microsoft Entra ID), and embed senior engineers directly into your ongoing operations with guaranteed under-15-minute response times for critical incidents.",
    ],
    challenges: [
      "Recurring workstation crashes, slow networks, and lost employee productivity.",
      "Slow, unresponsive helpdesks leaving critical business tickets unresolved for days.",
      "Disorganized hybrid onboarding where remote new hires wait a week for working laptops.",
      "Fragmented software licenses, unpatched operating systems, and shadow IT security risks.",
    ],
    solutionHeading: "The Devopstrio Managed Partnership",
    solutionDescription:
      "Devopstrio provides proactive, senior-led workplace stewardship. We eliminate recurring IT friction by standardizing your fleet, automating patch management, and embedding senior engineers directly into your ongoing workflow.",
    differentiatorBullets: [
      "Direct Slack & Microsoft Teams support integration (no slow ticketing portals)",
      "Zero-touch employee laptop onboarding delivered straight to employee doorsteps",
      "Continuous health telemetry preventing workstation crashes before users notice",
      "Contractual financial-backed SLAs with under 15-minute P1 critical triage",
    ],

    // Capabilities (12-section master detail)
    capabilities: [
      {
        number: "01",
        title: "24/7 Multi-Tier Helpdesk & End-User Support",
        description:
          "Rapid technical assistance across phone, email, and direct Slack/Teams integration. Instant triage by certified senior engineers without bureaucratic ticket queues.",
        deliverables: [
          "Direct Slack / Teams ticketing channels",
          "Remote desktop diagnostics & resolution",
          "Guaranteed < 15-min critical incident response",
        ],
        iconType: "helpdesk",
      },
      {
        number: "02",
        title: "Endpoint Management & Automated MDM",
        description:
          "Zero-touch provisioning and configuration across Windows and macOS fleets using Microsoft Intune and Jamf Pro. Standardized security and continuous compliance.",
        deliverables: [
          "Windows Autopilot & Apple Business Manager",
          "Full-disk encryption (BitLocker / FileVault)",
          "Automated configuration profiles & compliance",
        ],
        iconType: "endpoint",
      },
      {
        number: "03",
        title: "Identity & Microsoft 365 Governance",
        description:
          "Enterprise-grade identity administration with Microsoft Entra ID and Okta. Centralized user lifecycle management, role-based access, and Multi-Factor Authentication.",
        deliverables: [
          "Zero-Trust Conditional Access policies",
          "Automated employee onboarding & offboarding",
          "Single Sign-On (SSO) across enterprise SaaS",
        ],
        iconType: "identity",
      },
      {
        number: "04",
        title: "Silent Patch Automation & Vulnerability Hardening",
        description:
          "Automated, out-of-hours operating system and third-party software updates. Rigorously tested rollout rings prevent zero-day exploits without interrupting employee workday.",
        deliverables: [
          "Silent out-of-hours patch deployments",
          "Third-party application updates (Zoom, Chrome, Slack)",
          "Automated rollback protections",
        ],
        iconType: "patching",
      },
      {
        number: "05",
        title: "Hardware Lifecycle & Global Device Logistics",
        description:
          "End-to-end device procurement, asset tagging, secure courier dispatch, loaner pool management, and WEEE-compliant certified data destruction.",
        deliverables: [
          "Pre-enrolled corporate hardware delivery",
          "Global hardware refresh roadmaps",
          "Certified secure disposal & sanitization",
        ],
        iconType: "lifecycle",
      },
      {
        number: "06",
        title: "Managed Workplace Endpoint Security",
        description:
          "Advanced Endpoint Detection and Response (EDR) powered by SentinelOne and CrowdStrike. 24/7 behavioral telemetry to quarantine malware and ransomware instantly.",
        deliverables: [
          "24/7 automated threat isolation",
          "USB and external device restrictions",
          "Cyber Essentials & ISO 27001 hardening",
        ],
        iconType: "security",
      },
    ],

    // Inclusions
    inclusions: [
      {
        title: "Device & Endpoint Management",
        description: "Comprehensive management of Windows, macOS, and mobile fleets.",
        items: [
          "Microsoft Intune & Jamf MDM policy configuration",
          "Full-disk encryption enforcement (BitLocker & FileVault)",
          "Automated zero-touch device enrollment (Autopilot)",
          "Continuous endpoint health and telemetry monitoring",
          "Remote emergency device locking and cryptographic wipe",
        ],
      },
      {
        title: "Helpdesk & Operational Support",
        description: "Direct, multi-channel technical assistance for your global workforce.",
        items: [
          "24/7/365 follow-the-sun engineer coverage across UK, USA, India",
          "Direct Slack and Microsoft Teams helpdesk channels",
          "Contractual under-15-minute P1 critical triage SLA",
          "Scheduled on-site dispatch across London and regional hubs",
          "Dedicated senior escalation engineers (no junior triagers)",
        ],
      },
      {
        title: "Cloud Identity & vCIO Governance",
        description: "Strategic roadmapping, license management, and identity security.",
        items: [
          "Microsoft 365 and Google Workspace administration",
          "Microsoft Entra ID Conditional Access and MFA policies",
          "Quarterly vCIO business reviews (QBRs) and IT roadmaps",
          "SaaS software license auditing and cost optimization",
          "Cyber Essentials and ISO/IEC 27001 operational alignment",
        ],
      },
    ],

    // Lifecycle
    lifecycleSteps: [
      {
        step: "01",
        title: "Discover & Inventory",
        description:
          "Comprehensive discovery audit of all existing laptops, desktops, network hardware, licenses, and SaaS tools across all employee locations.",
        outcome: "Consolidated Asset & Topology Inventory",
      },
      {
        step: "02",
        title: "Assess & Benchmark",
        description:
          "Identification of unpatched software, security misconfigurations, out-of-warranty hardware, and compliance vulnerabilities.",
        outcome: "Workplace Security & Health Scorecard",
      },
      {
        step: "03",
        title: "Plan & Governance",
        description:
          "Formulation of standard device profiles, escalation paths, communication protocols, and customized contractual SLAs.",
        outcome: "Tailored Service Level Agreement (SLA)",
      },
      {
        step: "04",
        title: "Implement & Onboard",
        description:
          "Silent MDM enrollment, Entra ID SSO integration, security baseline deployment, and onboarding of staff into dedicated support channels.",
        outcome: "Standardized Production Environment",
      },
      {
        step: "05",
        title: "24/7 Monitor & Support",
        description:
          "Active follow-the-sun monitoring, automated health alerts, silent patching, and instant access to our senior engineering desk.",
        outcome: "99.99% Target Availability & <15m Triage",
      },
      {
        step: "06",
        title: "Optimize & Evolve",
        description:
          "Quarterly vCIO strategic technology reviews, hardware refresh management, license rightsizing, and continuous efficiency gains.",
        outcome: "Annual IT Roadmap & Budget Forecast",
      },
    ],

    // Technology
    techGroups: [
      {
        groupName: "Endpoint MDM",
        technologies: ["Microsoft Intune", "Jamf Pro", "Apple Business Manager", "Windows Autopilot"],
      },
      {
        groupName: "Identity & Access",
        technologies: ["Microsoft Entra ID", "Okta", "Google Workspace", "Azure AD Connect"],
      },
      {
        groupName: "Security & Patching",
        technologies: ["SentinelOne EDR", "CrowdStrike Falcon", "BitLocker", "FileVault", "NinjaOne"],
      },
      {
        groupName: "Collaboration & Tools",
        technologies: ["Microsoft 365", "Microsoft Teams", "Slack Enterprise", "Cisco Meraki"],
      },
    ],

    // Benefits
    benefits: [
      {
        metric: "< 15 min",
        label: "P1 Incident Triage",
        description:
          "Direct connection to senior engineers for critical outages backed by contractual financial service credits.",
        classification: "contractual",
      },
      {
        metric: "99.99%",
        label: "Target Availability",
        description:
          "Continuous health telemetry that remediates software glitches before staff notice.",
        classification: "contractual",
      },
      {
        metric: "100%",
        label: "Client Sovereignty",
        description:
          "You retain root ownership of all hardware, cloud licenses, and directories with zero vendor lock-in.",
        classification: "operational",
      },
      {
        metric: "24/7/365",
        label: "Follow-The-Sun SRE",
        description:
          "Seamless global shifts across London, USA, and India with zero overnight coverage gaps.",
        classification: "operational",
      },
    ],

    // Industries
    industries: [
      {
        name: "Financial Services & FinTech",
        slug: "financial-services",
        description:
          "High-security workstation baselines, BitLocker encryption, audit logging, and Cyber Essentials regulatory alignment.",
        complianceTags: ["FCA Aligned", "Cyber Essentials", "ISO 27001"],
        iconType: "finance",
      },
      {
        name: "Healthcare & Life Sciences",
        slug: "healthcare",
        description:
          "Strict patient data privacy, secure clinic endpoints, encrypted storage, and robust NHS/HIPAA governance.",
        complianceTags: ["Data Privacy", "HIPAA Aligned", "GDPR"],
        iconType: "healthcare",
      },
      {
        name: "Legal & Professional Services",
        slug: "professional-services",
        description:
          "Uninterrupted document workflows, client data confidentiality, and round-the-clock partner assistance.",
        complianceTags: ["Confidentiality", "Zero-Downtime", "24/7 Dispatch"],
        iconType: "legal",
      },
      {
        name: "High-Growth Tech & SaaS",
        slug: "technology-software",
        description:
          "Zero-touch global laptop delivery for remote international hires, automated MDM provisioning, and Google/M365 SSO.",
        complianceTags: ["Zero-Touch MDM", "Automated SSO", "Fast Scaling"],
        iconType: "tech",
      },
    ],

    // Case study (P0 Content Governance compliant: marked representative, no unauthorized quote)
    caseStudy: {
      type: "representative",
      industry: "Global Fintech & Wealth Management",
      clientProfile: "Representative Operational Blueprint (250 Global Workstations across London & New York)",
      challenge:
        "The organization was struggling with slow, inconsistent laptop setups taking up to 7 days per new hire, unpatched remote workstations, and an unresponsive ticketing helpdesk that caused frequent executive downtime.",
      solution:
        "Devopstrio deployed standardized Microsoft Intune and Apple Business Manager MDM, enforced Entra ID single sign-on with Conditional Access, and embedded our 24/7 follow-the-sun helpdesk directly into the organization's internal Slack channels.",
      outcomes: [
        {
          stat: "< 15 Min",
          label: "P1 critical incident triage target under signed enterprise SLA terms",
        },
        {
          stat: "Zero-Touch",
          label: "Laptops ship directly to new hire doorsteps, auto-configuring on first login",
        },
        {
          stat: "100%",
          label: "Workstation compliance with full-disk encryption and automated security patching",
        },
      ],
      authorizationVerified: false,
    },

    // FAQs
    faqs: [
      {
        question: "How does Devopstrio manage our hardware and devices?",
        answer:
          "We deploy cloud-based mobile device management (MDM) using Microsoft Intune for Windows and Jamf Pro for macOS. This allows us to securely configure laptops before they reach employees, enforce full-disk encryption (BitLocker/FileVault), and remotely wipe compromised or stolen hardware.",
      },
      {
        question: "Can our staff contact IT support outside UK business hours?",
        answer:
          "Yes. Devopstrio operates genuine 24/7/365 follow-the-sun global operations centers in London, the USA, and India. Your employees receive immediate assistance regardless of time zone or weekend hours.",
      },
      {
        question: "What response time is contractually guaranteed?",
        answer:
          "Our enterprise SLA guarantees under 15-minute response for P1 critical incidents under signed agreement terms. Routine service requests are managed under strict, transparent tier targets backed by contractual financial service credits.",
      },
      {
        question: "How are new employees onboarded with laptops and access?",
        answer:
          "We configure Windows Autopilot and Apple Business Manager. New laptops ship directly from distributors to employee doorsteps. Upon first login with their corporate credentials, all approved applications, security policies, and email accounts install automatically in minutes.",
      },
      {
        question: "Do you support Bring Your Own Device (BYOD) and mobile phones?",
        answer:
          "Yes. We configure Mobile Application Management (MAM) policies in Microsoft Intune, protecting corporate email, Teams, and documents inside an encrypted sandbox without tracking personal photos or personal apps.",
      },
      {
        question: "Do you replace our internal IT team or work alongside them?",
        answer:
          "We operate both models: as a fully outsourced IT department for growing businesses without internal staff, or as a co-managed partner supporting your internal IT director with 24/7 NOC monitoring, escalation engineering, and vacation coverage.",
      },
    ],

    // Conversion
    finalCta: {
      heading: "Ready to Modernize Your Workplace with Managed IT Services?",
      description:
        "Schedule an obligation-free 30-minute architecture review with our London-based principal engineers or request a comprehensive IT fleet audit.",
      primaryLabel: "Request Free IT Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Schedule 30-Min Architecture Discovery",
      secondaryHref: "/request-consultation",
    },

    // Base catalogue fields
    businessChallenges: [
      "Frequent device crashes, slow networks, and recurring employee downtime.",
      "High cost and friction of hiring, retaining, and managing an internal IT department.",
      "Fragmented software licenses, unpatched laptops, and inconsistent security practices.",
      "Slow, unresponsive helpdesks leaving critical business requests unresolved for days.",
    ],
    devopstrioSolution:
      "Devopstrio delivers an all-inclusive managed IT partnership. We standardize your workstation fleet, implement continuous health monitoring, automate routine security patching, and provide an ultra-responsive helpdesk with an average response time of under 15 minutes.",
    scopeOfServices: [
      {
        title: "24/7 Helpdesk & End-User Support",
        description: "Direct access to certified technical engineers via phone, email, and live portal for instant resolution.",
      },
      {
        title: "Endpoint & Device Management",
        description: "Zero-touch provisioning, Microsoft Intune MDM, automated software deployment, and remote wiping.",
      },
      {
        title: "Network & Wi-Fi Operations",
        description: "Monitoring of switches, routers, SD-WAN, and business broadband with automated failover.",
      },
      {
        title: "Identity & Access Governance",
        description: "Centrally managed user directory (Microsoft Entra ID / Okta), Multi-Factor Authentication (MFA), and single sign-on.",
      },
      {
        title: "Security & Patching Automation",
        description: "Silent, out-of-hours OS and third-party application updates to eliminate zero-day vulnerabilities.",
      },
      {
        title: "vCIO Technology Roadmap",
        description: "Quarterly business reviews, IT budgeting, lifecycle planning, and strategic technology consulting.",
      },
    ],
    keyCapabilities: [
      "L1-L3 Dedicated Helpdesk Engineers",
      "Automated Windows & macOS MDM",
      "Microsoft 365 Enterprise Security",
      "Quarterly IT Strategy & Audit Reviews",
      "Transparent Real-time Ticketing Dashboard",
      "Guaranteed Financial Backed SLAs",
    ],
    technologies: [
      "Microsoft 365",
      "Microsoft Intune",
      "Microsoft Entra ID",
      "Jamf Pro",
      "Cisco Meraki",
      "NinjaOne",
      "SentinelOne",
    ],
    businessBenefits: [
      { metric: "< 15 min", label: "P1 Incident Triage", description: "Direct connection to senior engineers for critical outages backed by contractual financial service credits." },
      { metric: "99.99%", label: "Platform SLA Uptime", description: "Continuous health telemetry that remediates software glitches before staff notice." },
      { metric: "100%", label: "Client Sovereignty", description: "You retain root ownership of all hardware, cloud licenses, and directories with zero vendor lock-in." },
    ],
  },
  {
    id: "it-support-services",
    slug: "it-support-services",
    title: "IT Support Services",
    category: "it-management",
    badge: "24/7 Rapid Helpdesk",
    iconName: "Headphones",
    shortDescription:
      "Rapid-response multi-tier IT support, helpdesk ticketing, remote desktop troubleshooting, and scheduled onsite dispatch.",
    heroHeadline: "Responsive IT Support Services Backed by Strict SLAs",
    heroSubheadline:
      "Fast, dependable technical assistance for your workforce. Solve computer glitches, software errors, and network issues with dedicated certified technicians.",
    businessChallenges: [
      "Frustrated staff waiting hours or days for internal tickets to be addressed.",
      "Lost productivity and missed deadlines due to recurring software errors.",
      "Lack of after-hours emergency support for overseas or remote employees.",
      "Difficulty managing hybrid workforce hardware scattered across multiple cities.",
    ],
    devopstrioSolution:
      "Our multi-tiered IT support provides immediate access to live engineers via phone, chat, email, and portal. With structured P1 to P4 priority queues and verified escalation trees, we resolve 85%+ of tickets on first contact.",
    scopeOfServices: [
      { title: "Tier 1 to Tier 3 Helpdesk", description: "Comprehensive user assistance for operating systems, Office suites, VPNs, and peripheral hardware." },
      { title: "Rapid Remote Troubleshooting", description: "Encrypted remote-screen sharing sessions to diagnose and resolve errors on the spot." },
      { title: "Scheduled & Emergency Onsite Dispatch", description: "Field engineers available across Greater London and regional hubs for hands-on repairs." },
      { title: "VIP Executive Support", description: "Dedicated priority routing and white-glove assistance for C-suite leaders and urgent business operations." },
    ],
    keyCapabilities: ["Under 2-Minute Phone Pickup", "85%+ First-Contact Resolution", "24/7/365 On-Call Coverage", "Encrypted Remote Access"],
    technologies: ["TeamViewer Tensor", "NinjaOne", "Zendesk", "Microsoft 365", "Apple Business Manager"],
    businessBenefits: [
      { metric: "< 2m", label: "Phone Response", description: "Direct connection to a human technician without endless automated menus." },
      { metric: "85%+", label: "First Contact Fix", description: "Most common desktop and software issues resolved immediately." },
      { metric: "99.4%", label: "User CSAT Score", description: "Exceptional user satisfaction reported across thousands of tickets." },
    ],
    slaTier: "IT Support SLA - P1 < 15m",
    faqs: [
      { question: "How do employees submit support requests?", answer: "Users can call our dedicated support phone line, send an email to our helpdesk, or click our desktop tray icon to open a secure chat session." },
    ],
  },
  {
    id: "outsourced-it-support",
    slug: "outsourced-it-support",
    title: "Outsourced IT Support",
    category: "it-management",
    badge: "Full Department Replacement",
    iconName: "Users",
    shortDescription:
      "Complete outsourced technology department including helpdesk, infrastructure administration, cybersecurity, and vCIO leadership.",
    heroHeadline: "Complete Outsourced IT Department for Ambitious Companies",
    heroSubheadline:
      "Gain the capabilities of an enterprise IT director, security officer, and technical team for a fraction of the cost of in-house hiring.",
    businessChallenges: [
      "Prohibitive costs of hiring full-time IT managers, network engineers, and security analysts.",
      "Operational vulnerability when a single in-house IT employee takes leave or resigns.",
      "Lack of executive strategic technology planning, leading to reactive patchwork fixes.",
    ],
    devopstrioSolution:
      "Devopstrio acts as your full outsourced technology wing. You receive a dedicated Virtual CIO (vCIO) for strategy and budgeting, an assigned technical account manager, and access to our entire global pool of certified specialists.",
    scopeOfServices: [
      { title: "Strategic vCIO Technology Leadership", description: "Annual IT budgeting, digital transformation roadmaps, and software vendor governance." },
      { title: "End-to-End User & Workplace Care", description: "Complete onboarding, ongoing helpdesk, hardware procurement, and deprovisioning." },
      { title: "Infrastructure & Cloud Stewardship", description: "Proactive server maintenance, multi-cloud management, and automated immutable backups." },
    ],
    keyCapabilities: ["Dedicated Virtual CIO", "Predictable Flat Monthly Retainer", "Zero Staff Turnover Risk", "Annual Technology Roadmaps"],
    technologies: ["Microsoft 365", "Azure", "AWS", "SentinelOne", "Cisco Meraki"],
    businessBenefits: [
      { metric: "60%", label: "Cost Savings vs Internal Team", description: "Enterprise capability without the salaries, benefits, and training overhead." },
      { metric: "100%", label: "Operational Continuity", description: "Never leave your business exposed when staff are sick or on vacation." },
      { metric: "Strategic", label: "Quarterly vCIO Reviews", description: "Align technology investments directly with business growth goals." },
    ],
    slaTier: "Full Outsourced SLA - P1 < 15m",
    faqs: [
      { question: "Can we transition from our current local IT provider easily?", answer: "Yes. Our team manages the entire transition seamlessly, auditing your documentation, resetting master credentials securely, and communicating clearly with your staff." },
    ],
  },
  {
    id: "managed-cloud",
    slug: "managed-cloud",
    title: "Managed Cloud Services",
    category: "cloud",
    badge: "Multi-Cloud MSP",
    iconName: "Cloud",
    shortDescription:
      "Unified multi-cloud operations across Microsoft Azure, Amazon Web Services, and Google Cloud with 24/7 telemetry and FinOps governance.",
    heroHeadline: "Unified Multi-Cloud Managed Services",
    heroSubheadline:
      "Eliminate multi-cloud complexity. Devopstrio standardizes your cloud infrastructure, guarantees 99.99% uptime, and continuously slashes unnecessary cloud spend.",
    businessChallenges: [
      "Sprawling cloud environments spanning multiple providers without unified governance.",
      "Unpredictable, spiraling monthly cloud bills and difficult cost attribution.",
      "Inconsistent security policies and access controls across cloud vendors.",
    ],
    devopstrioSolution:
      "We unify your cloud footprint into a single governed operational framework. We deploy consistent Infrastructure as Code templates, centralize log telemetry and security monitoring, and enforce rigorous FinOps waste elimination.",
    scopeOfServices: [
      { title: "Multi-Cloud Operations & 24/7 Telemetry", description: "Single pane of glass monitoring across AWS, Azure, and GCP resources." },
      { title: "Cloud Security Posture Management (CSPM)", description: "Automated compliance checks against CIS benchmarks, ISO 27001, and SOC2." },
      { title: "FinOps & Continuous Invoice Optimization", description: "Automated compute rightsizing, storage tiering, and reservation management." },
    ],
    keyCapabilities: ["AWS, Azure & GCP Certified", "Terraform Multi-Cloud Automation", "Continuous FinOps Auditing", "Unified Telemetry Dashboard"],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Terraform", "Datadog", "Kubernetes"],
    businessBenefits: [
      { metric: "35%+", label: "Average Cloud Savings", description: "Continuous FinOps waste elimination and commitment modeling." },
      { metric: "99.99%", label: "Multi-Cloud Uptime", description: "Resilient cross-zone architectures with automated failovers." },
      { metric: "Single", label: "Unified Operating Model", description: "Consistent governance across all cloud providers." },
    ],
    slaTier: "Multi-Cloud Enterprise - P1 < 15m",
    faqs: [
      { question: "Can Devopstrio manage hybrid on-premise and cloud setups?", answer: "Yes. We operate hybrid architectures using Azure Arc, AWS Direct Connect, and secure SD-WAN tunnels connecting your offices to the cloud." },
    ],
  },
  {
    id: "azure-managed-services",
    slug: "azure-managed-services",
    title: "Microsoft Azure Managed Services",
    category: "cloud",
    badge: "Microsoft Solutions Partner",
    iconName: "Cloud",
    shortDescription:
      "Certified Azure cloud management, infrastructure architecture, 24/7 telemetry monitoring, automated backups, and FinOps cost optimization.",
    heroHeadline: "Enterprise Microsoft Azure Managed Cloud Services",
    heroSubheadline:
      "Maximize the performance, security, and cost efficiency of your Microsoft Azure estate with certified cloud architects and 24/7 dedicated SRE operations.",
    businessChallenges: [
      "Runaway monthly Azure bills caused by over-provisioned VMs and unoptimized storage tiers.",
      "Complex cloud architectures prone to configuration drift and unexpected downtime.",
      "Skills shortage in certified Azure infrastructure engineers, DevOps, and cloud security experts.",
      "Struggles aligning Azure configurations with compliance standards like ISO 27001 or PCI-DSS.",
    ],
    devopstrioSolution:
      "As an accredited Microsoft partner, Devopstrio handles your complete Azure lifecycle. We implement automated Infrastructure as Code (Bicep/Terraform), continuous monitoring via Azure Monitor & Sentinel, automated backup failovers, and aggressive FinOps rightsizing.",
    scopeOfServices: [
      { title: "24/7 Azure Telemetry & Incident Response", description: "Real-time health tracking across VMs, Azure App Services, AKS clusters, and Azure SQL databases." },
      { title: "Azure FinOps & Continuous Cost Reduction", description: "Rightsizing compute, eliminating orphan disks, and managing Azure Reserved Instances & Savings Plans." },
      { title: "Azure Kubernetes Service (AKS) Operations", description: "Cluster upgrades, auto-scaling configuration, ingress security, and zero-downtime rolling deploys." },
      { title: "Cloud Security Posture Management (CSPM)", description: "Microsoft Defender for Cloud policy enforcement, vulnerability tracking, and Zero-Trust access." },
      { title: "Disaster Recovery & Backup Automation", description: "Azure Site Recovery (ASR) orchestration and immutable Azure Backup vaults with sub-hour RTO." },
      { title: "Azure DevOps & CI/CD Pipelines", description: "Automated deployment pipelines, artifact management, and infrastructure release governance." },
    ],
    keyCapabilities: ["Certified Azure Solutions Architects", "Azure Lighthouse Delegated Administration", "Automated Infrastructure as Code (IaC)", "Continuous FinOps Monthly Waste Audits", "Microsoft Defender Security Hardening", "24/7 SRE Monitoring & Alert Correlation"],
    technologies: ["Microsoft Azure", "Azure Kubernetes Service (AKS)", "Azure DevOps", "Azure Monitor", "Microsoft Sentinel", "Terraform", "Bicep"],
    businessBenefits: [
      { metric: "30-45%", label: "Cloud Cost Savings", description: "Continuous FinOps rightsizing and reservation governance." },
      { metric: "99.99%", label: "Availability Target", description: "Resilient multi-zone architectures with automated failover." },
      { metric: "100%", label: "IaC Consistency", description: "Zero manual configuration drift across development and prod." },
    ],
    slaTier: "Mission Critical Cloud - P1 < 15 min",
    faqs: [
      { question: "Do we keep ownership of our Azure subscription and billing?", answer: "Yes, absolutely. You retain direct ownership of your Azure tenant and billing. We connect securely through Azure Lighthouse or delegated Azure RBAC roles with least privilege." },
      { question: "How do you achieve 30%+ savings on Azure spend?", answer: "We perform an in-depth FinOps audit to identify idle resources, rightsize oversized instances, convert on-demand compute to Azure Savings Plans, and automate shut-down schedules for non-production environments." },
    ],
  },
  {
    id: "aws-managed-services",
    slug: "aws-managed-services",
    title: "AWS Managed Services",
    category: "cloud",
    badge: "AWS Certified Operations",
    iconName: "Server",
    shortDescription:
      "Full-lifecycle Amazon Web Services infrastructure management, EKS container operations, serverless tuning, and 24/7 infrastructure observability.",
    heroHeadline: "High-Availability AWS Managed Services & Cloud Operations",
    heroSubheadline:
      "Run your AWS workloads on resilient, auto-scaling, and secure architecture designed and monitored around the clock by AWS certified cloud engineers.",
    businessChallenges: [
      "Complex AWS environments scaling out of control with rising operational overhead.",
      "Lack of in-house expertise in AWS containerization (EKS/ECS) and serverless architectures.",
      "Frequent alarms in AWS CloudWatch that cause alarm fatigue without actionable insight.",
      "Risk of data loss or prolonged recovery time during unexpected regional disruptions.",
    ],
    devopstrioSolution:
      "Devopstrio manages your AWS environment as code. We apply AWS Well-Architected Framework principles, configure auto-scaling groups, monitor real-time health through integrated Datadog/CloudWatch telemetry, and conduct rigorous multi-region disaster recovery drills.",
    scopeOfServices: [
      { title: "24/7 AWS Cloud Operations & Alert Triage", description: "Continuous monitoring of EC2, EKS, RDS, S3, and Lambda with instant human engineer intervention." },
      { title: "Amazon EKS & Container Orchestration", description: "Production Kubernetes cluster maintenance, node group upgrades, and automated pod autoscaling." },
      { title: "AWS Security & IAM Hardening", description: "AWS Organizations, GuardDuty threat detection, IAM least privilege, and AWS KMS encryption." },
      { title: "Database Performance & RDS DBA", description: "Aurora and RDS Multi-AZ failover, read replica optimization, and automated snapshot retention." },
      { title: "AWS FinOps & Cost Optimization", description: "Savings Plans management, Graviton CPU migration, and automated cold storage tiering." },
      { title: "Automated Backup & Disaster Recovery", description: "AWS Backup policies, cross-region replication, and verified recovery procedures." },
    ],
    keyCapabilities: ["AWS Certified Solutions Architects & DevOps Pros", "Well-Architected Review (WAR) Audits", "Terraform / OpenTofu Infrastructure Automation", "Amazon GuardDuty & Security Hub Compliance", "Graviton Architecture Migration Services", "24/7/365 Dedicated Cloud Incident Response"],
    technologies: ["AWS", "Amazon EKS", "Amazon RDS", "AWS Lambda", "AWS CloudWatch", "Terraform", "Datadog"],
    businessBenefits: [
      { metric: "99.99%", label: "Uptime SLA", description: "Multi-AZ redundant architectures with zero single points of failure." },
      { metric: "40%", label: "Faster Deployments", description: "Standardized CI/CD pipelines deploying directly to AWS EKS." },
      { metric: "25-40%", label: "Cost Savings", description: "Graviton migration, rightsizing, and Savings Plans management." },
    ],
    slaTier: "AWS Enterprise - P1 < 15 min",
    faqs: [
      { question: "Can you help us migrate our legacy workloads into AWS?", answer: "Yes, we specialize in both lift-and-shift migrations and modernizing workloads into containerized EKS or serverless architectures with zero business disruption." },
    ],
  },
  {
    id: "google-cloud-managed-services",
    slug: "google-cloud-managed-services",
    title: "Google Cloud Managed Services",
    category: "cloud",
    badge: "GCP Cloud Partner",
    iconName: "Cloud",
    shortDescription:
      "Enterprise Google Cloud Platform management, Google Kubernetes Engine (GKE) clusters, BigQuery infrastructure, and Vertex AI operational scaling.",
    heroHeadline: "Scalable Google Cloud Platform Managed Services",
    heroSubheadline:
      "Harness the power of Google Cloud's data analytics, GKE container platform, and AI capabilities backed by certified GCP operations engineers.",
    businessChallenges: [
      "Operational overhead of maintaining high-throughput GKE Kubernetes clusters.",
      "Runaway BigQuery analysis costs and inefficient data warehouse query execution.",
      "Managing complex VPC network peering and multi-region service latency.",
    ],
    devopstrioSolution:
      "Devopstrio manages your complete GCP infrastructure. We configure GKE Autopilot clusters for cost-effective scaling, optimize BigQuery slot reservations and partitioning, and enforce Google Cloud IAM security policies.",
    scopeOfServices: [
      { title: "Google Kubernetes Engine (GKE) Management", description: "Automated cluster node upgrades, Workload Identity security, and ingress optimization." },
      { title: "BigQuery & Data Lakehouse Operations", description: "Partitioning, clustering, reservation management, and automated ETL pipeline monitoring." },
      { title: "GCP FinOps & Resource Optimization", description: "Committed Use Discounts (CUDs), custom machine type sizing, and idle resource removal." },
    ],
    keyCapabilities: ["GCP Certified Professional Cloud Architects", "GKE Production Container Operations", "BigQuery Slot & Cost Optimization", "Google Cloud IAM & VPC Security"],
    technologies: ["Google Cloud", "GKE", "BigQuery", "Cloud Run", "Terraform", "Datadog"],
    businessBenefits: [
      { metric: "99.99%", label: "GKE Reliability", description: "Resilient multi-zone cluster architecture with zero-downtime rollouts." },
      { metric: "30%", label: "BigQuery Cost Reduction", description: "Optimized slot reservations and automated partition cleaning." },
    ],
    slaTier: "GCP Enterprise - P1 < 15m",
    faqs: [
      { question: "How do you secure Google Cloud access?", answer: "We implement Google Cloud BeyondCorp Zero-Trust access, Google Cloud Armor WAF protection, and strict Workload Identity Federation." },
    ],
  },
  {
    id: "microsoft-365-management",
    slug: "microsoft-365-management",
    title: "Microsoft 365 Management & Security",
    category: "cloud",
    badge: "M365 Modern Work Partner",
    iconName: "MonitorCheck",
    shortDescription:
      "Comprehensive Microsoft 365 administration, Exchange Online, SharePoint, Teams governance, Intune MDM, and Microsoft Entra ID Zero-Trust security.",
    heroHeadline: "Complete Microsoft 365 Administration & Enterprise Security",
    heroSubheadline:
      "Unlock the full power of Microsoft 365. Protect business emails against phishing, manage mobile devices with Intune, and maintain seamless collaboration.",
    businessChallenges: [
      "Frequent phishing and business email compromise (BEC) attacks targeting employee inboxes.",
      "Unmanaged mobile devices accessing corporate SharePoint files without encryption.",
      "Sprawling, unorganized Teams channels and messy SharePoint permission structures.",
    ],
    devopstrioSolution:
      "Devopstrio hardens and manages your entire Microsoft 365 tenant. We configure Microsoft Defender for Office 365 anti-phishing, enforce Intune compliance policies on all phones and laptops, and provide rapid daily user administration.",
    scopeOfServices: [
      { title: "Exchange Online & Email Security", description: "DKIM, DMARC, SPF record enforcement, anti-spoofing filters, and safe attachment sandboxing." },
      { title: "Microsoft Intune Device Management", description: "Automated Windows and macOS configuration, conditional access, and remote device wiping." },
      { title: "Microsoft Entra ID (Azure AD) Security", description: "Conditional access rules, passwordless MFA, and automated self-service password reset." },
      { title: "SharePoint & Teams Governance", description: "Structured access rights, external sharing policies, and automated retention schedules." },
    ],
    keyCapabilities: ["Microsoft Solutions Partner Certified", "DMARC & Anti-Phishing Hardening", "Intune MDM & MAM Policies", "Daily User & License Governance"],
    technologies: ["Microsoft 365", "Microsoft Intune", "Microsoft Entra ID", "Exchange Online", "SharePoint", "Defender for Office 365"],
    businessBenefits: [
      { metric: "99.9%", label: "Phishing Prevention", description: "Advanced email sandboxing and automated malicious link rewrites." },
      { metric: "100%", label: "Encrypted Hardware", description: "Intune BitLocker & FileVault compliance enforced on all devices." },
    ],
    slaTier: "M365 Support - P1 < 15m",
    faqs: [
      { question: "Can you help us migrate from Google Workspace to Microsoft 365?", answer: "Yes. We have executed hundreds of seamless mailbox, calendar, contacts, and drive migrations with zero message loss or downtime." },
    ],
  },
  {
    id: "managed-finops",
    slug: "managed-finops",
    title: "Managed FinOps & Cloud Cost Optimization",
    category: "cloud",
    badge: "Save 30-45% Cloud Spend",
    iconName: "TrendingDown",
    shortDescription:
      "Continuous cloud cost optimization, waste elimination, automated rightsizing, and reservation governance across AWS, Azure, and Google Cloud.",
    heroHeadline: "Slash Cloud Invoices by 30% to 45% with Managed FinOps",
    heroSubheadline:
      "Stop leaking budget on idle cloud infrastructure. Devopstrio combines FinOps certified practitioners with automated tooling to maximize cloud efficiency.",
    businessChallenges: [
      "Monthly cloud bills growing much faster than actual business revenue.",
      "Lack of visibility into which teams or microservices are driving cloud cost surges.",
      "Over-provisioned virtual machines and unmanaged storage snapshots accumulating silently.",
    ],
    devopstrioSolution:
      "Our continuous FinOps service audits your cloud billing daily. We implement automated tag-based cost allocation, downsize idle compute, automate non-prod environment shutdowns, and negotiate optimal Reserved Instances and Savings Plans.",
    scopeOfServices: [
      { title: "Continuous Rightsizing & Waste Elimination", description: "Automated detection of oversized compute, unattached EBS volumes, and old snapshots." },
      { title: "Commitment & Reservation Management", description: "Expert modeling of 1-year and 3-year Savings Plans and Reserved Instances for maximum discounts." },
      { title: "Architectural Modernization Recommendations", description: "Migrating standard x86 compute to AWS Graviton or Azure ARM chips for 20%+ performance-per-dollar gains." },
      { title: "Monthly Executive FinOps Reporting", description: "Clear department-by-department cost breakdown with verified ROI tracking." },
    ],
    keyCapabilities: ["FinOps Certified Practitioners", "Automated Non-Prod Nightly Schedules", "Multi-Cloud Cost Telemetry", "Graviton & Spot Instance Optimization"],
    technologies: ["AWS Cost Explorer", "Azure Cost Management", "Kubecost", "Datadog FinOps", "Terraform"],
    businessBenefits: [
      { metric: "35%+", label: "Average Bill Reduction", description: "Proven across tens of millions in managed cloud infrastructure." },
      { metric: "100%", label: "Cost Transparency", description: "Exact visibility into cost per customer, feature, or department." },
    ],
    slaTier: "FinOps Optimization - Monthly Audits",
    faqs: [
      { question: "Does FinOps optimization require system downtime?", answer: "No. Rightsizing and reservation conversions are executed during scheduled maintenance windows or online without disrupting end users." },
    ],
  },
  {
    id: "managed-devops",
    slug: "managed-devops",
    title: "Managed DevOps & Platform Engineering",
    category: "devops",
    badge: "Flagship Engineering",
    iconName: "GitMerge",
    shortDescription:
      "End-to-end GitOps workflows, automated CI/CD release pipelines, Kubernetes cluster administration, and infrastructure as code management.",
    heroHeadline: "Accelerate Software Releases with Managed DevOps Services",
    heroSubheadline:
      "Transform your development lifecycle with automated delivery pipelines, resilient container platforms, and embedded platform engineering that frees your developers to code.",
    businessChallenges: [
      "Slow, manual, and error-prone deployment processes causing frequent rollback panics.",
      "Developers bogged down by complex infrastructure tasks instead of shipping features.",
      "Unstable test, staging, and production environments that fail to mirror one another.",
      "Lack of automated security scanning (DevSecOps) leading to vulnerabilities reaching production.",
    ],
    devopstrioSolution:
      "Devopstrio builds and manages an internal developer platform for your team. We automate everything from code commit to production release using GitOps (ArgoCD), enforce automated unit and security tests in CI/CD, and provision standardized environments on demand.",
    scopeOfServices: [
      { title: "Automated CI/CD Pipeline Management", description: "Design and continuous tuning of GitHub Actions, GitLab CI, and Azure DevOps workflows." },
      { title: "Kubernetes & Container Orchestration", description: "Fleet management of production Kubernetes clusters with zero-downtime blue/green deployments." },
      { title: "Infrastructure as Code (IaC) Management", description: "100% codified cloud infrastructure managed in Git via Terraform, OpenTofu, or Pulumi." },
      { title: "DevSecOps & Automated Code Scanning", description: "Static code analysis (SAST), software composition analysis (SCA), and container image vulnerability gates." },
      { title: "Developer Self-Service Tooling", description: "Ephemeral staging environments, automated database branching, and developer portal workflows." },
      { title: "Continuous Observability & Monitoring", description: "Distributed tracing, real-time metrics, log aggregation, and automated error budget alerts." },
    ],
    keyCapabilities: ["GitOps Deployment Workflows with ArgoCD", "Automated Blue/Green & Canary Rollouts", "Terraform Registry & Module Governance", "Embedded DevSecOps Security Checks", "Zero-Downtime Deployment Guarantee", "24/7 Production Release Support"],
    technologies: ["Kubernetes", "Docker", "GitHub Actions", "GitLab CI", "Terraform", "ArgoCD", "Prometheus", "Grafana"],
    businessBenefits: [
      { metric: "10x", label: "Faster Release Cadence", description: "Move from monthly stressful deployments to daily safe releases." },
      { metric: "85%", label: "Fewer Deployment Failures", description: "Automated pre-flight testing and immutable infrastructure." },
      { metric: "100%", label: "Environment Parity", description: "Staging and production generated identically from code." },
    ],
    slaTier: "DevOps Operations - P1 < 15 min",
    faqs: [
      { question: "How does Managed DevOps work with our internal software developers?", answer: "We act as your dedicated Platform Engineering and DevOps team. We build the self-service tooling, pipelines, and infrastructure so your developers simply push code and let our automated pipelines handle the rest." },
    ],
  },
  {
    id: "kubernetes-management",
    slug: "kubernetes-management",
    title: "Kubernetes Management Services",
    category: "devops",
    badge: "Cloud-Native Container Ops",
    iconName: "Boxes",
    shortDescription:
      "Production Kubernetes cluster provisioning, security hardening, automated pod autoscaling, ingress configuration, and zero-downtime version upgrades.",
    heroHeadline: "Enterprise Managed Kubernetes (AKS, EKS & GKE)",
    heroSubheadline:
      "Run your microservices on production-hardened Kubernetes clusters designed, secured, and operated 24/7 by certified Kubernetes administrators (CKA).",
    businessChallenges: [
      "Severe operational complexity and steep learning curve of running Kubernetes in production.",
      "Risk of cluster outages during major version upgrades and API deprecation cycles.",
      "Difficulty configuring horizontal pod autoscaling (HPA) and cluster autoscaling correctly.",
    ],
    devopstrioSolution:
      "We provide end-to-end Kubernetes lifecycle management. We architect multi-tenant clusters, configure automated GitOps synchronization, manage safe zero-downtime control-plane and node upgrades, and monitor container health around the clock.",
    scopeOfServices: [
      { title: "Cluster Upgrades & Version Lifecycle", description: "Safe, tested canary node pool upgrades with zero interruption to active user traffic." },
      { title: "Automated Pod & Cluster Scaling", description: "Horizontal Pod Autoscaler (HPA) and Karpenter/Cluster Autoscaler tuning for instant responsiveness." },
      { title: "Kubernetes Security & Hardening", description: "Network policies, Pod Security Standards (PSS), RBAC least privilege, and Falco runtime threat defense." },
      { title: "Ingress & Service Mesh Operations", description: "Cert-manager TLS automation, NGINX Ingress, and Istio/Linkerd service mesh traffic shaping." },
    ],
    keyCapabilities: ["Certified Kubernetes Administrators (CKA)", "Zero-Downtime Cluster Upgrades", "Karpenter Auto-Scaling Tuning", "GitOps Synchronized Infrastructure"],
    technologies: ["Kubernetes", "Amazon EKS", "Azure AKS", "Google GKE", "Helm", "ArgoCD", "Cilium"],
    businessBenefits: [
      { metric: "99.99%", label: "Cluster Uptime", description: "Multi-AZ high availability with self-healing pod controllers." },
      { metric: "Zero", label: "Upgrade Downtime", description: "Rolling cordon-and-drain node migrations tested in staging first." },
    ],
    slaTier: "Kubernetes Ops - P1 < 15m",
    faqs: [
      { question: "Do you support self-hosted Kubernetes on bare-metal or VMs?", answer: "Yes, we support both managed cloud Kubernetes (EKS, AKS, GKE) and on-premise clusters using kubeadm, RKE2, and k3s." },
    ],
  },
  {
    id: "cicd-pipeline-management",
    slug: "cicd-pipeline-management",
    title: "CI/CD Pipeline Management",
    category: "devops",
    badge: "Continuous Delivery",
    iconName: "GitBranch",
    shortDescription:
      "Automated build, test, and deployment pipeline management, container image caching, artifact governance, and deployment gating.",
    heroHeadline: "Automated CI/CD Pipeline Management & Continuous Delivery",
    heroSubheadline:
      "Ship software faster, safer, and with complete confidence. Devopstrio designs and maintains automated CI/CD workflows that turn code commits into production value.",
    businessChallenges: [
      "Slow, sluggish build times wasting hours of engineering team productivity each week.",
      "Broken builds blocking releases due to brittle configuration and flaky tests.",
      "Lack of automated security scanning before containers are pushed to production registries.",
    ],
    devopstrioSolution:
      "We design lightning-fast CI/CD pipelines using GitHub Actions, GitLab CI, and Azure DevOps. We optimize Docker layer caching, parallelize automated test runners, integrate DevSecOps vulnerability gates, and establish blue/green deployment safety.",
    scopeOfServices: [
      { title: "Pipeline Optimization & Caching", description: "Docker buildx caching, dependency caching, and parallelized test execution to slash build times." },
      { title: "Automated Security & Quality Gates", description: "SonarQube static analysis, Trivy container scanning, and Dependabot automated dependency patching." },
      { title: "Release Governance & Rollback Automation", description: "Canary releases, blue/green traffic switching, and automated rollback triggers upon error spikes." },
    ],
    keyCapabilities: ["Sub-10 Minute Build Pipelines", "Automated Image Security Scanning", "Blue/Green Deployment Automation", "Self-Hosted Runner Fleet Scaling"],
    technologies: ["GitHub Actions", "GitLab CI", "Azure DevOps Pipelines", "Docker", "Trivy", "SonarQube"],
    businessBenefits: [
      { metric: "75%", label: "Faster Build Times", description: "Aggressive multi-stage layer caching and runner parallelization." },
      { metric: "100%", label: "Automated Rollbacks", description: "Automatic traffic reversion if error budgets are breached." },
    ],
    slaTier: "CI/CD Support - Same Day Fixes",
    faqs: [
      { question: "Can we use our existing GitHub or GitLab repositories?", answer: "Yes. We plug directly into your current Git provider and optimize your existing workflow without requiring codebase restructuring." },
    ],
  },
  {
    id: "infrastructure-as-code",
    slug: "infrastructure-as-code",
    title: "Infrastructure as Code (IaC) Management",
    category: "devops",
    badge: "Codified Operations",
    iconName: "Terminal",
    shortDescription:
      "Version-controlled infrastructure provisioning with Terraform, OpenTofu, Ansible, and Bicep, eliminating manual configuration drift.",
    heroHeadline: "Infrastructure as Code (IaC) Architecture & Automation",
    heroSubheadline:
      "Treat your servers, networks, and cloud policies like software code. Version-controlled, peer-reviewed, and automated infrastructure provisioning.",
    businessChallenges: [
      "Manual changes in cloud consoles leading to catastrophic untracked configuration drift.",
      "Inability to recreate environments quickly during regional cloud outages or testing.",
      "Lack of peer review and audit trails for infrastructure modifications.",
    ],
    devopstrioSolution:
      "Devopstrio codifies 100% of your cloud assets using modular, reusable Terraform / OpenTofu and Ansible repositories. All infrastructure changes require pull request review, automated security linting (tfsec), and state file locking.",
    scopeOfServices: [
      { title: "Terraform Module Architecture & Registry", description: "Clean, standardized, reusable modules for VPCs, Kubernetes, databases, and IAM." },
      { title: "Automated Drift Detection & Remediation", description: "Scheduled pipeline scans that flag and revert any rogue changes made in the web console." },
      { title: "Secrets & State File Governance", description: "Encrypted remote state with DynamoDB/Azure storage locking and HashiCorp Vault secrets injection." },
    ],
    keyCapabilities: ["100% Codified Cloud Infrastructure", "Automated Console Drift Detection", "HashiCorp Vault Secrets Integration", "Peer-Reviewed Pull Request Workflows"],
    technologies: ["HashiCorp Terraform", "OpenTofu", "Ansible", "Terragrunt", "HashiCorp Vault", "Azure Bicep"],
    businessBenefits: [
      { metric: "100%", label: "Environment Parity", description: "Spin up identical dev, staging, and production environments in minutes." },
      { metric: "Zero", label: "Console Drift", description: "All changes documented, audited, and tracked in your Git commit history." },
    ],
    slaTier: "IaC Governance - Continuous Support",
    faqs: [
      { question: "What if our existing infrastructure was built manually?", answer: "We reverse-engineer and import your existing cloud resources into Terraform cleanly without causing any service interruption." },
    ],
  },
  {
    id: "managed-cybersecurity",
    slug: "managed-cybersecurity",
    title: "Managed Cybersecurity Services (MSSP)",
    category: "cybersecurity",
    badge: "24/7 Security Operations Center",
    iconName: "ShieldAlert",
    shortDescription:
      "Enterprise security operations center (SOC), 24/7 managed detection and response (MDR), endpoint defense, and Cyber Essentials certification readiness.",
    heroHeadline: "Proactive Managed Cybersecurity & 24/7 SOC Services",
    heroSubheadline:
      "Protect your business data, users, and infrastructure with multi-layered Zero-Trust cybersecurity, real-time threat hunting, and rapid incident containment.",
    businessChallenges: [
      "Rising threats from sophisticated phishing, ransomware, and business email compromise.",
      "Inability to monitor security logs 24/7, leaving attackers unnoticed inside networks for months.",
      "Compliance mandates (Cyber Essentials, ISO 27001, GDPR) requiring strict verified controls.",
      "Shortage of qualified security analysts to investigate alerts and prevent false positives.",
    ],
    devopstrioSolution:
      "Devopstrio provides a fully managed Security Operations Center (SOC). We deploy enterprise endpoint detection (EDR), monitor cloud audit logs around the clock using modern SIEM telemetry, and isolate compromised machines in seconds before damage occurs.",
    scopeOfServices: [
      { title: "24/7 SOC Telemetry & Threat Hunting", description: "Continuous surveillance of network traffic, identity logs, and cloud actions by human security analysts." },
      { title: "Managed Detection & Response (MDR)", description: "AI-driven endpoint protection that detects behavioral anomalies and immediately blocks malicious code." },
      { title: "Cyber Essentials & Plus Certification", description: "Comprehensive technical gap audit, firewall and access remediation, and verified submission support." },
      { title: "Vulnerability Scanning & Patch Triage", description: "Automated recurring scans across all external IPs and internal systems with prioritized remediation." },
      { title: "Email & Identity Protection", description: "Advanced anti-phishing filters, conditional access rules, and automated impossible travel alerts." },
      { title: "Incident Response & Forensic Recovery", description: "Rapid containment SLA with documented root cause analysis and forensic recovery plans." },
    ],
    keyCapabilities: ["24/7/365 Human-led SOC Surveillance", "Under 15-Minute Incident Isolation SLA", "UK Cyber Essentials Accreditation Support", "SentinelOne & CrowdStrike Certified EDR", "Microsoft Defender for Endpoint & Identity", "Quarterly External Penetration Testing"],
    technologies: ["SentinelOne", "CrowdStrike", "Microsoft Sentinel", "Microsoft Defender", "Wazuh", "Tenable Nessus", "Cloudflare"],
    businessBenefits: [
      { metric: "< 15m", label: "Threat Containment", description: "Automated and analyst-driven immediate device isolation." },
      { metric: "100%", label: "Audit Readiness", description: "Compliance reporting for Cyber Essentials, ISO 27001, and GDPR." },
      { metric: "99.8%", label: "Spam & Phishing Blocked", description: "AI-powered mail protection stopping social engineering attacks." },
    ],
    slaTier: "Security SLA - Critical Breach < 15 min",
    faqs: [
      { question: "What is the difference between Managed IT and Managed Cybersecurity?", answer: "Managed IT ensures your systems and employees can work smoothly and productively. Managed Cybersecurity acts as an independent defense shield, monitoring all systems 24/7 for malicious actors, vulnerabilities, and regulatory compliance." },
    ],
  },
  {
    id: "managed-detection-response",
    slug: "managed-detection-response",
    title: "Managed Detection and Response (MDR)",
    category: "cybersecurity",
    badge: "24/7 Threat Hunting",
    iconName: "Eye",
    shortDescription:
      "Continuous threat hunting, real-time behavioral endpoint telemetry, AI correlation, and rapid incident containment under 15 minutes.",
    heroHeadline: "24/7 Managed Detection & Response (MDR)",
    heroSubheadline:
      "Stop modern attackers before they move laterally. Devopstrio combines behavioral EDR telemetry with 24/7 human security analysts to isolate threats instantly.",
    businessChallenges: [
      "Traditional antivirus software failing to stop fileless malware, zero-days, and living-off-the-land techniques.",
      "Security alert fatigue overwhelming internal teams with hundreds of noisy false alarms.",
      "Average breach dwell time exceeding 200 days when systems lack continuous monitoring.",
    ],
    devopstrioSolution:
      "Our MDR service deploys next-generation endpoint sensors (SentinelOne / CrowdStrike / Defender) that monitor every process in real time. When an anomalous pattern or ransomware behavior is detected, our 24/7 SOC isolates the host within minutes.",
    scopeOfServices: [
      { title: "Real-Time Behavioral Threat Detection", description: "Machine-speed correlation stopping unauthorized memory injections and script exploits." },
      { title: "24/7 Global SOC Investigation", description: "Human security analysts reviewing escalated signals to distinguish real attacks from false alarms." },
      { title: "Automated Device Quarantine", description: "Immediate network isolation of infected workstations while maintaining remote management access." },
      { title: "One-Click Ransomware Rollback", description: "Utilizing volume shadow copy telemetry to reverse unauthorized encryption without paying ransom." },
    ],
    keyCapabilities: ["Under 15-Minute Isolation SLA", "One-Click Ransomware Rollback", "Human Threat Hunting Specialists", "MITRE ATT&CK Framework Mapping"],
    technologies: ["SentinelOne Complete", "CrowdStrike Falcon", "Microsoft Defender for Endpoint", "Velociraptor", "Wazuh"],
    businessBenefits: [
      { metric: "< 15m", label: "Isolation SLA", description: "Compromised laptops quarantined before malware can spread across your network." },
      { metric: "Zero", label: "Ransom Paid", description: "Behavioral detection and rollback capabilities eliminating extortion threats." },
    ],
    slaTier: "MDR Critical SLA - < 15m",
    faqs: [
      { question: "Does MDR replace traditional antivirus?", answer: "Yes. MDR replaces legacy signature-based antivirus with proactive behavioral analysis that stops unknown zero-day malware." },
    ],
  },
  {
    id: "cyber-essentials-certification",
    slug: "cyber-essentials-certification",
    title: "Cyber Essentials Certification Support",
    category: "cybersecurity",
    badge: "UK Government Accredited",
    iconName: "FileCheck2",
    shortDescription:
      "End-to-end UK Cyber Essentials and Cyber Essentials Plus certification readiness, technical remediation, and verified submission support.",
    heroHeadline: "Achieve UK Cyber Essentials & Cyber Essentials Plus Certification",
    heroSubheadline:
      "Win government contracts, reduce cyber insurance premiums, and protect against 80%+ of common attacks with guaranteed accreditation guidance.",
    businessChallenges: [
      "Inability to bid for UK public sector tenders or enterprise supply chain contracts without certification.",
      "Complex technical requirements around boundary firewalls, patch cadence, and user access control.",
      "Risk of failing hands-on external vulnerability scans required for Cyber Essentials Plus.",
    ],
    devopstrioSolution:
      "Devopstrio manages the entire certification journey. We perform an exhaustive pre-audit assessment across the 5 technical control themes, remediate any non-compliant configurations, and guide you directly through official assessment.",
    scopeOfServices: [
      { title: "Pre-Audit Gap Analysis", description: "Thorough review of firewalls, secure configuration, user access controls, malware defense, and patch management." },
      { title: "Technical Remediation", description: "Enforcing required BitLocker encryption, multi-factor authentication, removing legacy accounts, and updating firmware." },
      { title: "Verified Submission & Assessor Liaison", description: "Direct collaboration with accredited certifying bodies to guarantee first-time passing." },
      { title: "Annual Recertification Maintenance", description: "Ongoing operational governance so your certification remains valid and continuous year over year." },
    ],
    keyCapabilities: ["100% First-Time Pass Track Record", "Cyber Essentials Plus Hands-On Audit Support", "NCSC Technical Control Implementation", "Insurance & Tender Ready Documentation"],
    technologies: ["Microsoft Intune", "Tenable Nessus", "Qualys", "SentinelOne", "Fortinet"],
    businessBenefits: [
      { metric: "100%", label: "First-Time Pass", description: "We remediate all potential failure points before formal assessment begins." },
      { metric: "80%+", label: "Common Attacks Blocked", description: "Essential cyber hygiene proven to neutralize opportunistic ransomware." },
      { metric: "Eligible", label: "UK Public Tenders", description: "Qualify for government and enterprise corporate supply chains." },
    ],
    slaTier: "Compliance Engagement - Guaranteed Pass",
    faqs: [
      { question: "What is the difference between Cyber Essentials and Cyber Essentials Plus?", answer: "Cyber Essentials is a verified self-assessment questionnaire. Cyber Essentials Plus involves an independent hands-on technical audit and external vulnerability scan of your systems. We support both." },
    ],
  },
  {
    id: "vulnerability-management",
    slug: "vulnerability-management",
    title: "Vulnerability Management Services",
    category: "cybersecurity",
    badge: "Continuous Defense",
    iconName: "Lock",
    shortDescription:
      "Continuous automated vulnerability scanning across external perimeters and internal fleets with risk-based prioritization and patch remediation.",
    heroHeadline: "Continuous Vulnerability Management & Threat Triage",
    heroSubheadline:
      "Find and fix security weaknesses before malicious actors exploit them. Automated continuous scanning paired with human remediation engineering.",
    businessChallenges: [
      "Thousands of new Common Vulnerabilities and Exposures (CVEs) published every month.",
      "Lack of visibility into rogue ports, expired SSL certificates, and forgotten web services.",
      "Internal IT overwhelmed by lengthy vulnerability reports without clear priority guidance.",
    ],
    devopstrioSolution:
      "We provide risk-based vulnerability management. We scan your external IP perimeters and internal infrastructure continuously, score vulnerabilities against real-world exploit likelihood, and deploy automated patches or mitigations.",
    scopeOfServices: [
      { title: "Continuous External Perimeter Scanning", description: "Monitoring public cloud IPs, domains, and firewalls for exposed ports and outdated software." },
      { title: "Internal Server & Endpoint Triage", description: "Agent-based vulnerability auditing across Windows, Linux, and macOS endpoints." },
      { title: "Automated Patch Scheduling", description: "Testing and pushing verified patches for critical CVEs within 24 to 48 hours of release." },
    ],
    keyCapabilities: ["Tenable & Qualys Certified Scanning", "CVSS v3 & Exploit Intelligence Prioritization", "Automated Out-of-Hours Patching", "Executive Risk Posture Dashboards"],
    technologies: ["Tenable Nessus", "Qualys", "Microsoft Defender Vulnerability Management", "NinjaOne", "Automox"],
    businessBenefits: [
      { metric: "< 24h", label: "Critical CVE Patching", description: "High-risk exploits patched before exploit kits proliferate." },
      { metric: "Continuous", label: "Perimeter Visibility", description: "Never leave an accidental open port or misconfigured firewall unaddressed." },
    ],
    slaTier: "Vulnerability SLA - Critical Patch < 24h",
    faqs: [
      { question: "Will vulnerability scanning impact our system performance?", answer: "No. Scans are scheduled during off-peak hours and throttled to ensure zero latency impact on live production workloads." },
    ],
  },
  {
    id: "server-management",
    slug: "server-management",
    title: "Server Management Services",
    category: "infrastructure",
    badge: "Linux & Windows Fleet Ops",
    iconName: "Server",
    shortDescription:
      "Proactive Linux and Windows server fleet administration, kernel updates, security hardening, automated backups, and 24/7 uptime monitoring.",
    heroHeadline: "Enterprise Linux & Windows Server Management",
    heroSubheadline:
      "Keep your server fleet running at peak efficiency, fully patched, and protected against outages with round-the-clock systems administration.",
    businessChallenges: [
      "Unplanned server outages causing disruption to business applications and databases.",
      "Accumulation of unpatched OS updates and deprecated software packages.",
      "Lack of centralized configuration management across physical and virtual server fleets.",
    ],
    devopstrioSolution:
      "Devopstrio manages physical, virtual, and cloud servers as code. We configure proactive telemetry, monitor CPU/RAM/disk consumption, execute automated overnight patch cycles, and guarantee sub-15 minute response to hardware alarms.",
    scopeOfServices: [
      { title: "Operating System Hardening & Patching", description: "CIS benchmark configuration, automated kernel updates, and security package rollouts." },
      { title: "Storage & Disk Capacity Forecasting", description: "Monitoring disk I/O, cleaning orphaned logs, and expanding storage before exhaustion." },
      { title: "Automated Snapshot & Image Backups", description: "Daily verified system-state backups with rapid bare-metal and VM recovery runbooks." },
    ],
    keyCapabilities: ["Red Hat, Ubuntu, Debian & Windows Server Certified", "Ansible Automated Fleet Hardening", "Sub-15 Minute Hardware Alert Triage", "Proactive Capacity Planning"],
    technologies: ["Ubuntu", "Red Hat Enterprise Linux", "Windows Server", "Ansible", "VMware ESXi", "Hyper-V"],
    businessBenefits: [
      { metric: "99.99%", label: "Server Availability", description: "Proactive disk and memory alerting eliminating sudden server crashes." },
      { metric: "100%", label: "Patch Compliance", description: "Zero unpatched high-severity CVEs across your server infrastructure." },
    ],
    slaTier: "Server Operations - P1 < 15m",
    faqs: [
      { question: "Do you manage both cloud virtual machines and on-premise hardware?", answer: "Yes. We manage servers hosted in AWS, Azure, Google Cloud, private data centers, and on-premise server rooms." },
    ],
  },
  {
    id: "network-management",
    slug: "network-management",
    title: "Network Management Services",
    category: "infrastructure",
    badge: "SD-WAN & Firewalls",
    iconName: "Network",
    shortDescription:
      "End-to-end management of business networks, SD-WAN, enterprise Wi-Fi, site-to-site VPNs, and next-generation firewall policies.",
    heroHeadline: "Resilient Business Network Management & SD-WAN",
    heroSubheadline:
      "Connect your offices, remote employees, and cloud environments with blazing-fast, secure, and redundant network infrastructure.",
    businessChallenges: [
      "Unreliable office internet causing video conference drops and stalled productivity.",
      "Insecure, slow VPN connections frustrating remote workers.",
      "Unmanaged switch and router configurations causing network bottlenecks and security vulnerabilities.",
    ],
    devopstrioSolution:
      "We design, configure, and operate high-performance corporate networks. We implement dual-broadband failover, configure software-defined WAN (SD-WAN) for seamless office interconnectivity, and manage next-gen firewalls.",
    scopeOfServices: [
      { title: "Next-Gen Firewall Operations", description: "Fortinet, Cisco Meraki, and Palo Alto policy configuration, IDS/IPS tuning, and firmware upgrades." },
      { title: "SD-WAN & Automated Failover", description: "Dual-carrier broadband failover ensuring your office never loses internet connectivity during line cuts." },
      { title: "Enterprise Wi-Fi & VLAN Segmentation", description: "Segregated guest networks, IoT device isolation, and multi-access point roaming optimization." },
    ],
    keyCapabilities: ["Cisco, Meraki & Fortinet Certified", "Dual-ISP Automated Failover", "Encrypted WireGuard & IPsec VPNs", "VLAN Network Isolation"],
    technologies: ["Cisco Meraki", "Fortinet FortiGate", "Ubiquiti UniFi", "Palo Alto Networks", "Cloudflare Magic WAN"],
    businessBenefits: [
      { metric: "Zero", label: "Internet Outages", description: "Instant sub-second failover between primary fiber and backup 5G/broadband." },
      { metric: "100%", label: "Network Isolation", description: "Guests and IoT devices securely separated from sensitive company databases." },
    ],
    slaTier: "Network SLA - P1 < 15m",
    faqs: [
      { question: "Can you help set up a new office network?", answer: "Yes. We handle cable planning, rack installation, Wi-Fi heatmapping, switch provisioning, and ISP coordination for new office fit-outs." },
    ],
  },
  {
    id: "database-management",
    slug: "database-management",
    title: "Database Management (DBA) Services",
    category: "infrastructure",
    badge: "24/7 Production DBA",
    iconName: "Database",
    shortDescription:
      "Certified DBA support for PostgreSQL, MySQL, Microsoft SQL Server, and NoSQL with performance tuning, replication, and backup validation.",
    heroHeadline: "24/7 Managed Database Administration (DBA)",
    heroSubheadline:
      "Protect your most valuable asset: your business data. Devopstrio ensures your production databases remain fast, consistent, and resilient to failure.",
    businessChallenges: [
      "Slow database queries causing sluggish application load times and angry users.",
      "Risk of catastrophic data corruption or loss without verified point-in-time recovery.",
      "Database connection pool exhaustion and table locks during high-traffic surges.",
    ],
    devopstrioSolution:
      "Our senior DBAs optimize and monitor your databases 24/7. We tune slow queries, configure multi-region read replicas, implement automated point-in-time backups, and manage online index maintenance with zero lockup.",
    scopeOfServices: [
      { title: "Query Performance Tuning & Indexing", description: "Identifying slow queries via pg_stat_statements and query store to optimize execution plans." },
      { title: "High Availability & Multi-AZ Clustering", description: "Automated failover clustering for PostgreSQL, Amazon Aurora, Azure SQL, and MySQL." },
      { title: "Point-in-Time Recovery & Backup Drills", description: "Continuous transaction log archiving enabling exact minute-level restoration." },
    ],
    keyCapabilities: ["Certified PostgreSQL & SQL Server DBAs", "Amazon Aurora & Cloud SQL Tuning", "Point-in-Time Recovery (PITR)", "Connection Pool Optimization (PgBouncer)"],
    technologies: ["PostgreSQL", "Amazon Aurora", "Microsoft SQL Server", "MySQL", "Redis", "MongoDB"],
    businessBenefits: [
      { metric: "5x+", label: "Query Speedup", description: "Index optimization and connection pooling slashing application latency." },
      { metric: "15 min", label: "Recovery Point (RPO)", description: "Continuous write-ahead logging guaranteeing minimal potential data loss." },
    ],
    slaTier: "DBA Operations - P1 < 15m",
    faqs: [
      { question: "Do you handle major database version upgrades?", answer: "Yes. We perform planned minor and major database upgrades using replication to ensure virtually zero downtime." },
    ],
  },
  {
    id: "backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    title: "Backup & Disaster Recovery (DRaaS)",
    category: "infrastructure",
    badge: "RTO < 1 Hour SLA",
    iconName: "ShieldCheck",
    shortDescription:
      "Immutable cloud backups, automated replication, ransomware protection, and disaster recovery as a service with verified recovery time SLAs.",
    heroHeadline: "Business Continuity & Managed Disaster Recovery",
    heroSubheadline:
      "Ensure your critical business operations can survive hardware failures, cyber attacks, or natural disasters with automated immutable backups and sub-hour failover.",
    businessChallenges: [
      "Risk of catastrophic data loss from ransomware encrypting local backups.",
      "Untested recovery plans that fail when a real emergency strikes.",
      "Protracted downtime causing massive financial loss and severe reputational damage.",
      "Failure to meet industry regulatory standards for data retention and archival.",
    ],
    devopstrioSolution:
      "Devopstrio architects multi-tiered, air-gapped backup systems following the 3-2-1-1-0 rule. Backups are stored in immutable cloud repositories that cannot be altered or deleted by ransomware, coupled with routine automated recovery drills.",
    scopeOfServices: [
      { title: "Immutable Cloud Backups", description: "Write-Once-Read-Many (WORM) storage vaults preventing ransomware from tampering with historical data." },
      { title: "Disaster Recovery as a Service (DRaaS)", description: "Instant cloud spin-up of mission-critical servers during on-premise hardware or data center failure." },
      { title: "Microsoft 365 & SaaS Data Protection", description: "Automated independent daily backups of Exchange emails, SharePoint files, OneDrive, and Teams." },
      { title: "Continuous Automated Verification", description: "Daily automated boot-test verification of backup images to prove recoverability before disaster hits." },
      { title: "Quarterly Disaster Recovery Drills", description: "Scheduled failover simulations testing real RTO and RPO metrics with full stakeholder reports." },
      { title: "Regulatory Archival & Compliance", description: "Encrypted long-term retention policies adhering to financial and healthcare compliance mandates." },
    ],
    keyCapabilities: ["Sub-1 Hour Recovery Time Objective (RTO)", "Sub-15 Minute Recovery Point Objective (RPO)", "Air-Gapped Immutable Cloud Storage", "Veeam & Azure Site Recovery Certified", "Automated Daily Boot Integrity Testing", "Documented Disaster Recovery Runbooks"],
    technologies: ["Veeam Backup & Replication", "Azure Site Recovery (ASR)", "AWS Backup", "Datto", "Wasabi Cloud", "Acronis Cyber Protect"],
    businessBenefits: [
      { metric: "< 1 Hour", label: "Recovery Time (RTO)", description: "Restore core business systems in minutes, not days." },
      { metric: "100%", label: "Ransomware Immunity", description: "Immutable air-gapped vaults that malware cannot alter." },
      { metric: "365 Days", label: "Automated Retention", description: "Effortlessly meet data protection and audit retention mandates." },
    ],
    slaTier: "Disaster Recovery - Sub-hour RTO SLA",
    faqs: [
      { question: "Doesn't Microsoft 365 already back up all our emails and files?", answer: "No. Microsoft operates under a shared responsibility model. They guarantee service availability, but if an employee accidentally deletes files or ransomware attacks your OneDrive, Microsoft does not provide independent point-in-time recovery. Our M365 backup protects you completely." },
    ],
  },
  {
    id: "sre-observability",
    slug: "sre-observability",
    title: "SRE & Observability Services",
    category: "devops",
    badge: "99.99% Availability",
    iconName: "Activity",
    shortDescription:
      "Site Reliability Engineering (SRE), full-stack observability with Datadog/Prometheus/Grafana, SLO tracking, and 24/7 on-call incident triage.",
    heroHeadline: "Managed Site Reliability Engineering (SRE) & Observability",
    heroSubheadline:
      "Keep digital services fast, reliable, and available around the clock. Devopstrio embeds disciplined SRE practices and full-stack telemetry into your technology operations.",
    businessChallenges: [
      "Discovering service outages from angry customer complaints on Twitter before internal teams notice.",
      "Fragmented logging and metrics tools creating blind spots during complex production incidents.",
      "Tension between developers wanting to release fast and operations wanting stability.",
    ],
    devopstrioSolution:
      "We implement Google-style Site Reliability Engineering principles. We establish Service Level Objectives (SLOs), configure full-stack distributed tracing, manage error budgets, and provide 24/7 on-call incident response with blameless postmortems.",
    scopeOfServices: [
      { title: "Full-Stack Distributed Tracing", description: "End-to-end APM tracing from frontend browser clicks through API microservices to database queries." },
      { title: "SLO, SLI & Error Budget Governance", description: "Data-driven balance allowing engineering to release quickly while guaranteeing contractual uptime." },
      { title: "24/7 Follow-the-Sun On-Call Rotation", description: "Senior SRE engineers paged directly upon SLO breaches with sub-15 minute initial response." },
      { title: "Blameless Postmortems & Remediation", description: "Documented root cause investigations and corrective engineering to prevent repeat outages." },
    ],
    keyCapabilities: ["Full-Stack Distributed Tracing (APM)", "SLO / SLI Metric Modeling", "Automated Synthetic User Health Checks", "24/7 Follow-the-Sun PagerDuty Pods"],
    technologies: ["Datadog", "Prometheus", "Grafana", "OpenTelemetry", "PagerDuty", "Jaeger"],
    businessBenefits: [
      { metric: "99.99%", label: "Platform Availability", description: "Proactive telemetry catching latent anomalies before outages occur." },
      { metric: "< 15m", label: "P1 Incident Triage", description: "Direct senior SRE intervention on critical production alerts." },
    ],
    slaTier: "SRE SLA - P1 < 15m (24/7)",
    faqs: [
      { question: "How does Devopstrio collaborate with our internal software engineering team?", answer: "We embed directly with your team via shared Slack/Teams channels, joint sprint reviews, and shared Jira/PagerDuty escalation queues." },
    ],
  },
  {
    id: "device-lifecycle-management",
    slug: "device-lifecycle-management",
    title: "Device Lifecycle Management",
    category: "it-management",
    badge: "Zero-Touch Provisioning",
    iconName: "Laptop",
    shortDescription:
      "Hardware procurement, zero-touch Windows & Mac imaging, MDM enrollment, ongoing asset tracking, and secure certified disposal.",
    heroHeadline: "Complete Workplace Device Lifecycle Management",
    heroSubheadline:
      "Streamline laptop provisioning for remote and hybrid teams. Deliver pre-configured, encrypted, and compliant laptops straight to employee doorsteps.",
    businessChallenges: [
      "Hours of manual technician time spent installing software and configuring individual laptops.",
      "Loss of tracking and inventory visibility over remote equipment when staff leave the company.",
      "Failure to securely erase retired hard drives, creating catastrophic GDPR data leak risks.",
    ],
    devopstrioSolution:
      "Devopstrio automates device logistics from procurement to retirement. Using Windows Autopilot and Apple Business Manager, laptops ship direct from manufacturer to employees and self-configure with your security policies upon first boot.",
    scopeOfServices: [
      { title: "Zero-Touch Provisioning", description: "Windows Autopilot and Apple Device Enrollment delivering instant corporate setup out of the box." },
      { title: "Hardware Procurement & Warehousing", description: "Bulk purchasing discounts, pre-configuration staging, and international hardware delivery." },
      { title: "Offboarding & Certified Data Sanitization", description: "Secure equipment collection, remote cryptographic wipe, and WEEE certified hardware disposal." },
    ],
    keyCapabilities: ["Windows Autopilot & Apple Business Manager", "BitLocker & FileVault Encryption Enforced", "Certified WEEE Data Destruction (GDPR)", "Automated Live Hardware Inventory Tracking"],
    technologies: ["Microsoft Intune", "Apple Business Manager", "Jamf", "Dell ProDeploy", "Lenovo AutoPilot"],
    businessBenefits: [
      { metric: "90%", label: "Faster Onboarding Time", description: "Employees enter email on unboxing and laptop automatically configures itself." },
      { metric: "100%", label: "GDPR Compliance", description: "Serialized destruction certificates provided for all decommissioned storage." },
    ],
    slaTier: "Device SLA - Next Business Day Dispatch",
    faqs: [
      { question: "Can we support both Windows PCs and Apple Macs?", answer: "Yes. We operate unified multi-platform MDM using Microsoft Intune and Jamf to ensure identical security policies across Mac and PC fleets." },
    ],
  },
  {
    id: "managed-ai-operations",
    slug: "managed-ai-operations",
    title: "Managed AI Operations (AIOps)",
    category: "ai-ops",
    badge: "Next-Gen AI Stacks",
    iconName: "Cpu",
    shortDescription:
      "Operational management for enterprise generative AI, GPU cluster provisioning, vector database scaling, model latency observability, and guardrail telemetry.",
    heroHeadline: "Enterprise Managed AI Operations & Infrastructure",
    heroSubheadline:
      "Take enterprise AI from proof-of-concept into reliable 24/7 production. Devopstrio operates your GPU clusters, vector databases, LLM gateways, and model observability.",
    businessChallenges: [
      "Exorbitant GPU hosting costs and idle capacity during low-usage windows.",
      "Latency spikes, hallucination drift, and token limit errors degrading user experience.",
      "Security concerns over proprietary enterprise data leaking into public foundation models.",
    ],
    devopstrioSolution:
      "We provide end-to-end operational engineering for enterprise AI workloads. We manage scalable vector database clusters (Pinecone, Qdrant, Milvus), deploy high-throughput inference gateways, monitor model drift, and enforce Zero-Trust prompt guardrails.",
    scopeOfServices: [
      { title: "GPU Cluster & Inference Scaling", description: "Dynamic autoscaling of NVIDIA GPU nodes on AWS, Azure, and GCP to balance latency and cost." },
      { title: "Vector Database Cluster Operations", description: "Indexing, sharding, and high-availability operations for enterprise RAG retrieval pipelines." },
      { title: "Model Drift & Guardrail Monitoring", description: "Real-time telemetry tracking prompt latency, token costs, hallucination rates, and PII leakage." },
    ],
    keyCapabilities: ["Multi-Cloud GPU Cluster Operations", "Enterprise Vector DB Management", "Real-Time LLM Latency & Cost Telemetry", "Private On-Premise LLM Hosting (Ollama/vLLM)"],
    technologies: ["NVIDIA CUDA", "vLLM", "Pinecone", "Qdrant", "Langfuse", "AWS Bedrock", "Azure OpenAI"],
    businessBenefits: [
      { metric: "40%", label: "GPU Cost Optimization", description: "Aggressive dynamic node shutdown and spot instance scheduling." },
      { metric: "99.9%", label: "Inference Reliability", description: "Automated model fallback routing when primary LLM APIs experience rate limits." },
    ],
    slaTier: "AI Ops - 24/7 Production SLAs",
    faqs: [
      { question: "Can you help us run open-source models privately inside our own cloud?", answer: "Yes. We deploy and manage self-hosted open models (Llama 3, Mistral, DeepSeek) inside your private Azure or AWS VPC with zero data leaving your perimeter." },
    ],
  },
];
