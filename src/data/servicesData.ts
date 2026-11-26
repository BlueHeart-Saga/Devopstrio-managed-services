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
    seoTitle: "Managed IT Services London & UK | 24/7 MSP | Devopstrio",
    seoDescription:
      "Comprehensive managed IT services in London & UK. Proactive IT support, cloud management, cybersecurity, and 15-minute response SLA for modern businesses.",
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
          "Strict patient data privacy, secure clinic endpoints, encrypted storage, and robust NHS DSPT and UK GDPR governance.",
        complianceTags: ["Data Privacy", "NHS DSPT", "UK GDPR"],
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
    id: "it-strategy-consulting",
    slug: "it-strategy-consulting",
    title: "IT Strategy Consulting",
    category: "it-management",
    badge: "Fractional CIO Advisory",
    iconName: "Compass",
    shortDescription:
      "IT strategy consulting for UK SMEs and mid-market firms: technology roadmaps tied to business goals, IT budgeting, audits, vendor rationalisation, compliance alignment and fractional CIO advice.",
    slaTier: "Strategic Advisory",
    seoTitle: "IT Strategy Consulting Services UK | Devopstrio",
    seoDescription:
      "IT strategy consulting for UK SMEs and mid-market firms. IT roadmaps, budgeting, technology audits, vendor rationalisation, compliance and vCIO advice.",
    heroHeadline: "IT Strategy Consulting for Growing UK Businesses",
    heroSubheadline:
      "A clear plan for your technology: what to invest in, what to retire, what it will cost and how it supports the business, with senior advice on hand when decisions come up.",
    heroCtas: {
      primary: { label: "Request an IT Strategy Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an IT Strategist", href: "/request-consultation" },
    },
    claims: [
      { value: "Board-ready", label: "Strategy Outputs", classification: "operational", disclaimer: "Roadmaps, budgets and risk summaries prepared for review by directors, partners or the board.", approved: true },
      { value: "Audit-ready", label: "Compliance Mapping", classification: "operational", disclaimer: "Strategy decisions documented against relevant frameworks such as Cyber Essentials, ISO 27001 and UK GDPR; certification itself is awarded by the relevant certification body.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Recommendations are based on your requirements; you are not required to buy Devopstrio managed services to act on them.", approved: true },
      { value: "100%", label: "Client Ownership", classification: "operational", disclaimer: "All roadmaps, audit findings, budget models and decision records belong to the client.", approved: true },
    ],
    overviewParagraphs: [
      "In many growing businesses, IT decisions are made one at a time: a new system when a department asks for it, a renewal signed because the deadline arrived, a security tool bought after a scare. Over a few years that leaves overlapping software, licences nobody uses, an IT budget that is hard to explain and no clear link between technology spend and what the business is trying to achieve.",
      "Devopstrio's IT strategy consulting gives directors a joined-up plan. We audit your current technology, suppliers and spend, agree priorities with the leadership team, and build a costed IT roadmap and budget covering infrastructure, applications, security and compliance. Through fractional CIO advice we then help you deliver it, attend leadership meetings and report progress to the board. This is the whole-of-IT view; cloud-specific decisions go deeper in our Cloud Strategy service, and day-to-day support sits with Managed IT Services.",
    ],
    challenges: [
      "Technology spend that has grown year on year without a clear link to business goals or a way to explain it to the board.",
      "Overlapping applications, unused licences and supplier contracts that auto-renew because nobody reviews them.",
      "Pressure from clients, insurers and regulators to show Cyber Essentials, ISO 27001 or UK GDPR alignment without a plan to get there.",
      "No senior technology voice in leadership discussions, so IT decisions are left to an overstretched IT manager or an outsourced support desk.",
    ],
    solutionHeading: "A Costed IT Plan Your Leadership Team Owns",
    solutionDescription:
      "We connect business objectives, budget, risk and the state of your current technology into one IT strategy with clear priorities, costs, owners and milestones, then provide the senior advice to keep it on track.",
    differentiatorBullets: [
      "Strategy built from an audit of what you actually run, spend and contract for, not from a generic template",
      "Multi-year IT budget prepared with your finance lead, separating run costs, project investment and savings",
      "Compliance alignment to Cyber Essentials, ISO 27001 and UK GDPR built into the roadmap rather than bolted on",
      "Independent advice: you can act on the roadmap with your own team, your current suppliers or with us",
    ],
    capabilities: [
      {
        number: "01",
        title: "Technology Audit and IT Roadmap",
        description: "Reviewing your infrastructure, applications, security, support model and skills, then building a phased roadmap that ties each initiative to a business objective.",
        deliverables: ["Current-state technology audit report", "Prioritised multi-year IT roadmap", "Risk and end-of-support register"],
        iconType: "default",
      },
      {
        number: "02",
        title: "IT Budgeting and Investment Planning",
        description: "Building a clear IT budget that separates run costs from investment, modelling the cost of roadmap initiatives and preparing investment cases for major decisions.",
        deliverables: ["Annual and multi-year IT budget model", "Investment cases for major initiatives", "IT spend benchmarking against your own baseline"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Vendor and Licence Rationalisation",
        description: "Mapping every technology supplier, contract and licence, identifying overlap and under-use, and planning consolidation and renegotiation ahead of renewal dates.",
        deliverables: ["Supplier and contract register with renewal calendar", "Licence utilisation and overlap analysis", "Consolidation and renegotiation plan"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Fractional CIO, Risk and Board Reporting",
        description: "Senior technology advice on a part-time basis: attending leadership meetings, aligning IT with Cyber Essentials, ISO 27001 and UK GDPR obligations, and reporting progress and risk to the board.",
        deliverables: ["Quarterly board IT report", "Compliance alignment plan and gap tracker", "Scheduled vCIO advisory sessions"],
        iconType: "default",
      },
      { number: "05", title: "IT Operating Model and Sourcing Strategy", description: "Reviewing how IT is organised, staffed and sourced today, then setting out the right mix of in-house roles, managed services, co-managed support and project partners for the roadmap ahead.", deliverables: ["Current and target IT operating model", "Sourcing options appraisal for support and projects", "Roles, skills and responsibilities matrix"], iconType: "default" },
      { number: "06", title: "IT Due Diligence and Integration Planning", description: "Assessing the technology, suppliers, risks and hidden costs of an acquisition target or a business preparing for investment, and planning how systems will be integrated or separated afterwards.", deliverables: ["IT due diligence report with risk findings", "Integration or separation plan", "Day-one IT readiness checklist"], iconType: "default" },
    ],
    inclusions: [
      { title: "Assess", description: "Understanding where you are today.", items: ["Stakeholder interviews with directors and department heads", "Infrastructure, application and security review", "Supplier, contract and licence inventory", "IT spend baseline across all cost centres"] },
      { title: "Plan", description: "Agreeing where you are going.", items: ["Business-aligned IT priorities and success measures", "Phased, costed IT roadmap", "Multi-year IT budget and investment cases", "Compliance and risk alignment plan"] },
      { title: "Advise", description: "Keeping the plan on track.", items: ["Fractional CIO or vCIO advisory sessions", "Quarterly roadmap and budget review", "Board and leadership reporting", "Independent input on supplier selection and renewals"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery and Audit", description: "Interviewing leadership and key staff, and reviewing your infrastructure, applications, security posture, suppliers, contracts and IT spend.", outcome: "A documented picture of current technology, cost and risk." },
      { step: "02", title: "Priorities and Options", description: "Agreeing business objectives with the leadership team and evaluating options for each gap, with costs, benefits and risks set out side by side.", outcome: "Agreed IT priorities and preferred options." },
      { step: "03", title: "Roadmap and Budget", description: "Building the phased IT roadmap, multi-year budget and compliance plan, and presenting them to directors or the board for approval.", outcome: "An approved, costed IT strategy with owners and milestones." },
      { step: "04", title: "Ongoing vCIO Advisory", description: "Regular advisory sessions, quarterly roadmap and budget reviews, supplier and renewal input, and board reporting as the strategy is delivered.", outcome: "A strategy that stays current and is delivered, not shelved." },
      { step: "05", title: "Benefits Realisation Review", description: "Measuring completed roadmap initiatives against the success measures agreed with the leadership team, and confirming that savings, risk reductions and service improvements have actually been delivered.", outcome: "Evidence of what the strategy has delivered, reported to the board." },
      { step: "06", title: "Annual Strategy Refresh", description: "Re-baselining technology, suppliers and spend, reflecting changes in business plans and regulation, and rolling the roadmap and budget forward for the next financial year.", outcome: "An updated roadmap and budget approved for the year ahead." },
    ],
    techGroups: [
      { groupName: "Frameworks and Standards", technologies: ["Cyber Essentials and Cyber Essentials Plus", "ISO/IEC 27001:2022", "UK GDPR", "NCSC Cyber Assessment Framework", "ITIL 4", "COBIT 2019"] },
      { groupName: "Planning and Governance Tools", technologies: ["Microsoft Power BI", "Microsoft Planner and Project", "Microsoft Purview Compliance Manager", "Microsoft Secure Score", "Risk and supplier registers"] },
      { groupName: "Platforms Assessed", technologies: ["Microsoft 365", "Microsoft Azure", "AWS", "Google Workspace", "On-premises servers and networks", "Line-of-business and SaaS applications"] },
      { groupName: "IT Service and Asset Management", technologies: ["ServiceNow", "Freshservice", "Lansweeper", "Snipe-IT", "Microsoft Intune"] },
    ],
    benefits: [
      { metric: "Board-ready", label: "IT Strategy and Budget", description: "A costed roadmap and budget your directors can review, challenge and approve.", classification: "operational" },
      { metric: "Audit-ready", label: "Compliance Alignment", description: "Roadmap decisions documented against Cyber Essentials, ISO 27001 and UK GDPR.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Independent recommendations you can deliver with any supplier or your own team.", classification: "operational" },
      { metric: "Quarterly", label: "Roadmap and Budget Review", description: "Scheduled reviews keep priorities, spend and supplier renewals aligned with the business as it changes.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "IT strategies for wealth managers, brokers and specialist lenders that align technology investment with FCA expectations on operational resilience, outsourcing and supplier oversight.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Legal & Professional Services", description: "Roadmaps for law firms, accountants and consultancies covering practice management systems, secure client data handling and the Cyber Essentials and ISO 27001 evidence clients and insurers increasingly ask for.", complianceTags: ["Cyber Essentials", "UK GDPR"], iconType: "legal" },
      { name: "Healthcare & Life Sciences", description: "IT planning for private clinics, care providers and life sciences firms, balancing clinical and research systems with patient data protection and NHS supplier requirements.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Construction & Real Estate",
      clientProfile: "Representative scenario: a UK regional construction contractor with 400 staff across a head office and multiple site offices.",
      challenge: "IT had grown site by site, leaving several overlapping project and document management tools, supplier contracts that renewed without review and no single view of IT spend. The firm's insurer was asking for Cyber Essentials, and directors had no one presenting technology risk or investment to the board.",
      solution: "Devopstrio audited infrastructure, site connectivity, applications, suppliers and licences, then built a costed multi-year IT roadmap and budget with the finance director. The roadmap consolidated document management onto one platform, sequenced the Cyber Essentials work ahead of the insurance renewal, and a fractional CIO now reports progress and risk to the board each quarter.",
      outcomes: [
        { stat: "Board-ready", label: "Costed multi-year IT roadmap and budget presented to directors for approval" },
        { stat: "Audit-ready", label: "Cyber Essentials gap plan built into the roadmap ahead of the insurance renewal" },
        { stat: "Quarterly", label: "Board IT reports covering roadmap progress, spend and risk" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "How is IT strategy consulting different from your Cloud Strategy service?", answer: "Cloud Strategy focuses on one decision area: whether and how to adopt cloud, which provider and in what order. IT strategy consulting covers your whole technology estate, including infrastructure, applications, security, compliance, suppliers, budget and the support model. Where cloud is a major part of the roadmap, we bring in Cloud Strategy for the detailed provider and adoption work." },
      { question: "What is a fractional CIO or vCIO?", answer: "A fractional or virtual CIO is a senior technology adviser who works with you part time instead of a full-time hire. They attend leadership meetings, own the IT roadmap and budget, advise on suppliers and risk, and report to the board. It suits businesses that need senior IT direction but not a full-time CIO." },
      { question: "Do we need to use Devopstrio for managed IT to get strategy advice?", answer: "No. IT strategy consulting is available on its own. You can deliver the roadmap with your in-house team, your existing IT provider or with us. If you do use our Managed IT or Co-Managed IT services, the strategy feeds directly into how they are run." },
      { question: "Can you help us achieve Cyber Essentials or ISO 27001?", answer: "We build the steps needed into your roadmap, assess gaps and help you plan the technical and policy work. Cyber Essentials certification is awarded through an IASME certification body and ISO 27001 through an accredited certification body. Our Cyber Essentials Certification service can take you through the assessment itself." },
      { question: "How long does an IT strategy engagement take?", answer: "The initial audit, roadmap and budget usually take several weeks, depending on the size of the organisation and how many sites, systems and suppliers are involved. Ongoing vCIO advisory then runs on a regular cadence, typically monthly sessions with quarterly roadmap and board reviews." },
    ],
    finalCta: {
      heading: "Get a Clear, Costed Plan for Your IT",
      description: "Tell us about your business, your current IT and what is not working. We will show you how an IT audit, roadmap and budget would work for you. Start with an IT strategy assessment or a 30-minute call.",
      primaryLabel: "Request an IT Strategy Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an IT Strategist",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Technology spend not linked to business goals.",
      "Overlapping applications, unused licences and unreviewed supplier contracts.",
      "Compliance expectations without a plan to meet them.",
      "No senior technology voice in leadership decisions.",
    ],
    devopstrioSolution:
      "IT strategy consulting for UK SMEs and mid-market firms: technology audits, business-aligned IT roadmaps, budgeting and investment planning, vendor and licence rationalisation, Cyber Essentials, ISO 27001 and UK GDPR alignment, and fractional CIO advisory with board reporting.",
    scopeOfServices: [
      { title: "Technology Audit", description: "Review of infrastructure, applications, security, suppliers and IT spend." },
      { title: "IT Roadmap", description: "Phased technology plan tied to business objectives." },
      { title: "IT Budgeting and Investment Planning", description: "Multi-year IT budget and investment cases for major initiatives." },
      { title: "Vendor and Licence Rationalisation", description: "Supplier, contract and licence review with a consolidation plan." },
      { title: "Risk and Compliance Alignment", description: "Roadmap aligned to Cyber Essentials, ISO 27001 and UK GDPR." },
      { title: "Fractional CIO Advisory", description: "Part-time senior technology leadership and board reporting." },
    ],
    keyCapabilities: ["Technology Audit and IT Roadmap", "IT Budgeting and Investment Planning", "Vendor and Licence Rationalisation", "Fractional CIO and Board Reporting"],
    technologies: ["Cyber Essentials", "ISO/IEC 27001", "UK GDPR", "ITIL 4", "Microsoft Power BI", "Microsoft Purview Compliance Manager", "Microsoft 365"],
    businessBenefits: [
      { metric: "Board-ready", label: "IT Strategy and Budget", description: "A costed roadmap your directors can approve." },
      { metric: "Audit-ready", label: "Compliance Alignment", description: "Decisions documented against recognised frameworks." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Independent advice you can act on with any supplier." },
    ],
    relatedServices: ["managed-it-services", "cloud-strategy", "managed-cybersecurity"],
  },
  {
    id: "it-support-services",
    slug: "it-support-services",
    title: "IT Support Services",
    category: "it-management",
    badge: "24/7 Rapid Helpdesk",
    iconName: "Headphones",
    shortDescription:
      "Rapid-response multi-tier IT support, helpdesk ticketing, remote desktop troubleshooting, and scheduled onsite dispatch backed by guaranteed SLAs.",
    slaTier: "IT Support SLA - P1 < 15 min",

    // SEO and Hero
    seoTitle: "IT Support Services London | 24/7 Helpdesk | Devopstrio",
    seoDescription:
      "Responsive IT support services in London. 24/7 helpdesk, Tier 1–3 troubleshooting, remote assistance, and rapid London on-site dispatch backed by SLAs.",
    heroHeadline: "Responsive IT Support Services Backed by Strict SLAs",
    heroSubheadline:
      "Fast, dependable technical assistance for your workforce. Solve computer glitches, software errors, and network issues with dedicated certified technicians.",
    heroCtas: {
      primary: { label: "Get IT Support", href: "/request-consultation" },
      secondary: { label: "Explore SLA Guarantees", href: "/service-level-agreements" },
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
        value: "85%+",
        label: "First-Contact Resolution",
        classification: "operational",
        disclaimer: "Measured across verified remote desktop troubleshooting tickets.",
        approved: true,
      },
      {
        value: "24/7/365",
        label: "Follow-The-Sun Coverage",
        classification: "operational",
        disclaimer: "Live shift rotation across London, US, and India support hubs.",
        approved: true,
      },
      {
        value: "100%",
        label: "Audit Trail Transparency",
        classification: "operational",
        disclaimer: "Full ticket logging, SLA metrics, and screen recording compliance.",
        approved: true,
      },
    ],

    // Overview
    overviewParagraphs: [
      "When technology stumbles, employee productivity grinds to a halt. Traditional corporate support models rely on rigid, unresponsive ticket queues where simple permission requests take days and critical workstation glitches stall revenue-generating work.",
      "Devopstrio delivers rapid-response, multi-tiered IT support designed to eliminate workplace friction. With guaranteed sub-15-minute response times for critical incidents, direct integration into Slack and Microsoft Teams, and certified senior engineers available 24/7/365, we resolve issues at the root rather than patching over symptoms.",
    ],
    challenges: [
      "Frustrated staff waiting hours or days for internal tickets to be addressed by overworked internal staff.",
      "Lost productivity and missed client deadlines due to recurring application crashes and VPN failures.",
      "Complete lack of after-hours and weekend emergency support for distributed international teams.",
      "Unclear ticket ownership and zero visibility into incident escalation paths or SLA compliance.",
    ],
    solutionHeading: "Rapid-Response Multi-Tier IT Support",
    solutionDescription:
      "Devopstrio provides instant access to certified technical engineers through phone, email, live chat, and internal messaging channels. With structured Tier 1 to Tier 3 escalation trees, we resolve 85%+ of tickets on first contact.",
    differentiatorBullets: [
      "Direct Slack & Microsoft Teams support channels with no bureaucratic web portal friction",
      "Certified senior escalation engineers on call 24/7/365 across London, USA, and India",
      "Guaranteed contractual financial-backed SLAs with under 15-minute P1 incident triage",
      "End-to-end transparent ticket telemetry and quarterly service desk CSAT audits",
    ],

    // Capabilities (6 Technical Workstreams)
    capabilities: [
      {
        number: "01",
        title: "Tier 1 to Tier 3 Multi-Tier Helpdesk",
        description:
          "Comprehensive end-user technical assistance covering operating system glitches, software suite troubleshooting, VPN configurations, and peripheral diagnostics.",
        deliverables: [
          "Direct Slack, Teams, phone, and email ingestion",
          "Structured P1 to P4 priority classification",
          "Dedicated senior escalation engineers (no junior triagers)",
        ],
        iconType: "helpdesk",
      },
      {
        number: "02",
        title: "Rapid Encrypted Remote Screen Troubleshooting",
        description:
          "Zero-latency encrypted remote-control sessions to diagnose and resolve endpoint issues on the spot without requiring onsite physical intervention.",
        deliverables: [
          "End-to-end TLS 1.3 encrypted remote desktop sessions",
          "Privilege elevation and registry/kernel troubleshooting",
          "Client-consented session logging and audit recording",
        ],
        iconType: "endpoint",
      },
      {
        number: "03",
        title: "Scheduled & Emergency Onsite Field Dispatch",
        description:
          "Rapid onsite engineer deployment across Greater London and regional business hubs for physical hardware replacements, network cabling, and server rack fixes.",
        deliverables: [
          "Guaranteed 4-hour onsite dispatch for critical outages",
          "Scheduled recurring desk-side engineer visits",
          "Hardware swap-outs and peripheral cable remediation",
        ],
        iconType: "lifecycle",
      },
      {
        number: "04",
        title: "SLA Incident Management & Priority Escalation",
        description:
          "Rigorous ITIL-aligned incident management workflows that route mission-critical issues directly to subject matter experts with financial penalty guarantees.",
        deliverables: [
          "Contractual under-15-minute response on P1 incidents",
          "Automated supervisor escalation when SLAs approach thresholds",
          "Post-incident Root Cause Analysis (RCA) reporting",
        ],
        iconType: "patching",
      },
      {
        number: "05",
        title: "VIP Executive & C-Suite White-Glove Care",
        description:
          "Dedicated priority routing, private communication channels, and expedited resolution for executive leadership, boardrooms, and high-stakes meetings.",
        deliverables: [
          "Bypass standard queues directly to principal engineers",
          "Boardroom AV and video conference pre-flight checks",
          "Home-office executive network security & performance tuning",
        ],
        iconType: "security",
      },
      {
        number: "06",
        title: "Service Desk Telemetry & CSAT Reporting",
        description:
          "Live executive reporting dashboards displaying ticket velocity, first-touch resolution rates, mean time to repair (MTTR), and satisfaction feedback.",
        deliverables: [
          "Real-time ticket volume and SLA telemetry dashboard",
          "Quarterly CSAT reviews and trend analyses",
          "Identification of recurring technical debt and training gaps",
        ],
        iconType: "identity",
      },
    ],

    // Inclusions
    inclusions: [
      {
        title: "Helpdesk & Remote Engineering",
        description: "Direct, multi-channel technical assistance for your global workforce.",
        items: [
          "24/7/365 follow-the-sun engineer coverage across UK, USA, and India",
          "Direct Slack and Microsoft Teams helpdesk channels",
          "Contractual under-15-minute P1 critical triage SLA",
          "Encrypted remote screen sharing with full session audit logging",
          "Unlimited remote support tickets with zero per-ticket billing surprises",
        ],
      },
      {
        title: "Field Engineering & Onsite Dispatch",
        description: "Hands-on physical IT remediation for office and network environments.",
        items: [
          "Scheduled onsite desk-side visits across Greater London",
          "Emergency 4-hour onsite dispatch for catastrophic outages",
          "Meeting room AV, Polycom, and Microsoft Teams Rooms maintenance",
          "Network cabinet cleanup, patch panel tracing, and switch replacements",
          "Hardware hot-swap management from local emergency inventory pools",
        ],
      },
      {
        title: "Incident Governance & Service Reporting",
        description: "ITIL-standard operational rigor and transparent accountability.",
        items: [
          "Dedicated Service Delivery Manager (SDM) point of contact",
          "Automated monthly SLA compliance and MTTR reporting",
          "Post-incident Root Cause Analysis (RCA) documentation",
          "Employee onboarding & offboarding ticket automation",
          "Ongoing user satisfaction (CSAT) scoring and feedback tracking",
        ],
      },
    ],

    // Lifecycle
    lifecycleSteps: [
      {
        step: "01",
        title: "Multi-Channel Ingestion",
        description:
          "Users submit requests seamlessly via Slack, Teams, email, phone, or desktop system tray widget without portal logins.",
        outcome: "Instant Ticket Creation & Acknowledgment",
      },
      {
        step: "02",
        title: "Priority Classification",
        description:
          "Automated AI routing and engineer triage categorizes tickets into P1 (Critical Outage) through P4 (General Request).",
        outcome: "SLA Clock Engagement & Skill Matching",
      },
      {
        step: "03",
        title: "Rapid Diagnostics & Triage",
        description:
          "First-contact certified engineer initiates remote diagnostics or telephone consultation within guaranteed response targets.",
        outcome: "85%+ First-Contact Issue Resolution",
      },
      {
        step: "04",
        title: "Senior Escalation & Dispatch",
        description:
          "Complex network, directory, or physical hardware issues escalate immediately to Tier 3 architects or onsite field dispatch.",
        outcome: "Senior Technical Remediation Path",
      },
      {
        step: "05",
        title: "User Verification & Close",
        description:
          "Tickets are verified directly with the employee before closure to guarantee the problem is completely solved.",
        outcome: "Verified End-User Satisfaction",
      },
      {
        step: "06",
        title: "Root Cause RCA & Auditing",
        description:
          "Underlying software or infrastructure bugs are logged for permanent remediation to prevent recurrence across the company.",
        outcome: "Continuous Reduction in Ticket Volume",
      },
    ],

    // Technology
    techGroups: [
      {
        groupName: "Service Desk & ITSM",
        technologies: ["Zendesk Enterprise", "Jira Service Management", "ServiceNow", "Freshservice"],
      },
      {
        groupName: "Remote Access & Diagnostics",
        technologies: ["TeamViewer Tensor", "NinjaRemote", "Splashtop Enterprise", "AnyDesk"],
      },
      {
        groupName: "Workplace Ecosystems",
        technologies: ["Microsoft 365", "Google Workspace", "Microsoft Teams", "Slack Enterprise"],
      },
      {
        groupName: "Diagnostic Telemetry",
        technologies: ["NinjaOne RMM", "Sysinternals Suite", "PowerShell Automation", "Wireshark"],
      },
    ],

    // Benefits
    benefits: [
      {
        metric: "< 15 min",
        label: "P1 Incident Triage",
        description:
          "Contractual financial SLA commitment connecting users to senior engineers during critical outages.",
        classification: "contractual",
      },
      {
        metric: "85%+",
        label: "First-Contact Resolution",
        description:
          "Most software errors and workplace requests resolved on first touch without frustrating handoffs.",
        classification: "operational",
      },
      {
        metric: "24/7/365",
        label: "Global Engineering Desk",
        description:
          "Round-the-clock support shifts spanning London, US, and India with zero holiday or weekend gaps.",
        classification: "operational",
      },
      {
        metric: "99.4%",
        label: "Client CSAT Rating",
        description:
          "High user satisfaction reported consistently across thousands of annual corporate support tickets.",
        classification: "operational",
      },
    ],

    // Industries
    industries: [
      {
        name: "Financial Services & FinTech",
        slug: "financial-services",
        description:
          "Fast-paced trading and fintech environments where seconds of workstation lag impact financial transactions.",
        complianceTags: ["FCA Aligned", "Fast Triage", "Audit Logged"],
        iconType: "finance",
      },
      {
        name: "Healthcare & Life Sciences",
        slug: "healthcare",
        description:
          "Uninterrupted clinical workstation and telehealth availability with strict adherence to patient privacy standards.",
        complianceTags: ["24/7 Desk", "NHS DSPT / UK GDPR", "Zero-Downtime"],
        iconType: "healthcare",
      },
      {
        name: "Legal & Professional Services",
        slug: "professional-services",
        description:
          "Mission-critical support for fee-earners, partner document preparation, and courtroom AV connections.",
        complianceTags: ["Confidentiality", "Executive VIP", "Rapid Dispatch"],
        iconType: "legal",
      },
      {
        name: "High-Growth Tech & SaaS",
        slug: "technology-software",
        description:
          "Developer-friendly support integrated into Slack for international engineering teams across multiple time zones.",
        complianceTags: ["Slack Native", "Developer Tooling", "Follow-The-Sun"],
        iconType: "tech",
      },
    ],

    // Case study (P0 Content Governance compliant: representative operational blueprint)
    caseStudy: {
      type: "representative",
      industry: "Professional Services & Corporate Law",
      clientProfile: "Representative Operational Blueprint (180 Fee-Earners across London & Manchester)",
      challenge:
        "The firm was plagued by a sluggish outsourced helpdesk with 4-hour initial response times, causing partners and associates to miss court filing deadlines and lose billable hours due to VPN and document formatting crashes.",
      solution:
        "Devopstrio deployed our direct Microsoft Teams support desk, established a contractual 15-minute P1 critical triage SLA, and assigned dedicated senior engineers to handle all legal software suites and mobile email syncing.",
      outcomes: [
        {
          stat: "< 12 Min",
          label: "Average critical incident resolution response time achieved across all UK offices",
        },
        {
          stat: "88%",
          label: "First-contact ticket resolution rate achieved on software and printer issues",
        },
        {
          stat: "99.6%",
          label: "Positive user satisfaction rating scored across quarterly partner surveys",
        },
      ],
      authorizationVerified: false,
    },

    // FAQs
    faqs: [
      {
        question: "How do our employees submit IT support tickets?",
        answer:
          "Employees can reach support through multiple friction-free channels: calling our direct telephone desk, messaging our bot in Slack or Microsoft Teams, emailing the helpdesk, or clicking the desktop system tray icon to launch an instant chat.",
      },
      {
        question: "What is your contractual response time for critical issues?",
        answer:
          "Our enterprise agreement guarantees initial triage by a certified engineer in under 15 minutes for Priority 1 (business-halting) issues, backed by financial service credits. Routine requests are triaged under transparent SLA targets.",
      },
      {
        question: "Can you provide onsite engineer support if remote fix fails?",
        answer:
          "Yes. We provide scheduled and emergency onsite dispatch across Greater London and regional hubs. When hardware replacement, network cabling, or physical diagnostics are required, our field engineers deploy directly to your facility.",
      },
      {
        question: "Do you offer genuine 24/7 coverage for overseas staff?",
        answer:
          "Yes. Devopstrio operates true 24/7/365 follow-the-sun operations centers with certified staff in London, the United States, and India. Your international employees receive native support regardless of time zone.",
      },
      {
        question: "Will our staff speak with junior triagers who just log tickets?",
        answer:
          "No. We eliminate junior tier-1 call loggers. When your staff contact Devopstrio, they are connected directly to qualified technical engineers who have the permissions and tools to troubleshoot and resolve issues immediately.",
      },
      {
        question: "How do you handle executive or VIP support requests?",
        answer:
          "We offer dedicated executive white-glove routing. C-suite leaders and designated executive assistants bypass general ticket queues and connect directly to senior principal engineers via private channels.",
      },
    ],

    // Conversion
    finalCta: {
      heading: "Ready to Eliminate IT Friction with Responsive IT Support?",
      description:
        "Schedule an obligation-free 30-minute discovery call with our London-based engineering leadership or test our response SLAs today.",
      primaryLabel: "Get IT Support",
      primaryHref: "/request-consultation",
      secondaryLabel: "Explore SLA Guarantees",
      secondaryHref: "/service-level-agreements",
    },

    // Base catalogue fields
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
    keyCapabilities: ["Under 15-Minute P1 SLA Triage", "85%+ First-Contact Resolution", "24/7/365 On-Call Coverage", "Encrypted Remote Access"],
    technologies: ["TeamViewer Tensor", "NinjaOne", "Zendesk", "Microsoft 365", "Apple Business Manager"],
    businessBenefits: [
      { metric: "< 15 min", label: "P1 Incident Triage", description: "Contractual commitment under signed Enterprise SLA agreement." },
      { metric: "85%+", label: "First Contact Fix", description: "Most common desktop and software issues resolved immediately." },
      { metric: "99.4%", label: "User CSAT Score", description: "Exceptional user satisfaction reported across thousands of tickets." },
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
    slaTier: "Full Outsourced SLA - P1 < 15 min",

    // SEO and Hero
    seoTitle: "Outsourced IT Support London | Business MSP | Devopstrio",
    seoDescription:
      "Comprehensive outsourced IT support in London. Complete IT department replacement for growing firms: vCIO advisory, 24/7 helpdesk, and predictable fees.",
    heroHeadline: "Complete Outsourced IT Department for Ambitious Companies",
    heroSubheadline:
      "Gain the capabilities of an enterprise IT director, security officer, and technical team for a fraction of the cost of in-house hiring.",
    heroCtas: {
      primary: { label: "Outsource Your IT", href: "/request-it-assessment" },
      secondary: { label: "Schedule 30-Min vCIO Discovery", href: "/request-consultation" },
    },
    claims: [
      {
        value: "Flat-Fee",
        label: "Predictable Monthly Retainer",
        classification: "contractual",
        disclaimer: "All-inclusive management covering helpdesk, infrastructure, and vCIO.",
        approved: true,
      },
      {
        value: "Zero",
        label: "Staff Turnover Exposure",
        classification: "operational",
        disclaimer: "Multi-engineer pod coverage ensures zero vacation or sickness gaps.",
        approved: true,
      },
      {
        value: "Quarterly",
        label: "vCIO Technology Roadmaps",
        classification: "operational",
        disclaimer: "Regular strategic reviews, IT budgeting, and architecture alignment.",
        approved: true,
      },
      {
        value: "100%",
        label: "Client Root Sovereignty",
        classification: "operational",
        disclaimer: "Client retains direct ownership of all software licenses and cloud accounts.",
        approved: true,
      },
    ],

    // Overview
    overviewParagraphs: [
      "Hiring an internal IT department is costly and risky. Employing a qualified IT Director, a Systems Administrator, and a Security Analyst quickly exceeds £250,000 in annual payroll alone—yet leaves you vulnerable whenever a key engineer is on leave, falls ill, or resigns.",
      "Devopstrio delivers an all-inclusive outsourced IT department. You receive senior strategic direction from an assigned Virtual CIO (vCIO), ongoing multi-tier workplace support, cloud infrastructure administration, and 24/7 cybersecurity monitoring under a single, transparent, and predictable monthly agreement.",
    ],
    challenges: [
      "Prohibitive costs of hiring full-time IT managers, network engineers, and security analysts in competitive job markets.",
      "Critical operational exposure and key-person dependency whenever a sole internal IT technician takes leave or resigns.",
      "Lack of executive strategic technology planning, leading to reactive patchwork fixes, security vulnerabilities, and technical debt.",
      "Runaway SaaS license sprawl and uncoordinated technology spending across fragmented departments.",
    ],
    solutionHeading: "Your Complete External Technology Department",
    solutionDescription:
      "Devopstrio acts as your full outsourced technology wing. You receive a dedicated Virtual CIO (vCIO) for strategy and budgeting, an assigned technical account manager, and access to our entire global pool of certified specialists.",
    differentiatorBullets: [
      "Dedicated Virtual CIO (vCIO) leadership without executive full-time payroll overhead",
      "Predictable, transparent flat monthly retainers covering unlimited support and maintenance",
      "Elimination of single-point-of-failure and employee turnover vulnerabilities",
      "Comprehensive technology lifecycle stewardship spanning cloud, security, and hardware",
    ],

    // Capabilities (6 Technical Workstreams)
    capabilities: [
      {
        number: "01",
        title: "Dedicated Virtual CIO (vCIO) Leadership",
        description:
          "Executive technology advisory, annual IT budgeting, digital transformation roadmaps, and alignment of IT investments with company growth milestones.",
        deliverables: [
          "Quarterly Business Reviews (QBRs) and executive roadmaps",
          "3-year capital expenditure (CapEx) and OpEx budget forecasting",
          "Board-level technology presentation and governance reporting",
        ],
        iconType: "identity",
      },
      {
        number: "02",
        title: "End-to-End Workplace User & Helpdesk Care",
        description:
          "Unlimited 24/7 support for all your staff, handling laptop issues, email permissions, cloud access, and application errors without per-ticket fees.",
        deliverables: [
          "Direct Slack, Teams, and phone engineer access",
          "Comprehensive employee onboarding and offboarding workflows",
          "Mobile Device Management (Intune/Jamf) policy administration",
        ],
        iconType: "helpdesk",
      },
      {
        number: "03",
        title: "Proactive Cloud & Infrastructure Stewardship",
        description:
          "Continuous health monitoring, capacity planning, automated patching, and management of Microsoft 365, Azure, AWS, and on-premises server infrastructure.",
        deliverables: [
          "24/7 follow-the-sun monitoring and automated alerting",
          "Silent out-of-hours OS and application patch deployments",
          "High-availability architecture and failover governance",
        ],
        iconType: "endpoint",
      },
      {
        number: "04",
        title: "Software License & SaaS Cost Governance",
        description:
          "Continuous discovery and auditing of software subscriptions to eliminate unused licenses, consolidate shadow IT, and optimize vendor contracts.",
        deliverables: [
          "Quarterly SaaS license utilization audits",
          "Consolidation of overlapping tools and productivity suites",
          "Negotiation support on enterprise software renewals",
        ],
        iconType: "patching",
      },
      {
        number: "05",
        title: "Hardware Procurement & Logistics Management",
        description:
          "End-to-end device procurement, asset tagging, secure courier delivery, and certified end-of-life disposal for laptops, workstations, and network gear.",
        deliverables: [
          "Pre-configured zero-touch laptop shipments to employees",
          "Asset inventory tracking and warranty lifecycle management",
          "Certified WEEE data destruction and disposal documentation",
        ],
        iconType: "lifecycle",
      },
      {
        number: "06",
        title: "Cybersecurity & Compliance Standardization",
        description:
          "Implementation and ongoing enforcement of enterprise security baselines, multi-factor authentication, endpoint protection, and audit readiness.",
        deliverables: [
          "Zero-Trust identity and Conditional Access enforcement",
          "Cyber Essentials and Cyber Essentials Plus alignment",
          "Automated vulnerability scanning and security health reporting",
        ],
        iconType: "security",
      },
    ],

    // Inclusions
    inclusions: [
      {
        title: "Executive Leadership & vCIO Advisory",
        description: "Strategic technology stewardship and long-term planning.",
        items: [
          "Dedicated senior Virtual CIO assigned to your leadership team",
          "Quarterly Business Reviews (QBRs) and technology roadmap alignment",
          "Annual IT operational budget and hardware replacement planning",
          "Software vendor governance, negotiations, and contract reviews",
          "Regulatory compliance alignment (Cyber Essentials, ISO 27001 practices)",
        ],
      },
      {
        title: "Complete Workplace & User Management",
        description: "Day-to-day operations supporting your entire team.",
        items: [
          "Unlimited 24/7/365 multi-tier helpdesk assistance for all staff",
          "Zero-touch employee onboarding and automated account deprovisioning",
          "Unified Endpoint Management across Windows, macOS, iOS, and Android",
          "Microsoft 365 and Google Workspace administration and security",
          "Scheduled onsite desk-side visits and emergency engineer dispatch",
        ],
      },
      {
        title: "Infrastructure, Cloud & Security Governance",
        description: "Robust foundation keeping your systems secure and online.",
        items: [
          "Proactive multi-cloud (Azure/AWS) and server infrastructure management",
          "Silent out-of-hours operating system and application security patching",
          "Automated cloud backup verification and annual disaster recovery tests",
          "Endpoint Detection and Response (EDR) managed threat containment",
          "100% Client Sovereignty: You retain direct root ownership of all accounts",
        ],
      },
    ],

    // Lifecycle
    lifecycleSteps: [
      {
        step: "01",
        title: "Comprehensive IT Discovery & Audit",
        description:
          "Complete discovery audit of all hardware assets, cloud subscriptions, network topology, security posture, and software licensing.",
        outcome: "Baseline Architecture & Vulnerability Audit Report",
      },
      {
        step: "02",
        title: "Strategic vCIO Roadmapping",
        description:
          "Collaboration with your executive team to identify operational bottlenecks, eliminate redundant tools, and formulate an annual IT budget.",
        outcome: "Approved 12-Month IT Strategic Roadmap",
      },
      {
        step: "03",
        title: "Environment Stabilization & Hardening",
        description:
          "Implementation of standardized MDM policies, Multi-Factor Authentication enforcement, silent patching automation, and documentation capture.",
        outcome: "Hardened, Standardized Technology Environment",
      },
      {
        step: "04",
        title: "Seamless Operational Transition",
        description:
          "Staff are onboarded into dedicated Slack and Teams helpdesk channels with clear escalation paths and zero operational disruption.",
        outcome: "100% Departmental Handover & Runbook Library",
      },
      {
        step: "05",
        title: "24/7 Managed Operations",
        description:
          "Continuous follow-the-sun monitoring, rapid incident response, proactive maintenance, and monthly service performance reporting.",
        outcome: "Guaranteed SLA Uptime & Frictionless Support",
      },
      {
        step: "06",
        title: "Quarterly Strategic Evolution",
        description:
          "Regular executive QBRs to review emerging technology, optimize cloud spend, update hardware refreshes, and scale IT alongside business growth.",
        outcome: "Continuous Innovation & Technical Debt Reduction",
      },
    ],

    // Technology
    techGroups: [
      {
        groupName: "Cloud & Productivity",
        technologies: ["Microsoft 365 E5", "Microsoft Azure", "Amazon Web Services", "Google Workspace"],
      },
      {
        groupName: "Endpoint & Identity",
        technologies: ["Microsoft Intune", "Microsoft Entra ID", "Jamf Pro", "Okta Identity"],
      },
      {
        groupName: "Cybersecurity & Defense",
        technologies: ["SentinelOne Complete", "CrowdStrike Falcon", "Cisco Meraki", "BitLocker / FileVault"],
      },
      {
        groupName: "Management & Telemetry",
        technologies: ["NinjaOne RMM", "IT Glue Documentation", "Zendesk Enterprise", "PowerBI Reporting"],
      },
    ],

    // Benefits
    benefits: [
      {
        metric: "Flat-Fee",
        label: "Predictable IT Investment",
        description:
          "All-inclusive monthly retainer eliminating unexpected repair bills and costly contractor rates.",
        classification: "contractual",
      },
      {
        metric: "Zero",
        label: "Key-Person Dependency",
        description:
          "Eliminate business vulnerability when solo internal IT staff fall ill, take leave, or resign.",
        classification: "operational",
      },
      {
        metric: "Quarterly",
        label: "vCIO Strategic Advisory",
        description:
          "Executive technology planning and budget forecasting aligned with your commercial growth.",
        classification: "operational",
      },
      {
        metric: "100%",
        label: "Client Root Sovereignty",
        description:
          "You retain root ownership of all hardware, licenses, and directories with zero proprietary lock-in.",
        classification: "operational",
      },
    ],

    // Industries
    industries: [
      {
        name: "Financial Services & FinTech",
        slug: "financial-services",
        description:
          "High-growth financial firms needing enterprise IT governance, FCA audit trails, and strict data confidentiality.",
        complianceTags: ["FCA Governance", "Cyber Essentials", "Audit Trail"],
        iconType: "finance",
      },
      {
        name: "Healthcare & Life Sciences",
        slug: "healthcare",
        description:
          "Medical practices and biotechnology companies requiring complete outsourced compliance and 24/7 system reliability.",
        complianceTags: ["Data Privacy", "NHS DSPT / UK GDPR", "Zero-Downtime"],
        iconType: "healthcare",
      },
      {
        name: "Legal & Professional Services",
        slug: "professional-services",
        description:
          "Law firms and consultancies requiring round-the-clock partner support, secure document vaults, and vCIO guidance.",
        complianceTags: ["Client Confidentiality", "vCIO Roadmaps", "24/7 Desk"],
        iconType: "legal",
      },
      {
        name: "High-Growth Tech & SaaS",
        slug: "technology-software",
        description:
          "Scale-ups that prefer to invest capital in product engineers rather than managing internal corporate IT departments.",
        complianceTags: ["Zero Overhead", "Fast Scaling", "Developer First"],
        iconType: "tech",
      },
    ],

    // Case study (P0 Content Governance compliant: representative operational blueprint)
    caseStudy: {
      type: "representative",
      industry: "High-Growth FinTech Scale-Up",
      clientProfile: "Representative Operational Blueprint (120 Employees across London & Remote)",
      challenge:
        "The company had grown from 20 to 120 employees without an internal IT team. The COO and lead developers were losing hours each week setting up laptops and managing SaaS licenses, while experiencing frequent email synchronization errors and unpatched laptops.",
      solution:
        "Devopstrio stepped in as their complete outsourced IT department. We deployed automated Microsoft Intune MDM, conducted a comprehensive SaaS license audit, and assigned a dedicated Virtual CIO who established a 3-year technology roadmap.",
      outcomes: [
        {
          stat: "100%",
          label: "Executive time recovered from routine IT firefighting and device onboarding",
        },
        {
          stat: "24/7/365",
          label: "Full operational helpdesk and infrastructure coverage established with zero hiring overhead",
        },
        {
          stat: "Zero",
          label: "Key-person dependency risk achieved through dedicated multi-engineer pod support",
        },
      ],
      authorizationVerified: false,
    },

    // FAQs
    faqs: [
      {
        question: "How does outsourced IT support compare to hiring an internal team?",
        answer:
          "Hiring an internal team requires recruiting an IT Director (£90k+), a Systems Administrator (£50k+), and a Helpdesk Technician (£35k+), plus recruitment fees, pensions, and equipment. Outsourcing to Devopstrio gives you an entire multi-disciplinary team, an executive vCIO, and 24/7 coverage for a predictable monthly fraction of that cost, with zero turnover risk.",
      },
      {
        question: "Can we transition from our current local IT provider easily?",
        answer:
          "Yes. Devopstrio executes a non-disruptive 30-day onboarding protocol. We perform a complete audit of your systems, safely capture administrative credentials, document network topology, and stage support channels with zero downtime or business disruption.",
      },
      {
        question: "Do we retain ownership of all our software licenses and cloud accounts?",
        answer:
          "Yes, 100%. Devopstrio operates under a strict principle of client root sovereignty. You retain primary billing and owner access to all your Microsoft 365, Azure, AWS, and domain registrar accounts. We manage your environment via delegated least-privilege administrative roles with zero vendor lock-in.",
      },
      {
        question: "What is the role of the Virtual CIO (vCIO)?",
        answer:
          "Your assigned vCIO serves as your executive technology advisor. They attend quarterly strategy reviews, evaluate emerging technologies, conduct SaaS spend audits, prepare annual IT budgets, and ensure your infrastructure complies with regulatory frameworks like Cyber Essentials.",
      },
      {
        question: "What happens if our company experiences sudden rapid growth?",
        answer:
          "Our outsourced model is completely elastic. Whether you hire 10 remote employees next month or open an overseas branch, your support model scales seamlessly. New user onboarding, hardware procurement, and security profiles deploy automatically without needing to recruit more internal staff.",
      },
      {
        question: "Is emergency onsite support included across the UK?",
        answer:
          "Yes. While 95%+ of issues are resolved immediately through our high-speed remote engineering desk, our agreement includes scheduled onsite maintenance and emergency engineer dispatch across Greater London and regional hubs.",
      },
    ],

    // Conversion
    finalCta: {
      heading: "Ready to Modernize Your Business with Outsourced IT Support?",
      description:
        "Schedule an obligation-free 30-minute architecture review with our London-based principal engineers or request an IT infrastructure audit.",
      primaryLabel: "Outsource Your IT",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Schedule 30-Min vCIO Discovery",
      secondaryHref: "/request-consultation",
    },

    // Base catalogue fields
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
      { metric: "Flat-Fee", label: "Predictable Cost", description: "Enterprise capability without the salaries, benefits, and training overhead." },
      { metric: "Zero", label: "Key-Person Risk", description: "Never leave your business exposed when staff are sick or on vacation." },
      { metric: "Quarterly", label: "vCIO Reviews", description: "Align technology investments directly with business growth goals." },
    ],
  },
  {
    id: "cloud-managed-services",
    slug: "cloud-managed-services",
    title: "Cloud Managed Services",
    category: "cloud",
    badge: "Azure, AWS, Google Cloud",
    iconName: "Cloud",
    shortDescription:
      "Day-to-day management of your cloud platform, whether you run on Microsoft Azure, AWS, or Google Cloud. Monitoring, patching, backups, security, and cost control handled by certified engineers.",
    slaTier: "Cloud Operations - 24/7 Monitoring",
    seoTitle: "Cloud Managed Services UK | Azure, AWS, GCP | Devopstrio",
    seoDescription:
      "Cloud managed services for UK businesses. 24/7 monitoring, patching, backups, security, and cost management for Microsoft Azure, AWS, and Google Cloud.",
    heroHeadline: "Cloud Managed Services for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Hand over the daily running of your cloud to certified engineers. We monitor, patch, secure, back up, and optimise your environment so your team can focus on the business.",
    heroCtas: {
      primary: { label: "Get a Cloud Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Cloud Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "24/7/365", label: "Monitoring and Response", classification: "operational", disclaimer: "Alerts from monitored cloud resources are received and actioned by on-shift engineers around the clock, including weekends and UK bank holidays.", approved: true },
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 incidents on in-scope cloud services, as defined in the service agreement.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Availability target for in-scope managed services where the architecture is deployed across multiple availability zones and agreed in the service agreement.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Cloud tenants, subscriptions, accounts and projects remain in the client's name; Devopstrio works through revocable role-based access.", approved: true },
    ],
    overviewParagraphs: [
      "Running a cloud platform well is continuous work. Virtual machines need patching, backups need testing, alerts need someone to respond at 3am, security settings drift as teams make changes, and the monthly bill creeps up unless someone is watching it. Most organisations do not have enough cloud engineers to cover all of this every day, and the work tends to slip behind project delivery.",
      "Devopstrio's cloud managed services take over that daily operation across Microsoft Azure, AWS and Google Cloud. We onboard your environment, fix the urgent gaps, then run it to an agreed service level: 24/7 monitoring and incident response, scheduled patching, verified backups, a maintained security baseline, change management and monthly cost and health reviews. Everything stays in your accounts, documented and codified, with one team accountable whichever cloud you use.",
    ],
    challenges: [
      "No dedicated cloud operations team, so monitoring, patching and backups depend on whoever has time that week.",
      "Alerts arriving out of hours with nobody on call to investigate, leaving issues to be found by users the next morning.",
      "Security posture and configuration drifting from the original design as resources are added through the portal.",
      "Running more than one cloud, with different tools, consoles and skills needed for each and no single view of health or cost.",
    ],
    solutionHeading: "One Team Running Your Cloud Every Day",
    solutionDescription:
      "We become your cloud operations team. Your environment is onboarded into our monitoring, patching and backup processes, documented in a runbook, and managed through Infrastructure as Code where possible. Incidents, changes and service requests go through one service desk, and you get a monthly report and review covering health, security, changes and cost across every cloud we manage.",
    differentiatorBullets: [
      "Certified engineers across Azure, AWS and Google Cloud under one contract, one SLA and one service desk",
      "Native cloud monitoring, backup and security tooling configured in your own accounts, so nothing is lost if you leave",
      "Restore tests on a schedule, with results recorded, rather than assuming backups work",
      "Changes made through change control and Infrastructure as Code to prevent configuration drift",
    ],
    capabilities: [
      {
        number: "01",
        title: "24/7 Monitoring and Incident Response",
        description: "Health, performance and availability monitoring across virtual machines, databases, networks and platform services, with alerts routed to on-shift engineers who investigate, resolve and escalate under defined runbooks.",
        deliverables: ["Alert rules and thresholds tuned per workload", "Incident runbooks and escalation paths", "Post-incident reports for P1 and P2 incidents"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Patching and Configuration Management",
        description: "Scheduled operating system and platform updates using Azure Update Manager, AWS Systems Manager Patch Manager and Google Cloud VM Manager, with configuration held in Terraform or Bicep and checked for drift.",
        deliverables: ["Agreed patch schedules and maintenance windows", "Monthly patch compliance report", "Configuration drift detection and remediation"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Backup, Recovery and Security Baseline",
        description: "Automated backups with immutable or soft-delete protection where supported, scheduled restore tests, and a security baseline covering identity and access, network controls and posture findings from Microsoft Defender for Cloud, AWS Security Hub and Google Security Command Center.",
        deliverables: ["Backup policy and retention aligned to recovery objectives", "Recorded restore test results", "Prioritised security posture remediation log"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Cost Control and Service Reporting",
        description: "Monthly cost reviews with rightsizing and reservation advice, budget alerts, and a service report covering incidents, changes, availability, security findings and spend, discussed in a regular review call.",
        deliverables: ["Budget alerts per subscription, account or project", "Monthly health, cost and incident report", "Service review with agreed improvement actions"],
        iconType: "default",
      },
      { number: "05", title: "Change and Service Request Management", description: "Handling changes and service requests through one service desk, with risk-assessed approvals, a shared change calendar and pre-approved standard changes delivered through Infrastructure as Code pipelines.", deliverables: ["Change calendar and approval workflow", "Catalogue of pre-approved standard changes", "Service request fulfilment against agreed targets"], iconType: "default" },
      { number: "06", title: "Capacity and Platform Lifecycle Management", description: "Tracking capacity trends per workload and keeping the platform current as providers retire services, operating system versions and virtual machine sizes, with upgrades planned well ahead of end-of-support dates.", deliverables: ["Capacity trend reports per workload", "End-of-support and service retirement register", "Planned upgrade schedule agreed with your team"], iconType: "default" },
    ],
    inclusions: [
      { title: "Operate", description: "Keeping the platform running.", items: ["24/7 monitoring and alert response", "Incident, change and service request handling", "Scheduled patching in agreed windows", "Runbooks for every managed workload"] },
      { title: "Protect", description: "Keeping it secure and recoverable.", items: ["Automated backups with scheduled restore tests", "Identity and access reviews", "Security posture monitoring and remediation", "Configuration drift detection"] },
      { title: "Improve", description: "Keeping it efficient.", items: ["Monthly cost and rightsizing review", "Budget and anomaly alerts", "Monthly service report and review call", "Prioritised improvement backlog"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cloud Assessment", description: "Reviewing your current Azure, AWS or Google Cloud setup, covering architecture, security, backups, monitoring and cost.", outcome: "Assessment report with urgent gaps and an agreed service scope." },
      { step: "02", title: "Onboarding and Remediation", description: "Setting up role-based access, monitoring, backup and patching, documenting the environment and fixing the urgent gaps found in the assessment.", outcome: "Environment ready for managed operation, with runbooks in place." },
      { step: "03", title: "Steady-State Operations", description: "Running the environment day to day: alert response, patching, backups, changes and service requests through one service desk.", outcome: "Stable, monitored platform operated to the agreed SLA." },
      { step: "04", title: "Review and Improvement", description: "Monthly reporting and service reviews covering health, incidents, security and cost, with improvements agreed and scheduled.", outcome: "Continuous improvement in reliability, security and spend." },
      { step: "05", title: "Quarterly Platform Health Check", description: "A deeper review beyond the monthly report: architecture against provider best practice, the end-of-support register, capacity trends and recurring incident themes, with findings added to the improvement backlog.", outcome: "A prioritised platform improvement plan for the next quarter." },
      { step: "06", title: "Annual Service and Roadmap Review", description: "Reviewing SLA performance, service scope and the year's incidents and changes, onboarding new workloads into management and agreeing the operational roadmap for the coming year.", outcome: "An updated service scope and operations roadmap for the year ahead." },
    ],
    techGroups: [
      { groupName: "Cloud Platforms", technologies: ["Microsoft Azure", "AWS", "Google Cloud"] },
      { groupName: "Monitoring and Security", technologies: ["Azure Monitor", "Amazon CloudWatch", "Google Cloud Observability", "Microsoft Defender for Cloud", "AWS Security Hub", "Security Command Center"] },
      { groupName: "Automation, Patching and Backup", technologies: ["Terraform", "Azure Update Manager", "AWS Systems Manager", "Azure Backup", "AWS Backup", "Google Cloud Backup and DR"] },
      { groupName: "Service Management and On-Call", technologies: ["ServiceNow", "Jira Service Management", "PagerDuty", "Microsoft Teams"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Cloud Operations Cover", description: "Engineers monitoring and responding to alerts around the clock, including weekends and bank holidays.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Response SLA", description: "Contractual response time for Priority 1 incidents on in-scope cloud services.", classification: "contractual" },
      { metric: "100%", label: "Account Sovereignty", description: "Every tenant, subscription, account and project stays in your name.", classification: "operational" },
      { metric: "Tested", label: "Restore Testing", description: "Scheduled restore tests with recorded results, so recovery is proven rather than assumed.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cloud operations run through documented change control, with incident records, backup test evidence and access reviews available for operational resilience and audit requirements.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Day-to-day management of clinical and research platforms with data kept in approved UK regions, tested backups and security baselines aligned to NHS data security expectations.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Round-the-clock operation of customer-facing production platforms across one or more clouds, so your engineers can focus on the product rather than patching and alert response.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    businessChallenges: [
      "No in-house cloud specialists to look after servers, networks, and storage day to day.",
      "Cloud bills rising every month with little visibility of what is driving the cost.",
      "Unclear security settings, missing backups, and patching that falls behind.",
      "Issues only noticed when users report them, with no out-of-hours cover.",
    ],
    devopstrioSolution:
      "Devopstrio takes responsibility for the daily operation of your cloud platform. We start with an assessment of your current setup, fix the urgent gaps, then run it for you: 24/7 monitoring and alerting, scheduled patching, verified backups, security baselines, and monthly cost reviews. You get one team and one point of contact, whichever cloud you use.",
    scopeOfServices: [
      { title: "24/7 Monitoring & Incident Response", description: "Health, performance, and availability monitoring with engineers responding to alerts around the clock." },
      { title: "Patching & Configuration Management", description: "Scheduled OS and platform updates, with configuration kept consistent using Infrastructure as Code." },
      { title: "Backup & Recovery", description: "Automated backups with regular restore tests so you know your data can be recovered." },
      { title: "Cloud Security Baseline", description: "Identity and access reviews, network controls, and security posture checks against best practice." },
      { title: "Cost Management & Rightsizing", description: "Monthly cost reviews, rightsizing, and reservation advice to keep spend under control." },
      { title: "Monthly Reporting & Service Reviews", description: "Clear reports on health, incidents, changes, and cost, with a regular review call." },
    ],
    keyCapabilities: [
      "Microsoft Azure, AWS & Google Cloud",
      "24/7 Monitoring & Alert Response",
      "Patching, Backups & Restore Testing",
      "Monthly Cost & Health Reviews",
    ],
    technologies: ["Microsoft Azure", "AWS", "Google Cloud", "Terraform", "Azure Monitor", "Amazon CloudWatch", "Microsoft Defender for Cloud"],
    businessBenefits: [
      { metric: "24/7", label: "Cloud Monitoring", description: "Problems picked up and handled around the clock, not when users complain." },
      { metric: "Monthly", label: "Cost Reviews", description: "Regular rightsizing and clear visibility of what drives your cloud bill." },
      { metric: "One Team", label: "For Any Cloud", description: "A single point of contact whether you run on Azure, AWS, or Google Cloud." },
    ],
    caseStudy: {
      type: "representative",
      industry: "Retail & E-Commerce",
      clientProfile: "Representative scenario: a UK online retailer with 150 staff running its storefront and order systems on AWS.",
      challenge: "A small engineering team was running AWS operations alongside product development, so patching fell behind and out-of-hours CloudWatch alarms went unanswered, including during peak trading weekends. Configuration was regularly changed through the console, and nobody had tested restoring the order database.",
      solution: "Devopstrio onboarded the AWS accounts into 24/7 monitoring with CloudWatch alarms routed to on-shift engineers and runbooks for the storefront and order services. Patching moved to AWS Systems Manager Patch Manager in agreed windows outside trading hours, backups were managed in AWS Backup with scheduled restore tests, and changes now go through Terraform and a change calendar with freezes around peak trading.",
      outcomes: [
        { stat: "24/7/365", label: "Alert response covering peak trading periods, weekends and bank holidays" },
        { stat: "< 15 min", label: "Contractual P1 response for in-scope storefront and order services" },
        { stat: "Tested", label: "Restore tests recorded for order and customer databases on a set schedule" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Which cloud platforms do you manage?", answer: "We manage Microsoft Azure, Amazon Web Services (AWS), and Google Cloud. Most clients use one main platform; if you use more than one, see our Multi-Cloud Managed Services." },
      { question: "What is the difference between cloud managed services and cloud consulting?", answer: "Consulting is project-based advice and design. Cloud managed services is the ongoing, day-to-day running of your environment: monitoring, patching, backups, security, and cost control." },
      { question: "Do we keep access to our own cloud account?", answer: "Yes. Your cloud accounts and subscriptions stay in your name. We are given role-based access to manage them, and it can be removed at any time." },
      { question: "How do we get started?", answer: "We begin with a cloud assessment to review your current setup, security, and costs, then agree a service scope and onboarding plan." },
      { question: "Can you manage more than one cloud under one contract?", answer: "Yes. Azure, AWS, Google Cloud and on-premises estates can sit under a single agreement with one SLA, one service desk and one monthly report, so you are not juggling separate providers for each platform." },
      { question: "Can you take over from our current cloud provider?", answer: "Yes. We run a structured handover: we review your current environment and contracts, document what exists, set up monitoring and access, and run alongside the outgoing provider until the transition is complete." },
    ],
    finalCta: {
      heading: "Hand Over the Running of Your Cloud",
      description: "Tell us which clouds you run and we will propose a single managed service for all of them. Start with a free cloud assessment or a 30-minute call with a cloud engineer.",
      primaryLabel: "Get a Cloud Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Cloud Engineer",
      secondaryHref: "/request-consultation",
    },
    relatedServices: ["managed-finops", "backup-disaster-recovery", "microsoft-365-management"],
  },
  {
    id: "cloud-consulting",
    slug: "cloud-consulting",
    title: "Cloud Consulting",
    category: "cloud",
    badge: "Azure, AWS, Google Cloud",
    iconName: "Lightbulb",
    shortDescription:
      "Hands-on cloud consulting across Azure, AWS and Google Cloud: assessments, landing zones, design and build support, fixed-scope projects and fractional cloud architects.",
    slaTier: "Consulting - Fixed-Scope Engagements",
    seoTitle: "Cloud Consulting Services UK | Azure, AWS, GCP | Devopstrio",
    seoDescription:
      "Cloud consulting services for UK organisations. Assessments, landing zones, design and build support and fractional cloud architects for Azure, AWS and GCP.",
    heroHeadline: "Cloud Consulting Services for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Senior cloud engineers who assess, design and build alongside your team. Fixed-scope projects with clear deliverables, or a fractional cloud architect when you need ongoing expertise without a full-time hire.",
    heroCtas: {
      primary: { label: "Request a Cloud Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Cloud Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "Fixed-scope", label: "Engagement Model", classification: "operational", disclaimer: "Projects are scoped with agreed deliverables, milestones and acceptance criteria before work starts.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "All work is delivered into cloud accounts, subscriptions and repositories owned by the client.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Infrastructure delivered as code using open tooling such as Terraform and OpenTofu, with full documentation handed over.", approved: true },
      { value: "Audit-ready", label: "Design Documentation", classification: "operational", disclaimer: "Architecture decision records, diagrams and runbooks are delivered with every engagement.", approved: true },
    ],
    overviewParagraphs: [
      "Many cloud projects stall not for lack of ambition but for lack of specialist hands. Internal teams are busy running the business, and the work that sets a cloud platform up properly, such as a well-structured landing zone, identity and network design, or a realistic assessment of what to move first, needs experience that is hard to hire for a few months at a time.",
      "Devopstrio provides that experience as hands-on consulting. Our engineers assess your current estate, design and build landing zones on Azure, AWS or Google Cloud, support your team through delivery, and hand over documented, code-based infrastructure your people can run. Work is delivered as fixed-scope projects or through a fractional cloud architect retained for a set number of days each month.",
    ],
    challenges: [
      "No one in-house has built a production cloud foundation before, so early design decisions carry real risk.",
      "Cloud accounts and subscriptions grew organically, with inconsistent networking, identity and naming.",
      "Projects need senior architecture input for a few months, not a permanent headcount.",
      "Previous consultants left slide decks rather than working, documented infrastructure.",
    ],
    solutionHeading: "Consultants Who Build, Not Just Advise",
    solutionDescription:
      "Every engagement ends with working, version-controlled infrastructure and documentation in your own accounts, plus a team that understands how it was built and why.",
    differentiatorBullets: [
      "Landing zones built from the published reference patterns of each cloud: Azure landing zones, AWS Control Tower and Google Cloud's enterprise foundations",
      "Infrastructure delivered as Terraform or OpenTofu in your repositories, with pipelines to deploy it",
      "Pairing and knowledge transfer with your engineers built into the plan, not left to the final week",
      "Fixed-scope statements of work with clear acceptance criteria, or flexible fractional architect days",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cloud Readiness and Estate Assessment",
        description: "Reviewing your current infrastructure, applications, identity, network and security posture to produce a clear picture of what exists and what needs to change.",
        deliverables: ["Current-state inventory and dependency map", "Gap analysis against cloud best practice", "Prioritised recommendations and effort estimates"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Landing Zone Design and Build",
        description: "Designing and deploying a secure, governed foundation: account or subscription structure, identity, hub networking, policy, logging and connectivity to on-premises.",
        deliverables: ["Landing zone architecture and decision records", "Infrastructure as code modules and deployment pipelines", "Guardrail policies and central logging"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Design and Build Support",
        description: "Working inside your delivery team on specific workloads, from platform services and containers to networking and data, unblocking design questions and building alongside your engineers.",
        deliverables: ["Workload reference architectures", "Peer-reviewed infrastructure code", "Pairing sessions and handover notes"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Fractional Cloud Architect",
        description: "A named senior architect retained for an agreed number of days per month to own technical direction, review designs and guide your team between projects.",
        deliverables: ["Monthly architecture review and backlog", "Design authority for new workloads", "Technical input to roadmap and vendor decisions"],
        iconType: "default",
      },
      { number: "05", title: "Proof of Concept and Pilot Delivery", description: "Time-boxed proofs of concept that test a cloud service, design or migration approach in a sandbox before you commit budget, with success criteria agreed up front.", deliverables: ["Proof of concept scope and success criteria", "Working pilot in a sandbox subscription, account or project", "Findings report with a go or no-go recommendation"], iconType: "default" },
      { number: "06", title: "Cloud Skills Enablement", description: "Structured upskilling for your engineers on the platform we have built together, combining hands-on workshops, pairing on real tickets and a learning plan aligned to each provider's certification paths.", deliverables: ["Skills assessment of your cloud team", "Hands-on workshops using your own environment", "Learning plan aligned to Azure, AWS or Google Cloud certifications"], iconType: "default" },
    ],
    inclusions: [
      { title: "Assess", description: "Understanding where you are.", items: ["Discovery workshops with technical and business stakeholders", "Estate inventory and dependency mapping", "Security, identity and network review", "Prioritised findings report"] },
      { title: "Design and Build", description: "Delivering the foundation and workloads.", items: ["Landing zone design and deployment", "Infrastructure as code and CI/CD pipelines", "Workload architecture and build support", "Testing against agreed acceptance criteria"] },
      { title: "Hand Over", description: "Making sure your team can run it.", items: ["Architecture decision records and diagrams", "Operational runbooks", "Knowledge transfer and pairing sessions", "Optional transition to managed services"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Scope and Discovery", description: "Agreeing objectives, constraints and success criteria, then reviewing the current estate and team capability.", outcome: "Statement of work with deliverables, timeline and acceptance criteria." },
      { step: "02", title: "Design", description: "Producing the target architecture, landing zone design and decision records, reviewed with your stakeholders.", outcome: "Approved design ready to build." },
      { step: "03", title: "Build and Validate", description: "Delivering infrastructure as code through pipelines into your accounts and testing it against the agreed criteria.", outcome: "Working, documented infrastructure in your environment." },
      { step: "04", title: "Handover and Next Steps", description: "Knowledge transfer, runbooks and a recommended plan for what comes next, whether that is in-house operation, further consulting or managed services.", outcome: "A team that owns and understands the platform." },
      { step: "05", title: "Post-Handover Support", description: "A defined period after handover in which our engineers answer questions, review your team's first changes and fix any defects in the delivered code.", outcome: "A confident team making its own changes to the platform." },
      { step: "06", title: "Follow-Up Review", description: "Revisiting the platform at an agreed point after handover to check how it has evolved, identify drift from the original design and recommend the next phase of work.", outcome: "A short review report and a recommended next step." },
    ],
    techGroups: [
      { groupName: "Landing Zone Patterns", technologies: ["Azure Landing Zones (Cloud Adoption Framework)", "AWS Control Tower", "Landing Zone Accelerator on AWS", "Google Cloud Enterprise Foundations Blueprint"] },
      { groupName: "Infrastructure as Code", technologies: ["Terraform", "OpenTofu", "Bicep", "AWS CloudFormation", "GitHub Actions", "Azure DevOps Pipelines"] },
      { groupName: "Identity and Governance", technologies: ["Microsoft Entra ID", "AWS IAM Identity Center", "Google Cloud IAM", "Azure Policy", "AWS Organizations SCPs", "Google Cloud Organization Policy"] },
      { groupName: "Hybrid Connectivity", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "Google Cloud Interconnect", "Azure Virtual WAN", "AWS Transit Gateway"] },
    ],
    benefits: [
      { metric: "Fixed-scope", label: "Predictable Delivery", description: "Clear deliverables and acceptance criteria agreed before work begins.", classification: "operational" },
      { metric: "100%", label: "Your Accounts, Your Code", description: "Everything we build lives in cloud accounts and repositories you own.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open, documented infrastructure as code that any competent team can maintain.", classification: "operational" },
      { metric: "Audit-ready", label: "Design Documentation", description: "Architecture decision records, diagrams and runbooks delivered with every engagement.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Landing zones with segregation, logging and guardrails designed to support FCA and PRA expectations on outsourcing and operational resilience.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Cloud foundations with UK data residency, controlled access to patient and research data and evidence for the NHS Data Security and Protection Toolkit.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Multi-account and multi-environment designs that let product teams ship quickly while keeping tenants isolated and costs attributable.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Education & Academia",
      clientProfile: "Representative scenario: a UK university whose central IT team supports research computing across several academic departments.",
      challenge: "Research groups had opened their own Azure subscriptions over several years, each with different identity setups, networking and naming, and no central logging. Central IT needed a governed foundation that met funders' data handling requirements without slowing researchers down.",
      solution: "Devopstrio assessed the existing subscriptions, then designed and built an Azure landing zone with management groups, Microsoft Entra ID, hub networking, Azure Policy guardrails and central logging, all delivered as Terraform through pipelines in the university's repositories. Our engineers paired with the central IT team throughout, and a fractional cloud architect now reviews new research workloads before they are onboarded.",
      outcomes: [
        { stat: "100%", label: "Landing zone code, pipelines and documentation held in university-owned repositories" },
        { stat: "Audit-ready", label: "Architecture decision records and runbooks handed over to central IT" },
        { stat: "Zero", label: "Proprietary tooling left behind, with everything delivered as open infrastructure as code" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is the difference between cloud consulting and cloud strategy?", answer: "Cloud strategy works at board and executive level: business case, roadmap, provider choice and operating model. Cloud consulting is the hands-on technical work that follows, such as assessments, landing zone builds and design and build support on specific workloads." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We build landing zones and workloads on all three, using each provider's own reference patterns: Azure landing zones from the Microsoft Cloud Adoption Framework, AWS Control Tower and the Landing Zone Accelerator, and Google Cloud's enterprise foundations blueprint. If you run more than one, we design consistent identity, networking and policy across them." },
      { question: "What is a fractional cloud architect?", answer: "A named senior architect retained for an agreed number of days each month. They act as your design authority, review new workloads, guide your engineers and advise on technical decisions, without the cost of a full-time hire." },
      { question: "Will our team be able to run what you build?", answer: "That is the aim of every engagement. We deliver infrastructure as code in your repositories, write decision records and runbooks, and pair with your engineers throughout so the knowledge stays with you." },
      { question: "Can you run the platform for us after the project?", answer: "Yes, if you want us to. Many clients move from a consulting project into our Cloud Managed Services, but there is no obligation; the handover is designed so your own team or another provider can take over." },
    ],
    finalCta: {
      heading: "Get Senior Cloud Engineers on Your Project",
      description: "Tell us what you are trying to build or fix and we will propose a fixed-scope engagement or fractional architect arrangement. Start with a cloud assessment or a 30-minute call with an architect.",
      primaryLabel: "Request a Cloud Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Cloud Architect",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "No in-house experience building a production cloud foundation.",
      "Organically grown cloud accounts with inconsistent identity, networking and naming.",
      "Short-term need for senior architecture skills without a permanent hire.",
      "Past consulting engagements that left documents instead of working infrastructure.",
    ],
    devopstrioSolution:
      "Devopstrio delivers hands-on cloud consulting across Azure, AWS and Google Cloud. We assess your estate, design and build landing zones, support your team on specific workloads and provide fractional cloud architects, always handing over documented infrastructure as code in your own accounts.",
    scopeOfServices: [
      { title: "Cloud Readiness Assessment", description: "Inventory, gap analysis and prioritised recommendations for your current estate." },
      { title: "Landing Zone Design and Build", description: "Secure, governed cloud foundations built as code from each provider's reference patterns." },
      { title: "Design and Build Support", description: "Senior engineers working inside your team on specific workloads." },
      { title: "Fractional Cloud Architect", description: "A named architect retained monthly as your technical design authority." },
    ],
    keyCapabilities: [
      "Azure, AWS and Google Cloud Landing Zones",
      "Fixed-Scope Consulting Projects",
      "Fractional Cloud Architects",
      "Infrastructure as Code Handover",
    ],
    technologies: ["Microsoft Azure", "AWS", "Google Cloud", "Terraform", "OpenTofu", "AWS Control Tower", "Azure Landing Zones"],
    businessBenefits: [
      { metric: "Fixed-scope", label: "Predictable Delivery", description: "Agreed deliverables and acceptance criteria before work starts." },
      { metric: "100%", label: "Client Ownership", description: "All infrastructure and code delivered into your own accounts." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open tooling and full documentation handed over." },
    ],
    relatedServices: ["cloud-strategy", "cloud-architecture-review", "cloud-migration"],
  },
  {
    id: "cloud-strategy",
    slug: "cloud-strategy",
    title: "Cloud Strategy",
    category: "cloud",
    badge: "Board-Level Advisory",
    iconName: "Compass",
    shortDescription:
      "Cloud strategy consulting for boards and executive teams: business case, adoption roadmap, provider selection, operating model, skills and regulatory risk.",
    slaTier: "Advisory - Executive Engagement",
    seoTitle: "Cloud Strategy Consulting UK | Devopstrio",
    seoDescription:
      "Cloud strategy consulting for UK boards and executives. Business case, adoption roadmap, provider selection, operating model and operational resilience.",
    heroHeadline: "Cloud Strategy Consulting for Boards and Executive Teams",
    heroSubheadline:
      "A clear, defensible plan for how your organisation uses cloud: why, which provider, in what order, with what people and how risk and regulation are managed.",
    heroCtas: {
      primary: { label: "Request a Strategy Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an Executive Briefing", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Provider recommendations are based on your requirements; Devopstrio does not resell cloud consumption tied to a single provider.", approved: true },
      { value: "Board-ready", label: "Strategy Outputs", classification: "operational", disclaimer: "Business case, roadmap and risk assessment prepared for executive and board review.", approved: true },
      { value: "Audit-ready", label: "Regulatory Mapping", classification: "operational", disclaimer: "Strategy decisions documented against relevant regulatory expectations, such as FCA and PRA operational resilience and outsourcing requirements.", approved: true },
      { value: "100%", label: "Client Ownership", classification: "operational", disclaimer: "All strategy documents, models and decision records belong to the client.", approved: true },
    ],
    overviewParagraphs: [
      "Cloud decisions now shape cost, resilience, regulatory exposure and the skills an organisation needs for years ahead. Yet many cloud programmes start with a technical project rather than an agreed strategy, and boards are left asking why spend is rising, which risks have been accepted and whether the chosen provider was the right one.",
      "Devopstrio helps executive teams answer those questions before committing. We build the business case, define an adoption roadmap, run a structured provider selection across Azure, AWS and Google Cloud, design the target operating model and skills plan, and map the strategy against regulatory expectations such as FCA and PRA operational resilience rules. The result is a plan your board can approve and your technical teams can deliver.",
    ],
    challenges: [
      "The board is asked to fund cloud adoption without a clear business case or measurable outcomes.",
      "Provider choice is being driven by existing relationships or one team's preference rather than requirements.",
      "Regulators expect firms to understand concentration risk, exit plans and impact tolerances for important business services.",
      "IT, finance and the business disagree on whether to commit to one cloud or spread across several.",
    ],
    solutionHeading: "A Strategy Your Board Can Approve",
    solutionDescription:
      "We connect business objectives, financial analysis, risk and regulation, and technical reality into one coherent cloud strategy with clear decisions, owners and milestones.",
    differentiatorBullets: [
      "Structured on the published cloud adoption frameworks from Microsoft, AWS and Google Cloud, without bias towards any one provider",
      "Business case built with your finance team, covering costs, benefits, risks and timing",
      "Regulatory considerations, including FCA and PRA operational resilience, outsourcing and exit planning, addressed from the start",
      "Clear guidance on single cloud, multi-cloud and hybrid, based on your workloads rather than fashion",
    ],
    capabilities: [
      {
        number: "01",
        title: "Business Case and Investment Planning",
        description: "Defining the strategic drivers, expected benefits, costs and risks of cloud adoption, and shaping them into an investment case the board can assess.",
        deliverables: ["Strategic objectives and success measures", "Multi-year business case with costs and benefits", "Executive summary for board approval"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Provider Selection and Cloud Model",
        description: "Evaluating Azure, AWS and Google Cloud against your requirements, and deciding between single cloud, multi-cloud and hybrid for each workload group.",
        deliverables: ["Weighted provider evaluation", "Single, multi-cloud and hybrid decision rationale", "Commercial and licensing considerations"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Adoption Roadmap and Operating Model",
        description: "Sequencing the move to cloud in waves, and defining how cloud will be run: governance, roles, platform team, FinOps and supplier responsibilities.",
        deliverables: ["Phased adoption roadmap", "Target operating model and RACI", "Skills gap analysis and training plan"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Risk, Resilience and Regulatory Alignment",
        description: "Assessing concentration and third-party risk, exit strategy, data residency and operational resilience, and documenting how the strategy meets regulatory expectations.",
        deliverables: ["Cloud risk register", "Regulatory mapping, including FCA PS21/3 and PRA SS2/21 where applicable", "Exit and stressed-exit strategy outline"],
        iconType: "default",
      },
      { number: "05", title: "Sustainability and Carbon Strategy", description: "Linking cloud decisions to your environmental commitments: comparing how each provider reports emissions, and setting guidance on region choice and workload placement that supports your net zero reporting.", deliverables: ["Cloud sustainability objectives linked to corporate targets", "Comparison of provider carbon reporting", "Region and workload placement guidance"], iconType: "default" },
      { number: "06", title: "Data and AI Readiness", description: "Assessing how the cloud strategy supports your data and AI ambitions: where data will sit, which provider AI services fit your use cases, and what governance and skills must be in place before adoption.", deliverables: ["Data and AI use-case inventory", "Provider AI service fit assessment", "Data governance and skills prerequisites"], iconType: "default" },
    ],
    inclusions: [
      { title: "Understand", description: "Where the organisation is today.", items: ["Executive and stakeholder interviews", "Current IT estate and cost baseline", "Strategic drivers and constraints", "Regulatory and contractual obligations"] },
      { title: "Decide", description: "The choices that shape the programme.", items: ["Business case and investment options", "Provider evaluation and selection", "Single, multi-cloud or hybrid model", "Risk appetite and resilience requirements"] },
      { title: "Plan", description: "How the strategy will be delivered.", items: ["Phased adoption roadmap", "Target operating model and governance", "Skills and sourcing plan", "Board presentation and decision log"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery", description: "Interviewing executives and key stakeholders, and reviewing the current estate, costs, contracts and regulatory obligations.", outcome: "Shared understanding of drivers, constraints and starting point." },
      { step: "02", title: "Options Analysis", description: "Developing and comparing strategic options, including provider choice and the balance of single cloud, multi-cloud and hybrid.", outcome: "Evaluated options with costs, benefits and risks." },
      { step: "03", title: "Strategy and Business Case", description: "Building the recommended strategy, business case, operating model and risk assessment with your finance and risk teams.", outcome: "Board-ready cloud strategy and investment case." },
      { step: "04", title: "Roadmap and Mobilisation", description: "Turning the strategy into a phased roadmap with owners, milestones and governance, ready for delivery.", outcome: "An approved plan your teams can start delivering." },
      { step: "05", title: "Strategy Assurance Review", description: "Checking early delivery against the approved business case at the first major milestone, confirming decisions still hold and flagging where assumptions have changed.", outcome: "Confirmation to the board that the programme is on course, or a clear case for adjustment." },
      { step: "06", title: "Annual Strategy Refresh", description: "Revisiting provider decisions, regulatory changes, the risk register and the business case each year, and updating the roadmap for the next phase of adoption.", outcome: "A current cloud strategy the board re-approves each year." },
    ],
    techGroups: [
      { groupName: "Adoption Frameworks", technologies: ["Microsoft Cloud Adoption Framework", "AWS Cloud Adoption Framework (AWS CAF)", "Google Cloud Adoption Framework", "FinOps Foundation Framework"] },
      { groupName: "Assessment and Planning Tools", technologies: ["Azure Migrate", "AWS Migration Evaluator", "Google Cloud Migration Center", "AWS Migration Hub"] },
      { groupName: "Regulatory and Risk References", technologies: ["FCA PS21/3 Operational Resilience", "PRA SS2/21 Outsourcing and Third-Party Risk", "UK Critical Third Parties Regime", "NCSC Cloud Security Principles"] },
      { groupName: "Sustainability Reporting", technologies: ["Azure Carbon Optimization", "Microsoft Emissions Impact Dashboard", "AWS Customer Carbon Footprint Tool", "Google Cloud Carbon Footprint"] },
    ],
    benefits: [
      { metric: "Board-ready", label: "Clear Decisions", description: "A documented strategy and business case your board can review and approve.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Provider-neutral advice, with exit planning built into the strategy.", classification: "operational" },
      { metric: "Audit-ready", label: "Regulatory Evidence", description: "Decisions recorded against the regulatory expectations that apply to you.", classification: "operational" },
      { metric: "Provider-neutral", label: "Like-for-Like Evaluation", description: "Azure, AWS and Google Cloud assessed against the same weighted criteria, with the rationale recorded.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cloud strategies that address FCA and PRA operational resilience, impact tolerances for important business services, outsourcing notification and stressed-exit planning.", complianceTags: ["FCA PS21/3", "PRA SS2/21", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Strategies that balance clinical system resilience, UK data residency and research collaboration, aligned with NHS guidance on cloud use.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Provider and architecture decisions that support product growth, customer data residency requirements and healthy gross margins.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Energy, Utilities & Cleantech",
      clientProfile: "Representative scenario: a UK renewable energy operator with 600 staff running both corporate and operational systems.",
      challenge: "A data centre lease review forced the board to decide on cloud investment, but the corporate IT team favoured Azure while the data team had built on AWS, and there was no agreed business case. Directors also wanted to understand concentration risk, exit options and how cloud choices would affect the company's net zero reporting.",
      solution: "Devopstrio ran a provider-neutral evaluation for each workload group, built the business case with the finance team, and designed a target operating model covering governance, roles and skills. The strategy included a cloud risk register with exit planning for each provider decision and sustainability objectives tied to the company's emissions reporting.",
      outcomes: [
        { stat: "Board-ready", label: "Cloud strategy and business case presented for board approval" },
        { stat: "Audit-ready", label: "Risk register and exit strategy documented for each workload group" },
        { stat: "Zero", label: "Lock-in accepted by default, with exit planning built into every provider decision" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Should we use one cloud provider or several?", answer: "It depends on your workloads, skills and risk appetite. A single primary cloud is simpler to run and govern; multi-cloud can reduce concentration risk or give access to specific services, but adds cost and complexity. We assess this per workload group and document the rationale so the board understands the trade-off." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes, and that independence matters in strategy work. We evaluate all three against your requirements using each provider's own adoption framework, and we do not resell consumption tied to one provider, so the recommendation reflects your needs rather than a commercial arrangement." },
      { question: "How does cloud strategy address FCA and PRA operational resilience?", answer: "For regulated firms we map important business services to the cloud services that support them, consider impact tolerances, concentration and third-party risk, outsourcing notification and exit planning, and record how the strategy meets the expectations in FCA PS21/3 and PRA SS2/21. We work alongside your compliance and risk teams rather than replacing legal advice." },
      { question: "How long does a cloud strategy engagement take?", answer: "It depends on the size of the organisation and the decisions involved. We agree the scope, stakeholders and timeline at the start, and structure the work so early findings are shared with executives as they emerge rather than only at the end." },
      { question: "What happens after the strategy is approved?", answer: "You receive a phased roadmap with owners and milestones. Your teams can deliver it, or Devopstrio can support delivery through cloud consulting, migration and managed services." },
    ],
    finalCta: {
      heading: "Give Your Board a Clear Cloud Strategy",
      description: "Tell us what decisions your organisation is facing and we will propose a strategy engagement scoped to them. Start with a strategy assessment or an executive briefing.",
      primaryLabel: "Request a Strategy Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Book an Executive Briefing",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Cloud funding requested without a clear business case or measurable outcomes.",
      "Provider choice driven by habit or preference rather than requirements.",
      "Regulatory expectations on resilience, concentration risk and exit planning.",
      "Disagreement over single cloud, multi-cloud and hybrid approaches.",
    ],
    devopstrioSolution:
      "Devopstrio provides provider-neutral cloud strategy consulting for boards and executive teams. We build the business case, select the right provider and cloud model, define the adoption roadmap, operating model and skills plan, and align the strategy with regulatory expectations such as FCA and PRA operational resilience.",
    scopeOfServices: [
      { title: "Business Case", description: "Strategic drivers, costs, benefits and risks shaped into an investment case." },
      { title: "Provider Selection", description: "Structured evaluation of Azure, AWS and Google Cloud, and the single, multi-cloud or hybrid decision." },
      { title: "Roadmap and Operating Model", description: "Phased adoption plan, governance, roles and skills." },
      { title: "Risk and Regulation", description: "Operational resilience, third-party risk and exit planning." },
    ],
    keyCapabilities: [
      "Board-Level Cloud Business Cases",
      "Provider-Neutral Selection",
      "Target Operating Model Design",
      "Operational Resilience Alignment",
    ],
    technologies: ["Microsoft Cloud Adoption Framework", "AWS CAF", "Google Cloud Adoption Framework", "Azure Migrate", "AWS Migration Evaluator", "Google Cloud Migration Center"],
    businessBenefits: [
      { metric: "Board-ready", label: "Strategy Outputs", description: "A plan executives can approve with confidence." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Independent advice with exit planning included." },
      { metric: "Audit-ready", label: "Regulatory Mapping", description: "Decisions documented against applicable regulation." },
    ],
    relatedServices: ["cloud-tco-assessment", "cloud-consulting", "cloud-governance"],
  },
  {
    id: "cloud-architecture-review",
    slug: "cloud-architecture-review",
    title: "Cloud Architecture Review",
    category: "cloud",
    badge: "Well-Architected Reviews",
    iconName: "ClipboardCheck",
    shortDescription:
      "Independent Well-Architected reviews of your Azure, AWS and Google Cloud workloads, with prioritised high-risk findings and a practical remediation roadmap.",
    slaTier: "Assessment - Fixed-Scope Review",
    seoTitle: "Well-Architected Review | Cloud Architecture | Devopstrio",
    seoDescription:
      "Independent well-architected and cloud architecture reviews for Azure, AWS and Google Cloud. High-risk findings, remediation roadmap and pre-launch checks.",
    heroHeadline: "Independent Well-Architected Cloud Architecture Reviews",
    heroSubheadline:
      "An objective assessment of your workloads against the Azure, AWS and Google Cloud Well-Architected Frameworks, with clear findings ranked by risk and a plan to fix them.",
    heroCtas: {
      primary: { label: "Request an Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Cloud Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "Fixed-scope", label: "Review Engagement", classification: "operational", disclaimer: "Workloads in scope, review depth and deliverables agreed before the review starts.", approved: true },
      { value: "Independent", label: "Objective Findings", classification: "operational", disclaimer: "Reviews are carried out by architects who did not design or build the workload under review.", approved: true },
      { value: "Audit-ready", label: "Findings Report", classification: "operational", disclaimer: "Findings documented by pillar and risk level, with evidence and recommended remediation.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Reviews use read-only access to client-owned accounts; findings and review data remain with the client.", approved: true },
    ],
    overviewParagraphs: [
      "Cloud workloads drift from good design over time. Features are added under deadline, temporary fixes become permanent, and the people who made the original decisions move on. The result is hidden risk: single points of failure, overly broad access, untested recovery, and spend that no longer matches demand.",
      "A Well-Architected review brings that risk into view. Devopstrio architects assess your workloads against the published frameworks from Microsoft, AWS and Google Cloud, covering reliability, security, cost, operational excellence, performance and sustainability. You receive findings ranked by risk, with evidence, and a remediation roadmap your team can act on. We also run design reviews before launch, so issues are caught while they are cheap to fix.",
    ],
    challenges: [
      "Nobody has looked at the architecture as a whole since it went live.",
      "Leadership, auditors or customers are asking for evidence that critical workloads are resilient and secure.",
      "A major launch, migration or funding round is coming and the platform has not been independently checked.",
      "Previous reviews produced long lists of issues with no prioritisation or plan.",
    ],
    solutionHeading: "Findings You Can Act On",
    solutionDescription:
      "We focus on the issues that carry real risk to your business, explain why they matter and set out a sequenced plan to fix them, rather than handing over an unranked checklist.",
    differentiatorBullets: [
      "Reviews against the Azure Well-Architected Framework, AWS Well-Architected Framework and Google Cloud Well-Architected Framework",
      "Findings classified as high, medium or low risk, with evidence from your environment",
      "Workload-specific lenses where relevant, such as serverless, containers, SaaS, financial services or AI and machine learning",
      "Pre-launch design reviews that check an architecture before it reaches production",
    ],
    capabilities: [
      {
        number: "01",
        title: "Well-Architected Workload Review",
        description: "A structured review of one or more workloads across every framework pillar, combining stakeholder interviews, architecture walkthroughs and evidence from the environment.",
        deliverables: ["Pillar-by-pillar assessment", "High, medium and low risk findings", "Review recorded in the provider's Well-Architected tooling where applicable"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Configuration and Evidence Analysis",
        description: "Read-only analysis of the live environment using native advisory and posture tools to verify what interviews describe and surface issues people may not know about.",
        deliverables: ["Advisor and posture findings mapped to pillars", "Identity, network and data protection review", "Backup, recovery and resilience configuration check"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Remediation Roadmap",
        description: "Turning findings into a sequenced plan with effort estimates, owners and dependencies, prioritised by business risk.",
        deliverables: ["Prioritised remediation backlog", "Quick wins and longer-term improvements", "Executive summary of risk position"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Pre-Launch Design Review",
        description: "Reviewing proposed architectures before build or go-live, so reliability, security and cost issues are fixed in design rather than in production.",
        deliverables: ["Design review against framework pillars", "Go-live readiness checklist", "Design changes and decision records"],
        iconType: "default",
      },
      { number: "05", title: "Resilience and Failure Mode Analysis", description: "Working through how each critical component of a workload could fail, which availability zone or regional dependencies it relies on, and whether the design actually meets the recovery objectives the business expects.", deliverables: ["Failure mode analysis per critical component", "Single points of failure register", "Recovery objective gap analysis"], iconType: "default" },
      { number: "06", title: "Landing Zone and Shared Foundation Review", description: "Reviewing the shared platform beneath your workloads, including account or subscription structure, identity, network topology, policy and logging, against each provider's landing zone guidance to find issues that affect many workloads at once.", deliverables: ["Foundation review against provider landing zone guidance", "Systemic findings affecting multiple workloads", "Recommended changes to the shared platform"], iconType: "default" },
    ],
    inclusions: [
      { title: "Review", description: "Understanding the workload.", items: ["Stakeholder and engineering interviews", "Architecture walkthrough and diagrams", "Pillar-by-pillar framework questions", "Workload-specific lenses where relevant"] },
      { title: "Verify", description: "Checking the evidence.", items: ["Read-only configuration analysis", "Native advisor and security posture findings", "Resilience and recovery checks", "Cost and utilisation review"] },
      { title: "Recommend", description: "Planning the fixes.", items: ["Risk-ranked findings report", "Remediation roadmap with effort estimates", "Executive readout session", "Optional remediation support"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Scope and Access", description: "Agreeing workloads in scope, business criticality and review depth, and arranging read-only access to the relevant accounts.", outcome: "Agreed review scope and secure access in place." },
      { step: "02", title: "Review Workshops", description: "Walking through the architecture with your team against each pillar of the relevant Well-Architected Framework.", outcome: "Documented answers and initial findings." },
      { step: "03", title: "Evidence and Analysis", description: "Verifying configuration in the live environment and consolidating findings by pillar and risk level.", outcome: "Evidence-backed, risk-ranked findings." },
      { step: "04", title: "Readout and Roadmap", description: "Presenting findings to technical and executive stakeholders and agreeing a prioritised remediation plan.", outcome: "A clear plan to reduce the highest risks first." },
      { step: "05", title: "Remediation Check-In", description: "A scheduled check-in while your team works through the roadmap, tracking progress on high-risk items and answering design questions as fixes are made.", outcome: "High-risk findings moving to closure with clear owners." },
      { step: "06", title: "Follow-Up Review", description: "Re-assessing the workload once remediation is complete, recording a new milestone in the provider's review tooling and confirming how the risk position has changed.", outcome: "Verified risk reduction and a date for the next periodic review." },
    ],
    techGroups: [
      { groupName: "Frameworks", technologies: ["Azure Well-Architected Framework", "AWS Well-Architected Framework", "Google Cloud Well-Architected Framework", "AWS Well-Architected Lenses"] },
      { groupName: "Review Tooling", technologies: ["Azure Well-Architected Review", "AWS Well-Architected Tool", "Azure Advisor", "AWS Trusted Advisor", "Google Cloud Recommender"] },
      { groupName: "Security and Posture", technologies: ["Microsoft Defender for Cloud", "AWS Security Hub", "Security Command Center", "Prowler", "Checkov"] },
      { groupName: "Architecture Documentation", technologies: ["Microsoft Visio", "draw.io", "Lucidchart", "Cloudcraft"] },
    ],
    benefits: [
      { metric: "Independent", label: "Objective View", description: "Reviewed by architects with no stake in the original design.", classification: "operational" },
      { metric: "Audit-ready", label: "Evidence for Stakeholders", description: "Documented findings to share with leadership, auditors or customers.", classification: "operational" },
      { metric: "100%", label: "Client Account Sovereignty", description: "Read-only access to your accounts, with all findings remaining yours.", classification: "operational" },
      { metric: "Board-ready", label: "Risk Summary", description: "An executive summary that explains the highest risks and the plan to reduce them in business terms.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Reviews that test resilience of important business services, using the AWS Financial Services Industry Lens and equivalent controls on Azure and Google Cloud, to support FCA and PRA expectations.", complianceTags: ["FCA", "PRA", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Architecture reviews focused on availability of clinical systems, protection of patient data and recoverability, with evidence for NHS DSPT submissions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Pre-launch and pre-due-diligence reviews using SaaS and serverless lenses, covering tenant isolation, scalability and unit cost.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Technology & SaaS",
      clientProfile: "Representative scenario: a UK B2B SaaS provider with 120 staff preparing for an investment funding round.",
      challenge: "The AWS platform had been built quickly by the founding engineers and had never been reviewed as a whole. Investors' technical due diligence was approaching, and the team suspected single-region dependencies, overly broad IAM permissions and untested restores but had no evidence or priorities.",
      solution: "Devopstrio carried out an AWS Well-Architected review using the SaaS Lens, recorded in the AWS Well-Architected Tool, and verified the answers with read-only evidence from AWS Security Hub and AWS Trusted Advisor. Findings were ranked by risk and turned into a sequenced remediation roadmap, with an executive summary prepared for the due diligence process.",
      outcomes: [
        { stat: "Independent", label: "Review carried out by architects with no role in the original build" },
        { stat: "Audit-ready", label: "Risk-ranked findings report ready to share with the due diligence team" },
        { stat: "Board-ready", label: "Executive summary of risk position and the remediation plan" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is a Well-Architected review?", answer: "A structured assessment of a cloud workload against a provider's published best-practice framework. The frameworks cover pillars such as reliability, security, cost optimisation, operational excellence, performance efficiency and sustainability, and the review identifies where a workload carries high or medium risk in each." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We review Azure workloads against the Azure Well-Architected Framework, AWS workloads against the AWS Well-Architected Framework and its lenses, and Google Cloud workloads against the Google Cloud Well-Architected Framework. For workloads spanning more than one cloud, we review each part against its own framework and assess the integration between them." },
      { question: "What access do you need?", answer: "Read-only access to the accounts, subscriptions or projects in scope, plus time with the engineers who know the workload. We do not make changes during a review." },
      { question: "How is this different from a security audit or penetration test?", answer: "A Well-Architected review covers security as one pillar among several, alongside reliability, cost, operations and performance. It assesses design and configuration rather than actively testing for exploitable vulnerabilities, so it complements rather than replaces penetration testing." },
      { question: "Can you help fix the issues you find?", answer: "Yes, if you want us to. The remediation roadmap is written so your team can deliver it, but we can also take on remediation as a follow-on consulting project or through our managed services." },
    ],
    finalCta: {
      heading: "Find the Risks in Your Cloud Architecture",
      description: "Tell us which workloads matter most and we will scope an independent Well-Architected review. Start with an architecture review request or a call with a cloud architect.",
      primaryLabel: "Request an Architecture Review",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Cloud Architect",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Architecture not reviewed as a whole since go-live.",
      "Stakeholders asking for evidence of resilience and security.",
      "Upcoming launch or migration without independent checks.",
      "Previous reviews with no prioritisation or plan.",
    ],
    devopstrioSolution:
      "Devopstrio carries out independent Well-Architected reviews of Azure, AWS and Google Cloud workloads against each provider's framework, verifies findings with evidence from the live environment, ranks them by risk and delivers a practical remediation roadmap. Pre-launch design reviews catch issues before production.",
    scopeOfServices: [
      { title: "Well-Architected Review", description: "Pillar-by-pillar assessment against the relevant provider framework." },
      { title: "Evidence Analysis", description: "Read-only configuration checks to verify findings." },
      { title: "Remediation Roadmap", description: "Risk-ranked, sequenced plan with effort estimates." },
      { title: "Pre-Launch Design Review", description: "Architecture checks before build or go-live." },
    ],
    keyCapabilities: [
      "Azure, AWS and Google Cloud Well-Architected Reviews",
      "High-Risk Issue Identification",
      "Remediation Roadmaps",
      "Pre-Launch Design Reviews",
    ],
    technologies: ["AWS Well-Architected Tool", "Azure Well-Architected Review", "Google Cloud Well-Architected Framework", "Azure Advisor", "AWS Trusted Advisor", "Google Cloud Recommender"],
    businessBenefits: [
      { metric: "Independent", label: "Objective Findings", description: "Reviewed by architects who did not build the workload." },
      { metric: "Audit-ready", label: "Documented Evidence", description: "Findings ready to share with leadership and auditors." },
      { metric: "100%", label: "Client Ownership", description: "All review data and findings remain yours." },
    ],
    relatedServices: ["cloud-consulting", "cloud-security", "sre-observability"],
  },
  {
    id: "cloud-tco-assessment",
    slug: "cloud-tco-assessment",
    title: "Cloud TCO Assessment",
    category: "cloud",
    badge: "On-Premises vs Cloud",
    iconName: "Calculator",
    shortDescription:
      "A one-off total cost of ownership comparison of on-premises, cloud and hybrid options, built into a multi-year business case with sensitivity analysis.",
    slaTier: "Assessment - Fixed-Scope Engagement",
    seoTitle: "Cloud TCO Assessment UK | Cloud vs On-Prem | Devopstrio",
    seoDescription:
      "Cloud TCO assessment comparing on-premises, cloud and hybrid costs: hardware, power, licensing, staffing and migration, in a multi-year business case.",
    heroHeadline: "Cloud TCO Assessment: Cloud vs On-Premises Cost, Compared Properly",
    heroSubheadline:
      "A complete, evidence-based comparison of what your workloads cost to run on-premises, in the cloud or in a hybrid model, over several years and under realistic assumptions.",
    heroCtas: {
      primary: { label: "Request a TCO Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Cloud Consultant", href: "/request-consultation" },
    },
    claims: [
      { value: "Fixed-scope", label: "One-off Assessment", classification: "operational", disclaimer: "A single, scoped engagement with agreed deliverables; not an ongoing subscription.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Provider-neutral analysis; Devopstrio does not resell cloud consumption tied to a single provider.", approved: true },
      { value: "Audit-ready", label: "Cost Model", classification: "operational", disclaimer: "Transparent model with every assumption and data source documented for finance review.", approved: true },
      { value: "100%", label: "Client Data Ownership", classification: "operational", disclaimer: "The TCO model, inventory and supporting data are handed over to the client in full.", approved: true },
    ],
    overviewParagraphs: [
      "Comparing a cloud invoice with a server purchase price tells you very little. The true cost of running on-premises includes hardware refresh cycles, power, cooling and colocation, maintenance contracts, software licensing and the people who keep it all running. The true cost of cloud depends on how workloads are sized, which pricing models are used, how licences transfer and what the migration itself costs.",
      "Devopstrio's Cloud TCO Assessment brings all of those costs into one transparent model. We inventory your current estate, gather actual utilisation, build costed options for staying on-premises, moving to Azure, AWS or Google Cloud, or adopting a hybrid model, and present them as a multi-year business case with sensitivity analysis. The result is a decision grounded in your numbers, not vendor calculators or rules of thumb.",
    ],
    challenges: [
      "A hardware refresh or data centre contract renewal is approaching and the cloud alternative has not been properly costed.",
      "Previous cloud estimates compared list prices with hardware costs and ignored staffing, licensing and migration.",
      "Finance needs a multi-year view with clear assumptions before approving any move.",
      "Licensing changes, such as VMware subscription pricing or Microsoft licence mobility rules, have made the comparison harder to judge.",
    ],
    solutionHeading: "A Like-for-Like Cost Comparison",
    solutionDescription:
      "We compare complete costs on a consistent basis, using your real utilisation data, so on-premises, cloud and hybrid options can be judged fairly over the life of the investment.",
    differentiatorBullets: [
      "Covers the full cost base: hardware refresh, power, cooling, colocation, licensing, support contracts, staffing and migration",
      "Cloud options sized from measured utilisation, not current server specifications",
      "Licensing modelled in detail, including Azure Hybrid Benefit, bring-your-own-licence and VMware alternatives",
      "Sensitivity analysis showing how the result changes with growth, pricing commitments and timing",
    ],
    capabilities: [
      {
        number: "01",
        title: "Current-State Cost Baseline",
        description: "Building an accurate picture of what your on-premises or colocated estate really costs today, including the costs that are usually missed.",
        deliverables: ["Asset and workload inventory", "Fully loaded on-premises cost baseline", "Hardware refresh and contract renewal timeline"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Utilisation-Based Cloud Sizing",
        description: "Collecting performance data from your environment and using it to size workloads realistically on Azure, AWS and Google Cloud, including reserved and committed pricing options.",
        deliverables: ["Utilisation data collection and analysis", "Right-sized cloud target per workload", "Pricing scenarios across on-demand and commitment options"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Licensing, Staffing and Migration Costs",
        description: "Modelling how software licences transfer or change, how operational roles shift, and the one-off cost of migrating, running in parallel and decommissioning.",
        deliverables: ["Licensing impact analysis", "Operational staffing model by option", "Migration and dual-running cost estimate"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Multi-Year Business Case and Sensitivity",
        description: "Bringing every cost into a multi-year comparison of on-premises, cloud and hybrid options, and testing how sensitive the result is to key assumptions.",
        deliverables: ["Multi-year TCO comparison by option", "Sensitivity and scenario analysis", "Executive summary and recommendation"],
        iconType: "default",
      },
      { number: "05", title: "Data Centre and Contract Exit Analysis", description: "Mapping colocation, hardware maintenance and software support contracts, their notice periods and exit terms, and the residual value of existing hardware, so the timing of any move is costed as carefully as the move itself.", deliverables: ["Contract and notice period timeline", "Hardware residual value and disposal estimate", "Exit cost scenarios aligned to renewal dates"], iconType: "default" },
      { number: "06", title: "Hybrid and Private Cloud Options", description: "Costing options that keep some workloads on-site, such as Azure Local, AWS Outposts or Google Distributed Cloud, and comparing a VMware renewal against alternative virtualisation platforms.", deliverables: ["Hybrid and private cloud option costing", "VMware renewal versus alternative platform comparison", "Workload placement recommendations by option"], iconType: "default" },
    ],
    inclusions: [
      { title: "On-Premises Costs", description: "What you spend today.", items: ["Server, storage and network hardware refresh", "Power, cooling and colocation", "Maintenance and support contracts", "Operational staffing and facilities"] },
      { title: "Cloud and Hybrid Costs", description: "What each option would cost.", items: ["Right-sized compute, storage and networking", "Reserved instances, savings plans and committed use discounts", "Licensing under each option", "Managed service and support costs"] },
      { title: "Transition and Analysis", description: "Getting from here to there.", items: ["Migration, testing and dual-running costs", "Decommissioning and exit costs", "Multi-year cash flow view", "Sensitivity and scenario analysis"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery and Data Collection", description: "Gathering asset inventories, contracts, invoices and utilisation data, and agreeing the time horizon and options to compare.", outcome: "Complete, validated input data." },
      { step: "02", title: "Baseline and Sizing", description: "Building the on-premises cost baseline and sizing each workload for Azure, AWS and Google Cloud from measured utilisation.", outcome: "Costed current state and right-sized cloud targets." },
      { step: "03", title: "Option Modelling", description: "Modelling on-premises, cloud and hybrid options including licensing, staffing, migration and decommissioning.", outcome: "Like-for-like multi-year cost comparison." },
      { step: "04", title: "Business Case and Readout", description: "Running sensitivity analysis, reviewing assumptions with finance and presenting the recommendation.", outcome: "A finance-reviewed TCO business case ready for decision." },
      { step: "05", title: "Finance and Board Challenge Sessions", description: "Walking finance, directors or the board through the model, answering challenge on assumptions and running additional scenarios they request before a decision is made.", outcome: "A decision taken with assumptions understood and tested." },
      { step: "06", title: "Model Handover and Revalidation", description: "Handing the model over to your finance team with guidance on maintaining it, then revalidating it against final supplier quotes and pricing agreements once they are received.", outcome: "A maintained cost model your finance team can keep current." },
    ],
    techGroups: [
      { groupName: "Discovery and Utilisation", technologies: ["Azure Migrate", "AWS Migration Evaluator", "Google Cloud Migration Center", "RVTools", "VMware vCenter Performance Data"] },
      { groupName: "Pricing and Modelling", technologies: ["Azure Pricing Calculator", "AWS Pricing Calculator", "Google Cloud Pricing Calculator", "Azure Migrate Business Case", "Google Cloud Migration Center TCO Reports"] },
      { groupName: "Licensing Considerations", technologies: ["Azure Hybrid Benefit", "Microsoft Licence Mobility", "AWS License Manager", "Google Cloud Sole-Tenant Nodes (BYOL)", "Azure VMware Solution"] },
      { groupName: "Hybrid and Private Platforms", technologies: ["Azure Local", "AWS Outposts", "Google Distributed Cloud", "Nutanix Cloud Infrastructure", "VMware Cloud Foundation"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Transparent Model", description: "Every assumption and data source documented for finance to review.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Provider-neutral comparison with no cloud consumption to sell.", classification: "operational" },
      { metric: "100%", label: "Your Data", description: "The full model and supporting data are handed over to you.", classification: "operational" },
      { metric: "Like-for-like", label: "Cost Comparison", description: "On-premises, cloud and hybrid options costed on the same basis over the same time horizon.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "TCO models that include the cost of resilience, regulatory requirements and exit planning, so the comparison reflects what FCA and PRA expectations really require.", complianceTags: ["FCA", "PRA SS2/21"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Cost comparisons that account for data centre estates, legacy clinical systems, research computing peaks and UK data residency requirements.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "TCO analysis linking infrastructure options to growth forecasts and cost of goods sold, including colocation exit and repatriation scenarios.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Manufacturing & Industrial",
      clientProfile: "Representative scenario: a UK precision engineering manufacturer with 350 staff and an ageing on-premises server room.",
      challenge: "The VMware hosts were nearing the end of their warranty just as a new VMware subscription quote arrived, and finance wanted a proper comparison before approving either renewal or a move to cloud. An earlier estimate had compared cloud list prices with hardware costs and ignored licensing, staffing and the latency needs of shop-floor systems.",
      solution: "Devopstrio collected utilisation data with RVTools and Azure Migrate, built a fully loaded on-premises baseline and costed three options: renewing VMware on new hardware, moving to Azure with Azure Hybrid Benefit, and a hybrid model keeping shop-floor systems on Azure Local. Sensitivity analysis showed how the result changed with growth, commitment terms and timing.",
      outcomes: [
        { stat: "Audit-ready", label: "Every assumption and data source documented for finance review" },
        { stat: "Board-ready", label: "Multi-year comparison of on-premises, cloud and hybrid options" },
        { stat: "100%", label: "Cost model and utilisation data handed over to the finance team" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Is cloud always cheaper than on-premises?", answer: "No. For some workloads, such as steady, predictable compute on recently purchased hardware, staying on-premises can be cheaper. Cloud often wins where demand varies, hardware is due for refresh, or staffing and facilities costs are high. The assessment shows which applies to each part of your estate." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We size and price your workloads on all three using measured utilisation and each provider's pricing and commitment models, including Azure Hybrid Benefit, AWS Savings Plans and Google Cloud committed use discounts. You can compare providers side by side, or focus on the one you already prefer." },
      { question: "How is this different from cloud cost optimisation?", answer: "A TCO assessment is a one-off decision exercise comparing on-premises, cloud and hybrid options before or during a move. Cloud cost optimisation reduces the cost of workloads that are already running in the cloud." },
      { question: "What data do you need from us?", answer: "Asset inventories, hardware ages and refresh plans, data centre or colocation costs, software licence and support contracts, staffing information and performance data from your servers. Where data is incomplete, we document the assumptions used so finance can review them." },
      { question: "Do you include migration costs?", answer: "Yes. The model includes one-off costs such as migration effort, testing, running both environments in parallel, training and decommissioning, so the business case reflects the full cost of change." },
    ],
    finalCta: {
      heading: "Know the Real Cost Before You Decide",
      description: "Tell us about your estate and upcoming decisions and we will scope a TCO assessment. Start with a TCO assessment request or a call with a cloud consultant.",
      primaryLabel: "Request a TCO Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Cloud Consultant",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Hardware refresh or data centre renewal approaching without a costed cloud alternative.",
      "Past estimates that ignored staffing, licensing and migration costs.",
      "Finance needs a multi-year view with clear assumptions.",
      "Licensing changes making the comparison harder to judge.",
    ],
    devopstrioSolution:
      "Devopstrio's Cloud TCO Assessment compares the full cost of on-premises, cloud and hybrid options, covering hardware refresh, power and colocation, licensing, staffing and migration. Workloads are sized from measured utilisation for Azure, AWS and Google Cloud, and the results are presented as a multi-year business case with sensitivity analysis.",
    scopeOfServices: [
      { title: "Cost Baseline", description: "Fully loaded cost of your current on-premises estate." },
      { title: "Cloud Sizing", description: "Utilisation-based sizing and pricing on Azure, AWS and Google Cloud." },
      { title: "Licensing and Migration", description: "Licence transfer, staffing and one-off migration costs." },
      { title: "Business Case", description: "Multi-year comparison with sensitivity analysis." },
    ],
    keyCapabilities: [
      "On-Premises vs Cloud vs Hybrid Comparison",
      "Utilisation-Based Cloud Sizing",
      "Licensing Impact Analysis",
      "Multi-Year Business Case",
    ],
    technologies: ["Azure Migrate", "AWS Migration Evaluator", "Google Cloud Migration Center", "AWS Pricing Calculator", "Azure Pricing Calculator", "Google Cloud Pricing Calculator"],
    businessBenefits: [
      { metric: "Audit-ready", label: "Transparent Model", description: "All assumptions documented for finance review." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Independent comparison across providers." },
      { metric: "100%", label: "Data Ownership", description: "Full model and data handed over to you." },
    ],
    relatedServices: ["cloud-strategy", "cloud-migration", "cloud-cost-optimization"],
  },
  {
    id: "cloud-migration",
    slug: "cloud-migration",
    title: "Cloud Migration",
    category: "cloud",
    badge: "Azure, AWS, Google Cloud",
    iconName: "CloudUpload",
    shortDescription:
      "Planned, wave-based migration of servers, applications, databases and data centres to Microsoft Azure, AWS or Google Cloud, with tested cutover, rollback and post-migration hypercare.",
    slaTier: "Migration Engagement - Hypercare P1 < 15 min",
    seoTitle: "Cloud Migration Services UK | Azure, AWS, GCP | Devopstrio",
    seoDescription:
      "Cloud migration services for UK organisations. Discovery, 7 Rs assessment, wave planning, cutover, rollback and hypercare for Azure, AWS and Google Cloud.",
    heroHeadline: "Cloud Migration Services for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Move workloads and data centres to the cloud in planned, tested waves. We discover what you run, choose the right route for each application, migrate with native tooling and support you through cutover and beyond.",
    heroCtas: {
      primary: { label: "Request a Migration Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Migration Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response During Hypercare", classification: "contractual", disclaimer: "Priority 1 incident response for migrated workloads during the agreed hypercare period.", approved: true },
      { value: "Tested", label: "Rollback Plan for Every Wave", classification: "operational", disclaimer: "Each migration wave has a documented and rehearsed rollback path before cutover is approved.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Target landing zones, subscriptions, accounts and projects are created in the client's name.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Migrations use native cloud tooling and Infrastructure as Code that the client owns.", approved: true },
    ],
    overviewParagraphs: [
      "Most migrations that run late or over budget do so for the same reasons: an incomplete inventory, unknown dependencies between applications, one migration approach applied to everything, and cutovers planned without a way back. The result is unplanned downtime, surprise cloud bills and workloads that run worse after the move than before it.",
      "Devopstrio runs cloud migration as a structured programme. We discover and assess your estate, map dependencies, decide the right route for each workload using the 7 Rs, build a secure landing zone, and migrate in waves using the native tools for your chosen cloud: Azure Migrate, AWS Application Migration Service or Google Cloud Migrate to Virtual Machines. Every wave has a cutover runbook, a rehearsed rollback and a hypercare period before it is handed into steady-state operations.",
    ],
    challenges: [
      "No reliable inventory of servers, applications, databases and the dependencies between them.",
      "Uncertainty over which workloads to rehost, replatform, refactor, replace or retire.",
      "Fear of extended downtime or data loss during cutover, with no tested way to roll back.",
      "Data centre contract or hardware refresh deadlines that leave little room for slippage.",
    ],
    solutionHeading: "A Planned Migration Programme, Wave by Wave",
    solutionDescription:
      "We combine automated discovery, application-by-application assessment and a repeatable migration factory, so each wave moves predictably, is validated against agreed acceptance criteria and can be rolled back if anything fails.",
    differentiatorBullets: [
      "Every workload assessed against the 7 Rs: retire, retain, rehost, relocate, repurchase, replatform and refactor",
      "Dependency mapping used to group applications into low-risk migration waves",
      "Native migration services on Azure, AWS and Google Cloud, with no proprietary migration tooling left behind",
      "Cutover runbooks with go/no-go criteria, rehearsed rollback and a defined hypercare period",
    ],
    capabilities: [
      {
        number: "01",
        title: "Discovery and Assessment",
        description: "Agent-based and agentless discovery of servers, databases and applications, performance profiling, dependency mapping and target sizing using Azure Migrate, AWS discovery tooling or Google Cloud Migration Center.",
        deliverables: ["Application and infrastructure inventory", "Dependency maps and application groupings", "Target sizing and indicative run-cost estimate"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Migration Strategy and Wave Planning",
        description: "Choosing a 7 Rs route for each workload, prioritising by business value and risk, and sequencing applications into migration waves aligned to your deadlines and change windows.",
        deliverables: ["7 Rs disposition for every workload", "Migration wave plan and schedule", "Risk register and business case inputs"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Landing Zone and Migration Execution",
        description: "Building a secure, governed landing zone with Infrastructure as Code, then replicating servers, databases and file data with native services such as Azure Migrate, AWS Application Migration Service, Google Migrate to Virtual Machines and each cloud's database migration service.",
        deliverables: ["Landing zone deployed as code", "Replication and test migrations per wave", "Validated database and data transfers"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Cutover, Rollback and Hypercare",
        description: "Running rehearsed cutovers with go/no-go checkpoints, keeping source systems available for rollback, and providing heightened monitoring and support after go-live before handing over to steady-state operations.",
        deliverables: ["Cutover runbook and go/no-go criteria", "Rehearsed rollback procedure", "Hypercare report and operational handover pack"],
        iconType: "default",
      },
      { number: "05", title: "Migration Testing and Validation", description: "Capturing performance baselines before migration, reconciling data after each transfer and coordinating user acceptance testing, so every wave is proven to work at least as well as before it is signed off.", deliverables: ["Pre-migration performance baselines", "Data reconciliation checks per database", "User acceptance test plans and sign-off"], iconType: "default" },
      { number: "06", title: "Data Centre Exit and Decommissioning", description: "Retiring source infrastructure once workloads are stable in the cloud: secure data sanitisation, hardware disposal, contract exits and keeping asset records accurate as the old estate shrinks.", deliverables: ["Decommissioning runbook per wave", "Data sanitisation and disposal records", "Updated asset register and contract exit tracker"], iconType: "default" },
    ],
    inclusions: [
      { title: "Plan", description: "Knowing what you have and where it should go.", items: ["Automated discovery and dependency mapping", "7 Rs assessment per application", "Target architecture and landing zone design", "Wave plan, schedule and business case inputs"] },
      { title: "Migrate", description: "Moving workloads safely and repeatably.", items: ["Landing zone built with Infrastructure as Code", "Server, database and file data replication", "Test migrations and user acceptance testing", "Cutover runbooks with rehearsed rollback"] },
      { title: "Stabilise", description: "Making sure migrated workloads run well.", items: ["Hypercare monitoring and incident response", "Post-migration performance and rightsizing review", "Decommissioning plan for source infrastructure", "Handover to managed cloud operations"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discover and Assess", description: "Inventorying the estate, profiling performance, mapping dependencies and assessing each workload against the 7 Rs.", outcome: "A complete, prioritised view of what will move and how." },
      { step: "02", title: "Plan and Prepare", description: "Designing the target architecture, building the landing zone as code and sequencing applications into migration waves.", outcome: "A secure landing zone and an agreed wave schedule." },
      { step: "03", title: "Migrate and Cut Over", description: "Replicating workloads, running test migrations, then executing rehearsed cutovers with go/no-go checkpoints and rollback ready.", outcome: "Workloads live in the cloud with source systems available for rollback." },
      { step: "04", title: "Hypercare and Optimise", description: "Heightened monitoring after go-live, rightsizing based on real usage, decommissioning source systems and handing over to operations.", outcome: "Stable, right-sized workloads and a retired legacy footprint." },
      { step: "05", title: "Post-Migration Review", description: "Comparing performance and run costs of migrated workloads against the assessment and business case, and capturing lessons learned to improve the remaining waves.", outcome: "A measured view of how the migration performed against plan." },
      { step: "06", title: "Programme Close and Next Steps", description: "Closing the migration programme, confirming every source system is retired or retained by decision, and passing candidate applications into a modernisation backlog.", outcome: "A closed programme and a clear list of applications to modernise next." },
    ],
    techGroups: [
      { groupName: "Discovery and Assessment", technologies: ["Azure Migrate", "Google Cloud Migration Center", "AWS Application Discovery Service", "Dependency Analysis"] },
      { groupName: "Server and VMware Migration", technologies: ["Azure Migrate", "AWS Application Migration Service", "Google Migrate to Virtual Machines", "Azure VMware Solution", "Google Cloud VMware Engine"] },
      { groupName: "Database, Data and Landing Zones", technologies: ["Azure Database Migration Service", "AWS Database Migration Service", "Google Cloud Database Migration Service", "AWS DataSync", "Google Storage Transfer Service", "Terraform"] },
      { groupName: "Testing and Validation", technologies: ["Azure Load Testing", "Apache JMeter", "Grafana k6", "Playwright"] },
    ],
    benefits: [
      { metric: "Tested", label: "Cutover and Rollback", description: "Every wave goes live with a rehearsed runbook and a proven way back.", classification: "operational" },
      { metric: "< 15 min", label: "Hypercare P1 Response", description: "Priority incidents on newly migrated workloads picked up within the contractual response time.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native cloud tooling and Infrastructure as Code that stay with you after the migration.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Landing zones, subscriptions, accounts and projects are created in your name from day one.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Migration plans that include material outsourcing considerations, exit planning and operational resilience testing before regulated workloads move.", complianceTags: ["FCA", "PRA", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Wave planning around clinical systems and change freezes, with patient data kept in UK regions throughout replication and cutover.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Low-downtime migration of customer-facing platforms, using replication and staged cutover to protect availability commitments.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Legal & Professional Services",
      clientProfile: "Representative scenario: a UK law firm with 500 staff exiting a colocated data centre.",
      challenge: "The firm's colocation contract was due to end, and its document management, practice management and finance systems, SQL Server databases and file shares all had to move. Dependencies between systems were poorly understood, and partners were concerned about downtime during active client matters.",
      solution: "Devopstrio used Azure Migrate discovery and dependency analysis to map the estate, agreed a 7 Rs route for each application and grouped them into waves scheduled for weekend change windows. Servers were replicated with Azure Migrate into a landing zone built as code, each cutover was rehearsed with a test migration and rollback plan, and every wave went through hypercare before handover to operations.",
      outcomes: [
        { stat: "Tested", label: "Rollback rehearsed for every wave before cutover was approved" },
        { stat: "< 15 min", label: "P1 response for migrated workloads during the hypercare period" },
        { stat: "100%", label: "Landing zone and migrated workloads held in the firm's own Azure tenancy" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What are the 7 Rs of cloud migration?", answer: "The 7 Rs are the options for each workload: retire it, retain it where it is, rehost it as-is (lift and shift), relocate it at the hypervisor level (for example VMware to a cloud VMware service), repurchase it as SaaS, replatform it onto managed services with minor changes, or refactor it for cloud-native design. We assess every workload and agree the route with you before planning waves." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We migrate to all three using each provider's native services: Azure Migrate and Azure Database Migration Service, AWS Application Migration Service and AWS Database Migration Service, and Google Cloud Migration Center, Migrate to Virtual Machines and Database Migration Service. If you have not yet chosen a cloud, the assessment compares the options for your workloads." },
      { question: "How do you minimise downtime during cutover?", answer: "Servers and databases are replicated continuously ahead of cutover, so the final switch only needs to sync recent changes. We rehearse each cutover with a test migration, agree go/no-go criteria in advance and schedule the switch inside your change window." },
      { question: "What happens if a cutover fails?", answer: "Source systems remain intact and available until the migrated workload has passed acceptance checks. If go/no-go criteria are not met, we follow the rehearsed rollback procedure and return users to the original environment, then fix the issue before rescheduling." },
      { question: "Is cloud migration the same as application modernisation?", answer: "No. Migration moves workloads to the cloud, usually by rehosting or replatforming. Application modernisation changes how applications are built, for example moving to containers, serverless or managed databases. Many organisations migrate first and modernise selected applications afterwards." },
    ],
    finalCta: {
      heading: "Plan Your Move to the Cloud",
      description: "Start with a migration assessment covering inventory, dependencies, 7 Rs routes and a wave plan, or speak to a migration architect about your timeline.",
      primaryLabel: "Request a Migration Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Migration Architect",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Incomplete inventory and unknown application dependencies.",
      "No clear migration route for each workload.",
      "Risk of downtime or data loss during cutover.",
      "Fixed data centre exit or hardware refresh deadlines.",
    ],
    devopstrioSolution:
      "Devopstrio runs cloud migration as a wave-based programme: discovery and dependency mapping, a 7 Rs route for every workload, a landing zone built as code, migration with native Azure, AWS and Google Cloud tooling, rehearsed cutover and rollback, and hypercare before handover to operations.",
    scopeOfServices: [
      { title: "Discovery and Assessment", description: "Inventory, performance profiling, dependency mapping and 7 Rs assessment." },
      { title: "Wave Planning and Landing Zone", description: "Migration sequencing and a secure landing zone built with Infrastructure as Code." },
      { title: "Migration Execution", description: "Server, database and data replication using native cloud migration services." },
      { title: "Cutover and Hypercare", description: "Rehearsed cutovers, rollback readiness and post-migration support." },
    ],
    keyCapabilities: ["7 Rs Workload Assessment", "Dependency Mapping and Wave Planning", "Native Migration Tooling", "Tested Cutover and Rollback"],
    technologies: ["Azure Migrate", "AWS Application Migration Service", "Google Migrate to Virtual Machines", "Google Cloud Migration Center", "AWS Database Migration Service", "Terraform"],
    businessBenefits: [
      { metric: "Tested", label: "Rollback Plans", description: "A rehearsed way back for every migration wave." },
      { metric: "< 15 min", label: "Hypercare P1 Response", description: "Contractual priority response for newly migrated workloads." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native tooling and code you own after the migration." },
    ],
    relatedServices: ["application-modernisation", "cloud-strategy", "cloud-managed-services"],
  },
  {
    id: "application-modernisation",
    slug: "application-modernisation",
    title: "Application Modernisation",
    category: "cloud",
    badge: "Containers, Serverless, PaaS",
    iconName: "Layers",
    shortDescription:
      "Re-architecting legacy applications for the cloud with containers, serverless, managed databases, APIs and event-driven design on Azure, AWS or Google Cloud, one service at a time.",
    slaTier: "Modernisation Engagement - Production P1 < 15 min",
    seoTitle: "Application Modernisation Services UK | Devopstrio",
    seoDescription:
      "Application modernisation for UK organisations. Containers, serverless, managed databases, APIs and strangler-fig refactoring on Azure, AWS and Google Cloud.",
    heroHeadline: "Application Modernisation for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Turn legacy applications into maintainable, scalable cloud services. We refactor incrementally with containers, serverless and managed platforms, so you modernise without a risky big-bang rewrite.",
    heroCtas: {
      primary: { label: "Request a Modernisation Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an Application Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response for Production Services", classification: "contractual", disclaimer: "Priority 1 incident response for modernised services once in production under a managed support agreement.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Target for modernised services designed for multi-zone deployment and covered by a managed service agreement.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Open container standards, Infrastructure as Code and source code owned by the client.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Code repositories, pipelines and cloud accounts remain in the client's name.", approved: true },
    ],
    overviewParagraphs: [
      "Moving an application to the cloud does not change how it is built. Monolithic codebases, unsupported frameworks, tightly coupled databases and manual releases still slow every change, limit scaling and keep running costs high. Full rewrites promise a clean break but often stall for months before delivering anything.",
      "Devopstrio modernises applications incrementally. We assess each application's code, architecture and business value, then apply the right pattern: containerising onto Kubernetes or managed container platforms, moving suitable components to serverless, replacing self-managed databases with managed PaaS services, exposing functionality through APIs and decoupling with events. Using the strangler-fig pattern, new services replace parts of the legacy system one at a time while it keeps running, on Azure, AWS or Google Cloud.",
    ],
    challenges: [
      "Legacy .NET Framework or older Java applications that are difficult to change, patch or hire for.",
      "Monoliths where a small change requires a full regression test and a risky release.",
      "Self-managed databases and servers that consume operational effort and do not scale with demand.",
      "Previous rewrite attempts that ran over time and budget without reaching production.",
    ],
    solutionHeading: "Incremental Modernisation, Not a Big-Bang Rewrite",
    solutionDescription:
      "We modernise in small, releasable steps, routing traffic from legacy components to new cloud services as each one is ready, so the business sees value early and risk stays contained.",
    differentiatorBullets: [
      "Strangler-fig approach that replaces legacy functionality piece by piece while the existing system keeps running",
      "Pattern chosen per component: containers, serverless, managed PaaS or retained as-is",
      "Legacy .NET Framework and Java upgraded to current long-term support releases before or during re-architecture",
      "Delivery pipelines, automated tests and observability built in, so modernised services stay maintainable",
    ],
    capabilities: [
      {
        number: "01",
        title: "Application Portfolio and Code Assessment",
        description: "Analysing codebases, frameworks, dependencies and data models alongside business value to decide which applications to modernise, how far, and in what order.",
        deliverables: ["Application portfolio scoring and priorities", "Code and dependency analysis report", "Target architecture and modernisation roadmap"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Containerisation and Serverless",
        description: "Packaging services into containers for Kubernetes or managed container platforms such as Azure Container Apps, Amazon ECS on AWS Fargate and Google Cloud Run, and moving event-driven or bursty workloads to functions.",
        deliverables: ["Container images and deployment manifests", "Serverless functions for suitable workloads", "Autoscaling and resilience configuration"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Data and Integration Modernisation",
        description: "Migrating self-managed databases to managed PaaS services, introducing APIs through API management gateways and decoupling components with message queues and event buses.",
        deliverables: ["Managed database migration and cutover", "API layer with authentication and versioning", "Event-driven integration design"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Legacy .NET and Java Refactoring",
        description: "Upgrading .NET Framework applications to modern .NET and older Java estates to current LTS releases and frameworks, then decomposing monoliths using the strangler-fig pattern.",
        deliverables: ["Framework upgrade plan and execution", "Strangler-fig routing and service extraction", "Automated test coverage for refactored code"],
        iconType: "default",
      },
      { number: "05", title: "Front-End and User Interface Modernisation", description: "Replacing legacy web front ends such as ASP.NET Web Forms or JSP with modern, accessible interfaces, screen by screen behind the same strangler-fig routing as the back end.", deliverables: ["Front-end architecture and shared component library", "Incremental replacement of legacy screens", "Accessibility checks against WCAG"], iconType: "default" },
      { number: "06", title: "Identity and Secrets Modernisation", description: "Moving applications off built-in user stores and Windows authentication to OpenID Connect or SAML through Microsoft Entra ID, Amazon Cognito or Google Identity Platform, and moving connection strings and keys into a managed vault.", deliverables: ["Authentication moved to OpenID Connect or SAML", "Secrets moved into Azure Key Vault, AWS Secrets Manager or Google Secret Manager", "Role and permission model for modernised services"], iconType: "default" },
    ],
    inclusions: [
      { title: "Assess", description: "Deciding what to modernise and how.", items: ["Application portfolio and code analysis", "Pattern selection per component", "Target cloud-native architecture", "Prioritised modernisation roadmap"] },
      { title: "Modernise", description: "Re-architecting in releasable increments.", items: ["Containerisation and serverless refactoring", "Managed PaaS database migration", "API and event-driven integration", "Framework upgrades for .NET and Java"] },
      { title: "Operate", description: "Keeping modernised services healthy.", items: ["CI/CD pipelines and automated testing", "Observability, alerting and SLOs", "Cost and performance tuning", "Optional managed support for production services"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess and Prioritise", description: "Reviewing code, architecture, dependencies and business value to choose which applications to modernise and which patterns to apply.", outcome: "A prioritised roadmap with a target architecture for each application." },
      { step: "02", title: "Build the Platform", description: "Setting up container platforms, serverless runtimes, managed databases, pipelines and observability as code.", outcome: "A ready platform that modernised services can be released onto." },
      { step: "03", title: "Modernise Incrementally", description: "Extracting and rebuilding components behind strangler-fig routing, releasing each one to production as it is ready.", outcome: "Legacy functionality replaced step by step with no big-bang cutover." },
      { step: "04", title: "Retire and Run", description: "Decommissioning replaced legacy components and handing modernised services into ongoing operations.", outcome: "A smaller legacy footprint and services that are easier to change." },
      { step: "05", title: "Post-Modernisation Review", description: "Measuring release frequency, change effort and service behaviour against the baseline taken at assessment, and tuning autoscaling and resilience settings based on real production use.", outcome: "Evidence of improvement and a tuned set of production services." },
      { step: "06", title: "Roadmap Review and Next Wave", description: "Revisiting the application portfolio and target architecture, choosing the next applications to modernise and updating priorities with what the first wave has taught the team.", outcome: "An updated modernisation roadmap with the next wave agreed." },
    ],
    techGroups: [
      { groupName: "Containers and Serverless", technologies: ["Kubernetes (AKS, Amazon EKS, GKE)", "Azure Container Apps", "Amazon ECS and AWS Fargate", "Google Cloud Run", "Azure Functions", "AWS Lambda"] },
      { groupName: "Managed Data", technologies: ["Azure SQL Managed Instance", "Azure Cosmos DB", "Amazon Aurora", "Amazon DynamoDB", "Google Cloud SQL", "AlloyDB for PostgreSQL"] },
      { groupName: "APIs, Events and Delivery", technologies: ["Azure API Management", "Amazon API Gateway", "Apigee", "Azure Service Bus", "Amazon EventBridge", "Google Cloud Pub/Sub", "GitHub Actions"] },
      { groupName: "Code Upgrade and Quality", technologies: ["GitHub Copilot", "Amazon Q Developer", "OpenRewrite", "SonarQube"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Modernised services designed for multi-zone resilience and covered by managed support.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open container standards and code you own, portable across clouds where it matters.", classification: "operational" },
      { metric: "100%", label: "Code and Account Ownership", description: "Repositories, pipelines and cloud accounts stay in your name.", classification: "operational" },
      { metric: "< 15 min", label: "Production P1 Response", description: "Contractual P1 response for modernised services in production under a managed support agreement.", classification: "contractual" },
    ],
    industries: [
      { name: "Financial Services", description: "Incremental modernisation of core and customer-facing systems that keeps change control, audit trails and operational resilience intact.", complianceTags: ["FCA", "DORA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Exposing legacy clinical and research systems through secure APIs and modernising them without disrupting patient-facing services.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Breaking monoliths into independently deployable services so product teams can release faster and scale per tenant.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Logistics & Supply Chain",
      clientProfile: "Representative scenario: a UK third-party logistics provider with 800 staff running a legacy warehouse management application.",
      challenge: "The warehouse management system was a .NET Framework monolith on Windows servers with a self-managed SQL Server database, so every change needed a full regression test and a weekend release. It struggled to scale during seasonal peaks, and carrier integrations were hard-wired into the codebase.",
      solution: "Devopstrio upgraded the application to modern .NET, placed Azure API Management in front of it as the strangler-fig routing layer and extracted shipment tracking and label printing into services on Azure Container Apps. The database moved to Azure SQL Managed Instance, and carrier integrations were decoupled through Azure Service Bus so each carrier can be changed without touching the core system.",
      outcomes: [
        { stat: "Same day", label: "Releases for extracted services, replacing scheduled weekend deployment windows" },
        { stat: "99.99%", label: "Target availability for modernised services deployed across availability zones" },
        { stat: "100%", label: "Source code, pipelines and Azure subscriptions owned by the client" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is the strangler-fig pattern?", answer: "It is a way to modernise without a full rewrite. A routing layer sits in front of the legacy application, and individual features are rebuilt as new services one at a time. Traffic for each feature moves to the new service once it is ready, until the legacy system can be retired." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We modernise onto each provider's managed platforms: AKS, Azure Container Apps and Azure Functions; Amazon EKS, ECS on Fargate and Lambda; GKE, Cloud Run and Cloud Run functions, along with their managed databases and API gateways. Where portability matters, we favour Kubernetes and open standards." },
      { question: "Can you modernise legacy .NET Framework and Java applications?", answer: "Yes. We upgrade .NET Framework applications to modern cross-platform .NET and older Java applications to current LTS versions and frameworks, then containerise or decompose them. Where a component cannot be upgraded economically, we isolate it behind an API and replace it later." },
      { question: "Should we migrate first or modernise first?", answer: "It depends on your deadlines and the application. If a data centre exit is approaching, rehosting first and modernising afterwards is usually lower risk. For applications with high change rates or scaling problems, modernising during the move can avoid doing the work twice." },
      { question: "Do we have to adopt microservices?", answer: "No. Microservices suit some applications but add operational complexity. Many applications benefit more from a well-structured modular service on a managed container or PaaS platform. We recommend the simplest architecture that meets your needs." },
    ],
    finalCta: {
      heading: "Modernise Your Applications Without a Rewrite",
      description: "Start with an assessment of your application portfolio and code, or talk to an application architect about modernising a specific system.",
      primaryLabel: "Request a Modernisation Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an Application Architect",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Legacy frameworks that are hard to change, patch or staff.",
      "Monoliths that make every release slow and risky.",
      "Self-managed databases and servers that do not scale.",
      "Stalled full-rewrite projects.",
    ],
    devopstrioSolution:
      "Devopstrio modernises applications incrementally across Azure, AWS and Google Cloud: assessing code and business value, containerising and moving suitable components to serverless, adopting managed databases, APIs and event-driven design, and replacing legacy functionality with the strangler-fig pattern.",
    scopeOfServices: [
      { title: "Portfolio and Code Assessment", description: "Code, dependency and business value analysis with a modernisation roadmap." },
      { title: "Containers and Serverless", description: "Refactoring onto Kubernetes, managed container platforms and functions." },
      { title: "Data and Integration", description: "Managed PaaS databases, API management and event-driven integration." },
      { title: "Legacy Refactoring", description: ".NET and Java upgrades and strangler-fig decomposition." },
    ],
    keyCapabilities: ["Strangler-Fig Modernisation", "Containers and Serverless", "Managed PaaS Databases", "Legacy .NET and Java Upgrades"],
    technologies: ["Kubernetes", "Azure Container Apps", "AWS Lambda", "Google Cloud Run", "Amazon Aurora", "Azure API Management", "GitHub Actions"],
    businessBenefits: [
      { metric: "99.99%", label: "Target Availability", description: "Resilient, multi-zone design for modernised services." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open standards and code you own." },
      { metric: "100%", label: "Code Ownership", description: "Repositories and accounts remain yours." },
    ],
    relatedServices: ["cloud-migration", "kubernetes-management", "platform-engineering"],
  },
  {
    id: "cloud-security",
    slug: "cloud-security",
    title: "Cloud Security",
    category: "cybersecurity",
    badge: "Cloud Security Posture Management",
    iconName: "ShieldCheck",
    shortDescription:
      "Securing Azure, AWS and Google Cloud estates with posture management, least-privilege identity, encryption and key management, workload protection and misconfiguration remediation.",
    slaTier: "Cloud Security - Critical Finding P1 < 15 min",
    seoTitle: "Cloud Security Services UK | Azure, AWS, GCP | Devopstrio",
    seoDescription:
      "Cloud security services for UK organisations. CSPM, least-privilege identity, encryption, workload protection and misconfiguration remediation on all clouds.",
    heroHeadline: "Cloud Security for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Find and fix the misconfigurations, excessive permissions and unprotected workloads that cause most cloud breaches. We harden your cloud estate and keep it secure as it changes.",
    heroCtas: {
      primary: { label: "Request a Cloud Security Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Cloud Security Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Critical Finding Response", classification: "contractual", disclaimer: "P1 response for critical security findings and incidents raised against managed cloud environments.", approved: true },
      { value: "24/7/365", label: "Posture Alert Coverage", classification: "operational", disclaimer: "High-severity posture and threat alerts from native cloud security services are triaged around the clock.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Security tooling, logs and keys are deployed in client-owned tenants, accounts and projects.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on native cloud security services and policy as code that the client owns.", approved: true },
    ],
    overviewParagraphs: [
      "Most cloud security incidents trace back to configuration rather than sophisticated attacks: storage left publicly accessible, identities with far more permission than they need, unencrypted data, exposed management ports and workloads with no protection agent. Under the shared responsibility model, these settings are the customer's job, and they drift every time a new resource is deployed.",
      "Devopstrio secures your cloud estate from the control plane down. We enable and tune cloud security posture management using Microsoft Defender for Cloud, AWS Security Hub and Google Security Command Center, enforce least-privilege identity, standardise encryption and key management, deploy workload protection for servers, containers and databases, and remediate misconfigurations with policy as code so they do not return.",
    ],
    challenges: [
      "Hundreds of posture findings across subscriptions, accounts and projects with no clear priority.",
      "Over-privileged users, service accounts and access keys that are rarely reviewed.",
      "Inconsistent encryption and key management, with keys and secrets stored in code or configuration.",
      "Security settings that drift as teams deploy new resources faster than reviews can keep up.",
    ],
    solutionHeading: "Secure by Configuration, Kept Secure by Policy",
    solutionDescription:
      "We assess your cloud estate against recognised benchmarks, fix the highest-risk issues first, then use guardrails and policy as code to prevent the same misconfigurations from being deployed again.",
    differentiatorBullets: [
      "Posture assessed against CIS Benchmarks and each provider's security best-practice standards",
      "Findings prioritised by exposure and attack path, not just severity score",
      "Least-privilege identity enforced with just-in-time access and regular entitlement reviews",
      "Remediation delivered as code and guardrails, so fixes persist through future deployments",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cloud Security Posture Management",
        description: "Enabling and tuning Microsoft Defender for Cloud, AWS Security Hub and Google Security Command Center, mapping findings to CIS and regulatory standards, and prioritising them by real exposure.",
        deliverables: ["Baseline posture assessment against CIS Benchmarks", "Prioritised findings and attack path analysis", "Monthly secure score and compliance trend report"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Identity and Least Privilege",
        description: "Reviewing roles, service accounts and access keys across Microsoft Entra ID, AWS IAM and Google Cloud IAM, removing standing privilege and introducing just-in-time access for administrators.",
        deliverables: ["Entitlement review and excess permission report", "Just-in-time privileged access configuration", "Quarterly access recertification"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Encryption, Keys and Secrets",
        description: "Standardising encryption at rest and in transit, customer-managed keys where required, and moving secrets out of code into Azure Key Vault, AWS Secrets Manager or Google Secret Manager.",
        deliverables: ["Encryption and key management standard", "Customer-managed key configuration where required", "Secrets inventory and migration to a vault"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Workload Protection and Remediation",
        description: "Deploying protection for virtual machines, containers, storage and databases, and fixing misconfigurations through Infrastructure as Code and preventive guardrails such as Azure Policy, AWS service control policies and Google Cloud Organization Policies.",
        deliverables: ["Workload protection coverage report", "Misconfiguration remediation backlog delivered as code", "Preventive guardrails and policy library"],
        iconType: "default",
      },
      { number: "05", title: "Network Exposure and Perimeter Controls", description: "Reducing the internet-facing attack surface by replacing public endpoints with private connectivity, closing exposed management ports, and protecting web applications with Azure Firewall, AWS WAF and Google Cloud Armor.", deliverables: ["Public endpoint and open port inventory", "Private endpoint and bastion access design", "Web application firewall and DDoS protection configuration"], iconType: "default" },
      { number: "06", title: "Container and Kubernetes Security Posture", description: "Hardening AKS, Amazon EKS and GKE clusters with private control planes, workload identity, admission policies and runtime protection through Microsoft Defender for Containers, GuardDuty EKS Protection and GKE security posture.", deliverables: ["Cluster hardening assessment against CIS Kubernetes Benchmarks", "Admission control policies for images and privileges", "Container registry scanning and runtime alert coverage"], iconType: "default" },
    ],
    inclusions: [
      { title: "Assess", description: "Understanding your current exposure.", items: ["CSPM enablement across all subscriptions, accounts and projects", "CIS Benchmark and best-practice assessment", "Identity and entitlement review", "Public exposure and attack path analysis"] },
      { title: "Harden", description: "Fixing the issues that matter most.", items: ["Prioritised misconfiguration remediation as code", "Least-privilege roles and just-in-time access", "Encryption, key and secrets management", "Workload protection for servers, containers and data"] },
      { title: "Sustain", description: "Keeping the estate secure as it changes.", items: ["Preventive guardrails and policy as code", "Infrastructure as Code security scanning in pipelines", "24/7 triage of high-severity posture alerts", "Monthly posture reporting and review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Baseline Assessment", description: "Enabling native CSPM across the estate and assessing configuration, identity, encryption and workload protection against recognised benchmarks.", outcome: "A prioritised view of your cloud security risk." },
      { step: "02", title: "Priority Remediation", description: "Fixing critical exposures first, such as public access, excessive privilege and unprotected workloads, with changes delivered as code.", outcome: "Highest-risk misconfigurations closed." },
      { step: "03", title: "Guardrails and Prevention", description: "Implementing policy as code, pipeline scanning and preventive controls so insecure configurations are blocked before deployment.", outcome: "New resources deployed secure by default." },
      { step: "04", title: "Continuous Posture Management", description: "Monitoring posture, triaging new findings, reviewing access and reporting progress every month.", outcome: "A cloud security posture that improves over time instead of drifting." },
      { step: "05", title: "Quarterly Security Review", description: "Reviewing posture trends, accepted risks, access recertification results and new cloud services adopted during the quarter with your security and engineering leads.", outcome: "An updated risk register and agreed priorities for the next quarter." },
      { step: "06", title: "Annual Security Roadmap", description: "Planning control uplifts for the year ahead, such as new provider security features, expanded workload protection and stricter guardrails, aligned to your regulatory and business plans.", outcome: "A board-ready cloud security roadmap with owners and milestones." },
    ],
    techGroups: [
      { groupName: "Posture and Workload Protection", technologies: ["Microsoft Defender for Cloud", "AWS Security Hub", "Amazon GuardDuty", "Amazon Inspector", "Google Security Command Center"] },
      { groupName: "Identity and Access", technologies: ["Microsoft Entra ID", "Microsoft Entra Privileged Identity Management", "AWS IAM Identity Center", "IAM Access Analyzer", "Google Cloud IAM Recommender"] },
      { groupName: "Encryption, Guardrails and Code Scanning", technologies: ["Azure Key Vault", "AWS KMS", "Google Cloud KMS", "Azure Policy", "AWS Service Control Policies", "Google Cloud Organization Policy", "Checkov"] },
      { groupName: "Network and Container Security", technologies: ["Azure Firewall", "AWS WAF", "Google Cloud Armor", "Microsoft Defender for Containers", "Kyverno"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Critical Finding Response", description: "Critical security findings on managed environments picked up within the contractual response time.", classification: "contractual" },
      { metric: "24/7/365", label: "High-Severity Alert Triage", description: "Posture and threat alerts from native cloud security services reviewed around the clock.", classification: "operational" },
      { metric: "Audit-ready", label: "Posture Reporting", description: "Monthly evidence of posture and compliance against CIS and regulatory standards.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Security tooling, logs and encryption keys stay in tenants, accounts and projects you own.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cloud controls and evidence mapped to regulatory expectations, with customer-managed keys and strict privileged access for regulated workloads.", complianceTags: ["FCA", "DORA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Protecting patient and research data with encryption, least-privilege access and posture reporting that supports DSPT submissions.", complianceTags: ["NHS DSPT", "UK GDPR", "ISO 27001"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Secure-by-default guardrails and pipeline scanning that let engineering teams ship quickly without reopening the same security gaps.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Retail & E-Commerce",
      clientProfile: "Representative scenario: a UK online retailer running its storefront and order systems across AWS and Azure.",
      challenge: "Posture tools reported thousands of findings with no clear priority, several storage buckets and management ports were reachable from the internet, and developer access keys had not been rotated or reviewed. Peak trading periods made the security team reluctant to change anything in production.",
      solution: "Devopstrio enabled AWS Security Hub and Microsoft Defender for Cloud across every account and subscription, prioritised findings by exposure and attack path, and closed public access and open ports first through Terraform changes. Long-lived access keys were replaced with IAM Identity Center and just-in-time access, and preventive SCPs and Azure Policy guardrails were introduced in audit mode before enforcement.",
      outcomes: [
        { stat: "Zero", label: "Publicly accessible storage buckets or open management ports remaining after remediation" },
        { stat: "24/7/365", label: "Triage of high-severity posture and threat alerts across both clouds" },
        { stat: "Audit-ready", label: "Monthly posture evidence mapped to CIS Benchmarks and PCI DSS" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is cloud security posture management (CSPM)?", answer: "CSPM continuously checks your cloud configuration against security benchmarks and best practice, flagging issues such as public storage, missing encryption, open management ports or excessive permissions. We use the native CSPM in each cloud and make sure findings are prioritised and fixed, not just reported." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We use Microsoft Defender for Cloud on Azure, AWS Security Hub with GuardDuty and Inspector on AWS, and Security Command Center on Google Cloud. Defender for Cloud can also assess AWS and Google Cloud accounts, which some clients use for a single posture view across all three." },
      { question: "How is cloud security different from managed detection and response?", answer: "Cloud security focuses on preventing incidents by fixing configuration, identity, encryption and workload protection gaps. Managed detection and response focuses on detecting and containing active threats around the clock. The two work together, and we can provide both." },
      { question: "Will remediation break our applications?", answer: "We assess the impact of each change before applying it, test in non-production first where possible and deliver fixes through your Infrastructure as Code and change process. Preventive policies are typically introduced in audit mode before being enforced." },
      { question: "Does this cover compliance with frameworks such as ISO 27001?", answer: "Posture findings are mapped to standards including CIS Benchmarks, ISO 27001 and PCI DSS, giving you technical evidence for audits. Broader policy, risk and governance work is covered by our cloud governance service." },
    ],
    finalCta: {
      heading: "Close the Gaps in Your Cloud Security",
      description: "Start with a cloud security assessment across your Azure, AWS and Google Cloud estate, or talk to a cloud security engineer about a specific concern.",
      primaryLabel: "Request a Cloud Security Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Cloud Security Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Large volumes of unprioritised posture findings.",
      "Over-privileged identities and unreviewed access keys.",
      "Inconsistent encryption, key and secrets management.",
      "Security configuration drift as environments change.",
    ],
    devopstrioSolution:
      "Devopstrio secures Azure, AWS and Google Cloud estates with native posture management, least-privilege identity, encryption and key management, workload protection and misconfiguration remediation delivered as code and enforced with preventive guardrails.",
    scopeOfServices: [
      { title: "Cloud Security Posture Management", description: "Defender for Cloud, Security Hub and Security Command Center, tuned and prioritised." },
      { title: "Identity and Least Privilege", description: "Entitlement reviews, just-in-time access and access recertification." },
      { title: "Encryption and Key Management", description: "Encryption standards, customer-managed keys and secrets vaulting." },
      { title: "Workload Protection and Remediation", description: "Protection for servers, containers and data, with fixes and guardrails as code." },
    ],
    keyCapabilities: ["Cloud Security Posture Management", "Least-Privilege Identity", "Encryption and Key Management", "Misconfiguration Remediation as Code"],
    technologies: ["Microsoft Defender for Cloud", "AWS Security Hub", "Google Security Command Center", "Microsoft Entra ID", "AWS KMS", "Azure Key Vault", "Checkov"],
    businessBenefits: [
      { metric: "< 15 min", label: "Critical Finding Response", description: "Contractual response for critical cloud security findings." },
      { metric: "24/7/365", label: "Alert Triage", description: "High-severity posture alerts reviewed around the clock." },
      { metric: "Audit-ready", label: "Posture Evidence", description: "Monthly reporting against CIS and regulatory standards." },
    ],
    relatedServices: ["managed-detection-response", "cloud-governance", "vulnerability-management"],
  },
  {
    id: "cloud-governance",
    slug: "cloud-governance",
    title: "Cloud Governance",
    category: "cybersecurity",
    badge: "Guardrails and Compliance",
    iconName: "Scale",
    shortDescription:
      "Guardrails, policy-as-code and compliance evidence across Azure, AWS and Google Cloud, so every account, subscription and project follows the same rules.",
    slaTier: "Governance Operations - Monthly Compliance Reporting",
    seoTitle: "Cloud Governance and Compliance Services UK | Devopstrio",
    seoDescription:
      "Cloud governance services for Azure, AWS and Google Cloud. Policy-as-code, tagging standards, access reviews and audit-ready compliance evidence.",
    heroHeadline: "Cloud Governance That Keeps Every Cloud Within the Rules",
    heroSubheadline:
      "We design and run the guardrails behind your cloud estate: account structure, policy-as-code, tagging, access reviews and compliance evidence, applied consistently across Azure, AWS and Google Cloud.",
    heroCtas: {
      primary: { label: "Request a Governance Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Governance Specialist", href: "/request-consultation" },
    },
    claims: [
      { value: "Audit-ready", label: "Compliance Evidence", classification: "operational", disclaimer: "Control evidence collected continuously from native cloud tooling and mapped to agreed frameworks such as ISO 27001 and CIS Benchmarks.", approved: true },
      { value: "Monthly", label: "Governance Reporting", classification: "operational", disclaimer: "Monthly policy compliance, tagging coverage and access review reporting, with exceptions tracked to closure.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all cloud organisations, tenants, accounts, subscriptions and projects.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Guardrails built with native policy services and open infrastructure as code, held in your own repositories.", approved: true },
    ],
    overviewParagraphs: [
      "Cloud estates grow quickly: new subscriptions, accounts and projects appear for every team and product, each with its own settings. Without shared guardrails, the result is inconsistent security, untagged spend, excessive access and a scramble for evidence every time an auditor or customer asks how the environment is controlled.",
      "Devopstrio builds and runs cloud governance across Azure, AWS and Google Cloud. We establish a clear resource hierarchy, codify your rules as policy-as-code using each cloud's native services, enforce tagging and resource standards, run regular access reviews and keep compliance evidence current against frameworks such as ISO 27001, CIS Benchmarks and the NCSC Cloud Security Principles. Governance becomes part of how the cloud is run, not an annual exercise.",
    ],
    challenges: [
      "Accounts, subscriptions and projects created ad hoc, with no consistent structure or ownership.",
      "Security and configuration rules written in documents but not enforced in the platform.",
      "Large amounts of spend and resources with missing or inconsistent tags, so ownership and cost cannot be traced.",
      "Audit and customer due diligence requests that take weeks of manual screenshot gathering.",
    ],
    solutionHeading: "Governance Enforced in Code, Evidenced Continuously",
    solutionDescription:
      "We turn your policies into preventive and detective controls in each cloud, monitor compliance continuously and give risk, security and finance teams one consistent view of how the estate is governed.",
    differentiatorBullets: [
      "Policy-as-code using Azure Policy, AWS Service Control Policies and AWS Config, and Google Cloud Organization Policy, version-controlled and deployed through pipelines",
      "One governance framework mapped across all three clouds, so a rule means the same thing wherever it is applied",
      "Compliance mapped to ISO 27001, CIS Benchmarks and the NCSC Cloud Security Principles, with evidence drawn directly from the platform",
      "Exceptions handled through a documented waiver process with owners and expiry dates, not silent workarounds",
    ],
    capabilities: [
      {
        number: "01",
        title: "Resource Hierarchy and Landing Zone Structure",
        description: "Designing and maintaining the organisational structure in each cloud: Azure management groups and subscriptions, AWS Organizations organisational units and accounts, and Google Cloud folders and projects, aligned to your teams and environments.",
        deliverables: ["Resource hierarchy design for each cloud", "Account, subscription and project vending standards", "Ownership and environment register"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Policy-as-Code Guardrails",
        description: "Writing, testing and deploying preventive and detective controls with Azure Policy, AWS SCPs, resource control policies and AWS Config rules, and Google Cloud Organization Policy constraints, managed in Git and rolled out through CI/CD.",
        deliverables: ["Version-controlled policy library", "Staged rollout from audit to enforce mode", "Policy exception and waiver register"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Tagging, Resource and Cost Governance",
        description: "Defining tagging and labelling standards, enforcing them at creation, controlling permitted regions and resource types, and linking ownership data to budgets and cost allocation.",
        deliverables: ["Tagging and labelling standard", "Tag coverage and remediation report", "Region, SKU and budget guardrails"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Access Reviews and Compliance Evidence",
        description: "Running periodic access reviews across cloud identities and roles, tracking compliance against chosen frameworks, and assembling evidence packs for auditors, customers and internal risk teams.",
        deliverables: ["Quarterly privileged access review", "Framework compliance dashboard", "Audit evidence pack on request"],
        iconType: "default",
      },
      { number: "05", title: "Data Residency and Sovereignty Controls", description: "Enforcing where data and workloads may run, restricting resources to approved UK and European regions, and applying sovereign controls such as Google Cloud Assured Workloads and Azure Policy location rules where regulation or contracts require them.", deliverables: ["Data residency requirements register", "Region and location restriction policies per cloud", "Residency compliance exceptions report"], iconType: "default" },
      { number: "06", title: "Audit Logging and Configuration History", description: "Centralising control plane activity logs from Azure Monitor, AWS CloudTrail and Google Cloud Audit Logs into protected, retained storage, so every configuration change and policy decision has a traceable record.", deliverables: ["Organisation-wide activity log collection", "Log retention and immutability standard", "Configuration change history for audit queries"], iconType: "default" },
    ],
    inclusions: [
      { title: "Structure", description: "A governed foundation for every cloud.", items: ["Resource hierarchy and naming standards", "Account, subscription and project vending", "Environment and ownership register", "Baseline logging and security settings"] },
      { title: "Control", description: "Rules enforced in the platform.", items: ["Policy-as-code library and pipelines", "Tagging and region guardrails", "Exception and waiver management", "Drift and non-compliance alerting"] },
      { title: "Assurance", description: "Proof that controls work.", items: ["Monthly compliance and tagging reports", "Quarterly access reviews", "Framework mapping and evidence collection", "Support during audits and customer due diligence"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Governance Baseline", description: "Reviewing your current hierarchy, policies, tagging, access and compliance obligations across every cloud in use.", outcome: "Gap analysis against your chosen frameworks and a prioritised governance roadmap." },
      { step: "02", title: "Framework and Policy Design", description: "Agreeing the governance model, resource hierarchy, tagging standard and control set, and mapping each control to the native service in each cloud.", outcome: "An approved, cloud-neutral governance framework with control mappings." },
      { step: "03", title: "Guardrail Rollout", description: "Deploying policies in audit mode, remediating existing resources, then moving controls to enforcement in stages with stakeholder sign-off.", outcome: "Preventive and detective guardrails live without disrupting delivery teams." },
      { step: "04", title: "Continuous Governance", description: "Monitoring compliance, handling exceptions, running access reviews and maintaining evidence as the estate and regulations change.", outcome: "Audit-ready evidence and monthly governance reporting." },
      { step: "05", title: "Quarterly Framework Review", description: "Reviewing control effectiveness, open waivers and expiring exceptions, and updating control mappings for regulatory changes and new cloud services adopted by your teams.", outcome: "A current control set with exceptions closed or formally renewed." },
      { step: "06", title: "Annual Governance Roadmap", description: "Planning the next year of governance maturity, such as moving further controls from detective to preventive, onboarding new clouds or business units, and preparing for upcoming audits.", outcome: "A board-ready governance roadmap agreed with risk and security leads." },
    ],
    techGroups: [
      { groupName: "Microsoft Azure", technologies: ["Azure Policy", "Management Groups", "Microsoft Defender for Cloud Regulatory Compliance", "Microsoft Entra ID Access Reviews"] },
      { groupName: "AWS", technologies: ["AWS Organizations and SCPs", "AWS Control Tower", "AWS Config", "AWS Security Hub", "AWS Audit Manager", "IAM Access Analyzer"] },
      { groupName: "Google Cloud", technologies: ["Organization Policy Service", "Resource Manager Folders", "Security Command Center", "Assured Workloads", "IAM Recommender"] },
      { groupName: "Audit Logging and Policy Tooling", technologies: ["AWS CloudTrail", "Azure Monitor", "Google Cloud Audit Logs", "Terraform", "Open Policy Agent"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Compliance Evidence", description: "Evidence collected from the platform itself, ready when auditors or customers ask.", classification: "operational" },
      { metric: "Monthly", label: "Governance Reporting", description: "Clear reporting on policy compliance, tag coverage, exceptions and access reviews.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native policy services and infrastructure as code that stay in your repositories.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Every cloud organisation, tenant, account and project stays owned and controlled by you.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Guardrails and evidence that support FCA and PRA operational resilience expectations and outsourcing oversight, with clear segregation of production environments.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Data residency, encryption and access controls enforced in policy to protect patient and research data, with evidence for DSPT submissions.", complianceTags: ["NHS DSPT", "UK GDPR", "ISO 27001"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Consistent account structure and controls that scale with new products and tenants, and evidence that shortens customer security questionnaires.", complianceTags: ["SOC 2 Type II", "ISO 27001", "CIS Benchmarks"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Banking & Financial Services",
      clientProfile: "Representative scenario: a UK specialist lender with workloads on Azure and AWS.",
      challenge: "New subscriptions and accounts were created on request with no standard structure, and security rules existed only in policy documents. Each internal audit and regulator request required weeks of screenshots, and a large share of cloud spend had no tagged owner.",
      solution: "Devopstrio designed a management group and AWS Organizations hierarchy aligned to business lines and environments, then codified the control set in Azure Policy, SCPs and AWS Config rules managed in Git. Policies were rolled out in audit mode, existing resources were remediated with owners, and compliance evidence was mapped to ISO 27001 and the NCSC Cloud Security Principles.",
      outcomes: [
        { stat: "Audit-ready", label: "Control evidence drawn directly from the platform rather than manual screenshots" },
        { stat: "Monthly", label: "Governance reporting on policy compliance, tag coverage and open exceptions" },
        { stat: "100%", label: "New accounts and subscriptions created through the governed vending process" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We maintain one governance framework and map each control to the native service in each cloud: Azure Policy and management groups, AWS Organizations, SCPs and AWS Config, and Google Cloud Organization Policy and folders. You get consistent rules and a single compliance report, even where the underlying tooling differs." },
      { question: "Will enforcing policies break existing workloads?", answer: "We avoid that by deploying new policies in audit or dry-run mode first, reviewing what would be affected, remediating or agreeing exceptions with workload owners, and only then switching to enforcement in stages." },
      { question: "Which compliance frameworks can you map to?", answer: "Most commonly ISO 27001, CIS Benchmarks, the NCSC Cloud Security Principles, Cyber Essentials, SOC 2 and sector requirements such as NHS DSPT. Native compliance dashboards in each cloud cover many of these, and we add custom controls where they do not." },
      { question: "How is cloud governance different from cloud security?", answer: "Cloud security focuses on protecting workloads and data from threats. Governance sets and enforces the rules for how the cloud is organised and used: structure, policies, tagging, access reviews, cost guardrails and compliance evidence. The two overlap, and we run them together where clients need both." },
      { question: "Can governance help control cloud costs?", answer: "Yes. Tagging enforcement gives accurate cost ownership, while policies can restrict expensive resource types, unapproved regions and resources without budgets. Ongoing cost reporting and optimisation sit with our FinOps and cost optimisation services." },
    ],
    finalCta: {
      heading: "Bring Every Cloud Under One Set of Rules",
      description: "Start with a governance assessment of your Azure, AWS and Google Cloud estate. We will show where controls are missing and how to enforce them without slowing your teams down.",
      primaryLabel: "Request a Governance Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Governance Specialist",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Inconsistent account, subscription and project structure across clouds.",
      "Policies documented but not enforced in the platform.",
      "Untagged resources and spend with no clear owner.",
      "Slow, manual evidence gathering for audits and customer reviews.",
    ],
    devopstrioSolution:
      "Devopstrio designs and runs cloud governance across Azure, AWS and Google Cloud: resource hierarchy, policy-as-code guardrails, tagging and cost standards, access reviews and continuously collected compliance evidence mapped to ISO 27001, CIS and the NCSC Cloud Security Principles.",
    scopeOfServices: [
      { title: "Resource Hierarchy Design", description: "Management groups, organisational units, folders and vending standards for subscriptions, accounts and projects." },
      { title: "Policy-as-Code Guardrails", description: "Azure Policy, AWS SCPs and Config, and Google Cloud Organization Policy managed in Git and deployed through pipelines." },
      { title: "Tagging and Resource Governance", description: "Tagging standards, region and resource restrictions, and budget guardrails." },
      { title: "Access Reviews and Compliance Evidence", description: "Periodic access reviews, framework mapping and audit evidence packs." },
    ],
    keyCapabilities: [
      "Policy-as-Code Across Three Clouds",
      "Tagging and Cost Guardrails",
      "Quarterly Access Reviews",
      "ISO 27001, CIS and NCSC Mapping",
    ],
    technologies: ["Azure Policy", "AWS Organizations", "AWS Config", "AWS Control Tower", "Google Cloud Organization Policy", "Security Command Center", "Terraform"],
    businessBenefits: [
      { metric: "Audit-ready", label: "Compliance Evidence", description: "Platform-sourced evidence available whenever it is needed." },
      { metric: "Monthly", label: "Governance Reporting", description: "Regular visibility of compliance, tagging and exceptions." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native services and open code that you own." },
    ],
    relatedServices: ["cloud-security", "managed-finops", "infrastructure-as-code"],
  },
  {
    id: "cloud-infrastructure-management",
    slug: "cloud-infrastructure-management",
    title: "Cloud Infrastructure Management",
    category: "infrastructure",
    badge: "Compute, Storage and Networking",
    iconName: "Server",
    shortDescription:
      "Day-to-day operation of cloud compute, storage and networking on Azure, AWS and Google Cloud: patching, scaling, load balancers, certificates, DNS and controlled change.",
    slaTier: "Infrastructure Operations - P1 < 15 min",
    seoTitle: "Cloud Infrastructure Management UK | Devopstrio",
    seoDescription:
      "Managed cloud infrastructure for Azure, AWS and Google Cloud. VM and scale set operations, patching, capacity, storage, load balancers, DNS and certificates.",
    heroHeadline: "Cloud Infrastructure Management for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Our engineers run the compute, storage and networking resources underneath your applications: patched, right-sized, monitored and changed under control, around the clock.",
    heroCtas: {
      primary: { label: "Request an Infrastructure Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with a Cloud Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Response", classification: "contractual", disclaimer: "Response time for priority 1 infrastructure incidents under the agreed SLA.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Target for infrastructure designed and operated across multiple availability zones, as defined in the service agreement.", approved: true },
      { value: "24/7/365", label: "Infrastructure Monitoring", classification: "operational", disclaimer: "Continuous monitoring and on-call engineering cover for in-scope resources.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "All cloud accounts, subscriptions and projects remain owned by the client.", approved: true },
    ],
    overviewParagraphs: [
      "Most cloud incidents trace back to routine infrastructure work that slipped: an expired TLS certificate, a virtual machine missed by patching, a disk that filled overnight, a DNS record changed without review or a scale set that could not grow when demand arrived. None of it is complicated, but it has to be done consistently, every day, across every resource.",
      "Devopstrio takes on that operational work across Azure, AWS and Google Cloud. We run virtual machines and scale sets, patch on agreed schedules, manage capacity and storage lifecycle, operate load balancers, certificates and DNS, and put every change through a controlled, infrastructure-as-code process. Where our Cloud Managed Services covers the whole platform, this service focuses on the infrastructure layer itself.",
    ],
    challenges: [
      "Patching that runs late or misses machines, leaving known vulnerabilities open.",
      "Certificates and DNS records managed by hand, causing avoidable outages when they expire or change.",
      "Over-provisioned virtual machines and storage that grow without review, alongside resources that run out of capacity at peak.",
      "Infrastructure changes made directly in the console with no record, review or rollback plan.",
    ],
    solutionHeading: "Routine Infrastructure Work, Done Consistently",
    solutionDescription:
      "We combine native cloud tooling, infrastructure as code and documented runbooks so that patching, scaling, certificates, DNS and change are handled the same way every time, on every cloud.",
    differentiatorBullets: [
      "Patching through native services such as Azure Update Manager, AWS Systems Manager Patch Manager and Google Cloud VM Manager, with compliance reported monthly",
      "Certificate and DNS inventory with automated renewal and expiry alerting, so expiry is never the cause of an outage",
      "Changes delivered through Terraform or Bicep with peer review and change records, not console clicks",
      "Capacity and storage reviewed monthly, with rightsizing recommendations shared with your FinOps owners",
    ],
    capabilities: [
      {
        number: "01",
        title: "Compute and Scale Set Operations",
        description: "Operating virtual machines, Azure Virtual Machine Scale Sets, AWS Auto Scaling groups and Google Cloud managed instance groups: images, autoscaling rules, health probes and instance lifecycle.",
        deliverables: ["Golden image build and update pipeline", "Autoscaling policy review and tuning", "Compute inventory and ownership register"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Patching and Configuration Management",
        description: "Scheduled operating system and agent patching with maintenance windows, pre and post checks and reporting, plus configuration kept consistent through code.",
        deliverables: ["Patch schedules and maintenance windows", "Monthly patch compliance report", "Configuration drift detection and correction"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Capacity, Storage and Lifecycle",
        description: "Tracking CPU, memory, disk and throughput trends, resizing ahead of demand, and applying lifecycle rules to Blob Storage, Amazon S3 and Cloud Storage, disks and snapshots.",
        deliverables: ["Monthly capacity and rightsizing review", "Storage tiering and lifecycle policies", "Orphaned disk and snapshot clean-up"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Networking, Certificates, DNS and Change Control",
        description: "Operating load balancers and application gateways, managing TLS certificates and DNS zones, and running a change process with review, approval and rollback for every infrastructure change.",
        deliverables: ["Load balancer and health probe configuration", "Certificate and DNS inventory with expiry alerting", "Change records with rollback plans"],
        iconType: "default",
      },
      { number: "05", title: "Cloud Networking and Hybrid Connectivity", description: "Operating virtual networks and VPCs, peering, route tables and private endpoints, and the hybrid links that connect them to offices and data centres, including VPN gateways, Azure ExpressRoute, AWS Direct Connect and Google Cloud Interconnect.", deliverables: ["Network topology and IP address register", "VPN and private link health monitoring", "Route and firewall rule change records"], iconType: "default" },
      { number: "06", title: "Operating System Lifecycle and Decommissioning", description: "Tracking operating system and image versions against vendor support dates, planning upgrades before end of support, and retiring unused servers and resources safely with dependency checks and documented teardown.", deliverables: ["Operating system support status register", "Upgrade plans for versions approaching end of support", "Decommissioning checklist and records"], iconType: "default" },
    ],
    inclusions: [
      { title: "Run", description: "Keeping infrastructure healthy every day.", items: ["24/7/365 monitoring and alert response", "VM and scale set operations", "Load balancer and health probe management", "Incident handling against the P1 SLA"] },
      { title: "Maintain", description: "Routine work on a reliable schedule.", items: ["OS and agent patching", "Certificate renewal and DNS management", "Storage lifecycle and snapshot housekeeping", "Backup job monitoring"] },
      { title: "Improve", description: "Keeping the estate efficient and controlled.", items: ["Monthly capacity and rightsizing review", "Infrastructure as code coverage", "Change control and drift reporting", "Monthly service report and review call"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Infrastructure Discovery", description: "Inventorying compute, storage, networking, certificates and DNS across each cloud, and reviewing patching, monitoring and change practices.", outcome: "A complete infrastructure register and a list of urgent risks." },
      { step: "02", title: "Onboarding and Stabilisation", description: "Deploying monitoring and patching agents, fixing urgent gaps such as expiring certificates or unpatched machines, and agreeing runbooks and maintenance windows.", outcome: "Infrastructure under monitoring with known risks resolved." },
      { step: "03", title: "Codify and Standardise", description: "Bringing resources under infrastructure as code, standardising images and configurations, and introducing the change control process.", outcome: "Repeatable, reviewable infrastructure across every cloud." },
      { step: "04", title: "Ongoing Operations", description: "Running patching, capacity, storage, certificate, DNS and change work day to day, with monthly reporting and review.", outcome: "Predictable, well-maintained infrastructure with a clear audit trail." },
      { step: "05", title: "Quarterly Infrastructure Review", description: "Reviewing incidents, patch compliance, capacity trends, certificate and DNS changes and infrastructure-as-code coverage with your technical leads.", outcome: "Agreed improvement actions for the following quarter." },
      { step: "06", title: "Annual Lifecycle Roadmap", description: "Planning operating system upgrades, image refreshes, network changes and architecture improvements for the year ahead, aligned to vendor support dates and business plans.", outcome: "A board-ready infrastructure lifecycle roadmap with owners and timelines." },
    ],
    techGroups: [
      { groupName: "Compute and Patching", technologies: ["Azure Virtual Machine Scale Sets", "AWS Auto Scaling Groups", "Google Cloud Managed Instance Groups", "Azure Update Manager", "AWS Systems Manager Patch Manager", "Google Cloud VM Manager"] },
      { groupName: "Networking, DNS and Certificates", technologies: ["Azure Application Gateway", "Elastic Load Balancing", "Cloud Load Balancing", "Azure DNS", "Amazon Route 53", "Cloud DNS", "Azure Key Vault", "AWS Certificate Manager", "Google Certificate Manager"] },
      { groupName: "Storage, Code and Monitoring", technologies: ["Azure Blob Storage", "Amazon S3", "Google Cloud Storage", "Terraform", "Bicep", "Azure Monitor", "Amazon CloudWatch", "Google Cloud Monitoring"] },
      { groupName: "Hybrid and Network Connectivity", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "Google Cloud Interconnect", "Azure VPN Gateway", "AWS Transit Gateway"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Critical infrastructure incidents picked up by an engineer within the contractual SLA.", classification: "contractual" },
      { metric: "24/7/365", label: "Monitoring Cover", description: "Infrastructure watched and handled around the clock, not only in office hours.", classification: "operational" },
      { metric: "Monthly", label: "Capacity Reviews", description: "Regular rightsizing and storage reviews so resources match real demand.", classification: "operational" },
      { metric: "99.99%", label: "Target Availability", description: "Availability target for infrastructure designed and operated across multiple availability zones, as defined in the service agreement.", classification: "contractual" },
    ],
    industries: [
      { name: "Financial Services", description: "Controlled change, documented maintenance windows and resilient multi-zone infrastructure that support operational resilience and audit requirements.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Reliable patching and certificate management for clinical and research systems, with maintenance planned around care and lab schedules.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Autoscaling, image pipelines and load balancer operations that keep customer-facing platforms responsive as usage grows.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Logistics & Supply Chain",
      clientProfile: "Representative scenario: a UK freight and warehousing operator running depot and tracking systems on Azure and AWS.",
      challenge: "Patching was run by hand and regularly missed machines, an expired TLS certificate had already taken the customer tracking portal offline, and changes were made directly in the console with no record. Warehouse systems also depended on site VPN links that nobody was monitoring.",
      solution: "Devopstrio brought patching under Azure Update Manager and AWS Systems Manager Patch Manager with agreed maintenance windows, built a certificate and DNS inventory with automated renewal and expiry alerting, and moved infrastructure changes into Terraform with peer review. VPN and private connectivity were added to round-the-clock monitoring with documented runbooks.",
      outcomes: [
        { stat: "Zero", label: "Outages caused by expired certificates after automated renewal was introduced" },
        { stat: "< 15 min", label: "P1 infrastructure incident response under the agreed SLA" },
        { stat: "Monthly", label: "Patch compliance and capacity reporting reviewed with the operations team" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We operate infrastructure on all three using each cloud's native services, such as Virtual Machine Scale Sets, Auto Scaling groups and managed instance groups for compute, and Azure DNS, Route 53 and Cloud DNS for name resolution. Runbooks, change control and reporting are the same whichever cloud a resource sits in." },
      { question: "How is this different from Cloud Managed Services?", answer: "Cloud Managed Services is our broader offering covering the whole cloud platform, including security posture, backup, cost and service management. Cloud Infrastructure Management focuses on the infrastructure layer: compute, storage, networking, patching, certificates, DNS and change. Many clients take it as part of a wider managed service." },
      { question: "How do you handle patching without disrupting services?", answer: "We agree maintenance windows per workload, patch in rings starting with non-production, run pre and post checks, and for scale sets or instance groups roll updates through instances so capacity is maintained. Emergency patches for critical vulnerabilities follow an expedited process agreed with you." },
      { question: "Do you manage infrastructure that was not built with infrastructure as code?", answer: "Yes. We manage existing resources as they are, then bring them under Terraform or Bicep progressively, starting with the resources that change most often or carry the most risk." },
      { question: "Is server operating system management included?", answer: "Operating system patching and configuration for cloud virtual machines is included. For deeper administration of Windows and Linux servers, including on-premises hardware, see our Server Management service." },
    ],
    finalCta: {
      heading: "Put Your Cloud Infrastructure in Safe Hands",
      description: "Tell us what you run on Azure, AWS and Google Cloud. We will review your compute, storage and networking and propose a managed service with a clear SLA.",
      primaryLabel: "Request an Infrastructure Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Speak with a Cloud Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Late or incomplete patching of cloud virtual machines.",
      "Outages caused by expired certificates and unmanaged DNS changes.",
      "Capacity and storage that are either over-provisioned or run out at peak.",
      "Untracked console changes with no review or rollback.",
    ],
    devopstrioSolution:
      "Devopstrio runs the cloud infrastructure layer on Azure, AWS and Google Cloud: VM and scale set operations, scheduled patching, capacity and storage lifecycle, load balancers, certificates, DNS and infrastructure-as-code change control, backed by 24/7/365 monitoring and a sub-15-minute P1 response.",
    scopeOfServices: [
      { title: "Compute Operations", description: "Virtual machines, scale sets, images and autoscaling." },
      { title: "Patching and Configuration", description: "Scheduled patching, compliance reporting and drift correction." },
      { title: "Capacity and Storage", description: "Rightsizing, storage tiering, lifecycle rules and snapshot housekeeping." },
      { title: "Networking and Change Control", description: "Load balancers, certificates, DNS and controlled infrastructure change." },
    ],
    keyCapabilities: [
      "VM and Scale Set Operations",
      "Scheduled Patching and Compliance",
      "Certificate and DNS Management",
      "Infrastructure-as-Code Change Control",
    ],
    technologies: ["Microsoft Azure", "AWS", "Google Cloud", "Terraform", "Azure Update Manager", "AWS Systems Manager", "Amazon Route 53", "AWS Certificate Manager"],
    businessBenefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Contractual response to critical infrastructure incidents." },
      { metric: "24/7/365", label: "Monitoring Cover", description: "Round-the-clock monitoring and engineering cover." },
      { metric: "Monthly", label: "Capacity Reviews", description: "Resources kept in line with real demand." },
    ],
    relatedServices: ["cloud-managed-services", "server-management", "infrastructure-as-code"],
  },
  {
    id: "cloud-data-platform-management",
    slug: "cloud-data-platform-management",
    title: "Cloud Data Platform Management",
    category: "infrastructure",
    badge: "Analytics and Data Engineering",
    iconName: "Warehouse",
    shortDescription:
      "Managed operation of cloud analytics platforms such as Microsoft Fabric, Databricks, Snowflake, BigQuery and Redshift, including pipelines, governance and cost control.",
    slaTier: "Data Platform Operations - 24/7 Pipeline Monitoring",
    seoTitle: "Cloud Data Platform Management UK | Devopstrio",
    seoDescription:
      "Managed data platforms on Azure, AWS and Google Cloud. Fabric, Databricks, Snowflake, BigQuery and Redshift operations, pipeline monitoring and governance.",
    heroHeadline: "Cloud Data Platform Management for Analytics and Data Engineering",
    heroSubheadline:
      "We run the platforms behind your reporting, analytics and AI: warehouses, lakehouses and pipelines kept reliable, governed and cost-controlled, so your data team can focus on the data.",
    heroCtas: {
      primary: { label: "Request a Data Platform Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Data Platform Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "24/7/365", label: "Pipeline Monitoring", classification: "operational", disclaimer: "Continuous monitoring of in-scope pipelines and platform services, with on-call response to failures.", approved: true },
      { value: "< 15 min", label: "P1 Incident Response", classification: "contractual", disclaimer: "Response time for priority 1 data platform incidents under the agreed SLA.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Data, workspaces, accounts and platform subscriptions remain owned by the client.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Platform configuration and pipelines held as code in your repositories, using open table formats where supported.", approved: true },
    ],
    overviewParagraphs: [
      "Modern analytics platforms are powerful but demanding to run. Pipelines fail overnight and dashboards show stale numbers by morning; compute clusters and warehouses are left running; access to sensitive data is granted case by case; and nobody is quite sure who owns the platform as opposed to the data on it.",
      "Devopstrio manages the platform layer for analytics and data engineering on Azure, AWS and Google Cloud, including Microsoft Fabric and Azure Synapse, Databricks, Snowflake, Google BigQuery and Amazon Redshift. We monitor and support pipelines, operate lakehouse storage, apply governance with Microsoft Purview, Google Dataplex and AWS Lake Formation, and keep consumption costs under control. This is distinct from transactional database administration, which our Database Management service covers.",
    ],
    challenges: [
      "Pipeline failures discovered only when business users notice missing or stale reports.",
      "Warehouse and cluster consumption rising each month without clear attribution to teams or workloads.",
      "Sensitive data spread across lakes and warehouses with inconsistent access controls and no lineage.",
      "Data engineers spending their time on platform upkeep, upgrades and permissions rather than delivering data products.",
    ],
    solutionHeading: "A Reliable, Governed Platform for Your Data Team",
    solutionDescription:
      "We take responsibility for the platform itself, its availability, pipelines, security, governance and cost, while your analysts and engineers keep ownership of data models, transformations and business logic.",
    differentiatorBullets: [
      "Experience across Microsoft Fabric, Azure Synapse, Databricks, Snowflake, BigQuery and Amazon Redshift, so recommendations are not tied to one vendor",
      "Pipeline monitoring with failure alerting, freshness checks and documented runbooks for Data Factory, AWS Glue, Dataflow and orchestration tools",
      "Governance built on Microsoft Purview, Google Dataplex, AWS Lake Formation and Unity Catalog for cataloguing, lineage and access control",
      "Consumption cost controls such as auto-suspend, resource monitors, budgets and workload attribution, reviewed monthly",
    ],
    capabilities: [
      {
        number: "01",
        title: "Platform Operations",
        description: "Running warehouse and lakehouse platforms day to day: workspace and capacity configuration, cluster and warehouse policies, upgrades, runtime versions, networking and private connectivity.",
        deliverables: ["Platform configuration managed as code", "Runtime and version upgrade plan", "Workspace, capacity and cluster standards"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Pipeline Monitoring and Support",
        description: "Monitoring ingestion and transformation pipelines in Azure Data Factory and Fabric pipelines, AWS Glue, Google Cloud Dataflow and orchestration tools such as Apache Airflow, with alerting, triage and reruns.",
        deliverables: ["Pipeline failure and freshness alerting", "Runbooks for common failure modes", "Monthly pipeline reliability report"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Data Governance and Access",
        description: "Cataloguing data, tracking lineage, classifying sensitive information and managing role-based and fine-grained access using Purview, Dataplex, Lake Formation and Unity Catalog.",
        deliverables: ["Data catalogue and lineage coverage", "Sensitive data classification", "Quarterly data access review"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Cost and Performance Control",
        description: "Attributing consumption to teams and workloads, tuning warehouse sizing, auto-suspend and slot or capacity commitments, and applying storage lifecycle rules to lakehouse data.",
        deliverables: ["Consumption attribution by team and workload", "Warehouse and cluster rightsizing recommendations", "Budget and usage alerting"],
        iconType: "default",
      },
      { number: "05", title: "BI Capacity and Reporting Gateway Operations", description: "Managing Power BI and Fabric capacities, Looker instances, dataset refresh schedules and on-premises data gateways, so reports refresh on time and capacity throttling is spotted before users are affected.", deliverables: ["Capacity utilisation and throttling monitoring", "Refresh schedule and failure alerting", "Data gateway patching and high availability"], iconType: "default" },
      { number: "06", title: "Data Platform Release Management", description: "Promoting platform configuration and pipeline changes from development to test to production using Fabric deployment pipelines, Databricks Asset Bundles and CI/CD, with review and rollback for every release.", deliverables: ["Separate development, test and production workspaces", "Automated deployment pipelines for platform changes", "Release records with rollback steps"], iconType: "default" },
    ],
    inclusions: [
      { title: "Platform", description: "Keeping the data platform available and current.", items: ["Warehouse, lakehouse and workspace operations", "Upgrades and runtime management", "Private networking and identity integration", "Platform configuration as code"] },
      { title: "Pipelines", description: "Making sure data arrives on time.", items: ["24/7/365 pipeline monitoring", "Failure triage and reruns", "Data freshness checks", "Runbooks and incident reports"] },
      { title: "Governance and Cost", description: "Controlled, accountable data use.", items: ["Catalogue, lineage and classification", "Access reviews and fine-grained permissions", "Consumption attribution and budgets", "Monthly cost and performance review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Data Platform Assessment", description: "Reviewing platform architecture, pipelines, governance, security and consumption costs across the data services you run.", outcome: "A risk and improvement report covering reliability, governance and cost." },
      { step: "02", title: "Onboarding and Monitoring", description: "Connecting pipelines and platform services to monitoring, defining alert routes, freshness checks and runbooks, and agreeing responsibilities with your data team.", outcome: "Pipelines and platform under 24/7/365 monitoring with clear ownership." },
      { step: "03", title: "Governance and Cost Foundations", description: "Implementing cataloguing, lineage, classification and access controls, plus consumption attribution, budgets and auto-suspend policies.", outcome: "A governed platform with visible, attributable costs." },
      { step: "04", title: "Ongoing Platform Management", description: "Running operations, upgrades, pipeline support, access reviews and monthly cost and performance reviews.", outcome: "A dependable platform that your data team can build on." },
      { step: "05", title: "Quarterly Platform Review", description: "Reviewing pipeline reliability, consumption trends, access review results and upcoming vendor changes with your data leadership.", outcome: "Agreed platform priorities and cost actions for the next quarter." },
      { step: "06", title: "Annual Platform Roadmap", description: "Planning major upgrades and platform decisions for the year ahead, such as runtime changes, capacity commitments or a phased move from Azure Synapse to Microsoft Fabric.", outcome: "A board-ready data platform roadmap aligned to analytics and AI plans." },
    ],
    techGroups: [
      { groupName: "Warehouses and Lakehouses", technologies: ["Microsoft Fabric", "Azure Synapse Analytics", "Databricks", "Snowflake", "Google BigQuery", "Amazon Redshift"] },
      { groupName: "Pipelines and Orchestration", technologies: ["Azure Data Factory", "Fabric Data Pipelines", "AWS Glue", "Google Cloud Dataflow", "Apache Airflow", "dbt"] },
      { groupName: "Storage and Governance", technologies: ["Azure Data Lake Storage", "Amazon S3", "Google Cloud Storage", "Delta Lake and Apache Iceberg", "Microsoft Purview", "Google Dataplex", "AWS Lake Formation", "Unity Catalog"] },
      { groupName: "BI and Platform Delivery", technologies: ["Power BI", "Looker", "Databricks Asset Bundles", "GitHub Actions", "Terraform"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Pipeline Monitoring", description: "Failures caught and handled before business users open their reports.", classification: "operational" },
      { metric: "Monthly", label: "Cost Reviews", description: "Consumption attributed to teams and workloads, with rightsizing actions agreed.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Configuration as code and open table formats that keep your options open.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Incident Response", description: "Priority 1 data platform incidents picked up by an engineer within the contractual SLA.", classification: "contractual" },
    ],
    industries: [
      { name: "Financial Services", description: "Lineage, access controls and reliable pipelines for regulatory reporting, risk models and management information that must be accurate and on time.", complianceTags: ["FCA", "UK GDPR", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Governed analytics and research platforms with sensitive data classification, controlled access and auditable use of patient and trial data.", complianceTags: ["NHS DSPT", "UK GDPR", "GxP"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Product analytics and customer-facing data features on platforms whose consumption costs are tracked against usage and margin.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Healthcare & Life Sciences",
      clientProfile: "Representative scenario: a UK clinical research organisation running analytics on Azure with Databricks and Power BI.",
      challenge: "Overnight ingestion pipelines failed silently, so study teams often opened stale dashboards in the morning. Databricks clusters were left running and consumption could not be attributed to studies, while access to sensitive trial data was granted case by case with no lineage.",
      solution: "Devopstrio connected Azure Data Factory and Databricks jobs to round-the-clock monitoring with freshness checks and runbooks, and introduced cluster policies, auto-termination and consumption tagging by study. Unity Catalog and Microsoft Purview were implemented for cataloguing, lineage, sensitive data classification and quarterly access reviews.",
      outcomes: [
        { stat: "24/7/365", label: "Pipeline monitoring with failures handled before study teams open their reports" },
        { stat: "Monthly", label: "Consumption attributed to studies and reviewed with finance and data leads" },
        { stat: "Audit-ready", label: "Lineage and access records for sensitive trial datasets" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We manage the native analytics services on each cloud, including Microsoft Fabric, Azure Synapse and Data Factory on Azure, Amazon Redshift, AWS Glue and Lake Formation on AWS, and BigQuery, Dataflow and Dataplex on Google Cloud, as well as Databricks and Snowflake, which run on all three." },
      { question: "How is this different from your Database Management service?", answer: "Database Management covers transactional databases such as SQL Server, PostgreSQL and MySQL that run applications. Cloud Data Platform Management covers analytics platforms: warehouses, lakehouses, pipelines and data governance used for reporting, analytics and AI." },
      { question: "Who owns the data models and transformations?", answer: "Your team does, unless agreed otherwise. We are responsible for the platform, its availability, pipelines running, security, governance tooling and cost controls. Your analysts and engineers own the data models, business logic and data quality rules, and we work with them through an agreed responsibility matrix." },
      { question: "Can you help us control Snowflake, Databricks or BigQuery costs?", answer: "Yes. We attribute consumption to teams and workloads, tune warehouse and cluster sizes, enforce auto-suspend and auto-termination, set resource monitors and budgets, review slot or capacity commitments and apply lifecycle rules to stored data." },
      { question: "Should we move from Azure Synapse to Microsoft Fabric?", answer: "It depends on your workloads, licensing and roadmap. Microsoft is focusing new analytics investment on Fabric, so many Synapse users are planning a move. We can assess your current Synapse estate and plan a phased migration, or continue to run Synapse where it remains the right fit." },
    ],
    finalCta: {
      heading: "Give Your Data Team a Platform They Can Rely On",
      description: "Start with a data platform assessment covering reliability, governance and cost across Fabric, Databricks, Snowflake, BigQuery or Redshift, wherever you run it.",
      primaryLabel: "Request a Data Platform Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Data Platform Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Pipeline failures found only when reports go stale.",
      "Rising, unattributed warehouse and cluster consumption.",
      "Inconsistent access control and no lineage for sensitive data.",
      "Data engineers absorbed by platform upkeep.",
    ],
    devopstrioSolution:
      "Devopstrio manages cloud analytics and data engineering platforms on Azure, AWS and Google Cloud, covering Fabric, Synapse, Databricks, Snowflake, BigQuery and Redshift: platform operations, 24/7/365 pipeline monitoring, governance with Purview, Dataplex and Lake Formation, and monthly consumption cost control.",
    scopeOfServices: [
      { title: "Platform Operations", description: "Warehouse, lakehouse and workspace configuration, upgrades and networking." },
      { title: "Pipeline Monitoring", description: "Alerting, freshness checks, triage and reruns for data pipelines." },
      { title: "Data Governance", description: "Catalogue, lineage, classification and access reviews." },
      { title: "Cost and Performance", description: "Consumption attribution, rightsizing, auto-suspend and budgets." },
    ],
    keyCapabilities: [
      "Fabric, Databricks, Snowflake, BigQuery and Redshift",
      "24/7/365 Pipeline Monitoring",
      "Purview, Dataplex and Lake Formation Governance",
      "Consumption Cost Control",
    ],
    technologies: ["Microsoft Fabric", "Azure Synapse Analytics", "Databricks", "Snowflake", "Google BigQuery", "Amazon Redshift", "Azure Data Factory", "AWS Glue", "Microsoft Purview"],
    businessBenefits: [
      { metric: "24/7/365", label: "Pipeline Monitoring", description: "Data failures handled before they reach business users." },
      { metric: "Monthly", label: "Cost Reviews", description: "Platform consumption attributed and kept under control." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Code-managed configuration and open table formats." },
    ],
    relatedServices: ["database-management", "managed-finops", "cloud-governance"],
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
    seoTitle: "Azure Managed Services UK | Azure MSP Partner | Devopstrio",
    seoDescription:
      "Certified Azure managed services provider UK. Proactive 24/7 Azure monitoring, VM fleet operations, automated patching, governance, and SLA support.",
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
      { question: "How do you achieve 20–40% savings on Azure spend?", answer: "We perform an in-depth FinOps audit to identify idle resources, rightsize oversized instances, convert on-demand compute to Azure Savings Plans, and automate shut-down schedules for non-production environments. Based on Devopstrio FinOps assessments, 2025–2026. Savings vary by estate." },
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
    seoTitle: "AWS Managed Services UK | AWS MSP Cloud Partner | Devopstrio",
    seoDescription:
      "Enterprise AWS managed services and AWS MSP partner UK. 24/7 telemetry, Well-Architected reviews, cloud cost optimization, and automated infrastructure.",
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
    seoTitle: "Google Cloud Managed Services UK | GCP MSP | Devopstrio",
    seoDescription:
      "Premier Google Cloud managed services UK. Enterprise GCP infrastructure, Google Kubernetes Engine (GKE), BigQuery analytics, and 24/7 engineering SLA.",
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
    seoTitle: "Microsoft 365 Managed Services London & UK | Devopstrio",
    seoDescription:
      "Complete Microsoft 365 managed services in London and UK. Intune device management, Entra ID zero-trust security, anti-phishing, and 24/7 administration.",
    heroHeadline: "Complete Microsoft 365 Administration & Enterprise Security",
    heroSubheadline:
      "Unlock the full power of Microsoft 365. Protect business emails against phishing, manage mobile devices with Intune, and maintain seamless collaboration.",
    heroCtas: {
      primary: { label: "Get a Microsoft 365 Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an M365 Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 incidents affecting in-scope Microsoft 365 services, as defined in the service agreement.", approved: true },
      { value: "24/7/365", label: "Security Alert Cover", classification: "operational", disclaimer: "High-severity alerts from Microsoft Defender and Entra ID sign-in risk detections are monitored and actioned around the clock under the agreed service scope.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "The Microsoft 365 tenant, licences and data remain owned by the client; Devopstrio administers through delegated, role-based access that can be revoked at any time.", approved: true },
      { value: "Monthly", label: "Secure Score Review", classification: "operational", disclaimer: "Microsoft Secure Score and tenant configuration are reviewed each month, with recommended improvements tracked to completion.", approved: true },
    ],
    overviewParagraphs: [
      "Microsoft 365 is where most organisations keep their email, files, meetings and identities, which makes it the first target for attackers and the first place where untidy administration causes problems. Weak email authentication lets spoofed messages through, missing conditional access leaves accounts exposed to password attacks, unmanaged phones sync company files, and SharePoint and Teams permissions spread until nobody knows who can see what.",
      "Devopstrio manages and secures your Microsoft 365 tenant as an ongoing service. We harden Exchange Online and Defender for Office 365, set up Microsoft Entra ID conditional access and phishing-resistant MFA, manage devices and apps through Intune, govern SharePoint and Teams, and handle the daily administration: joiners and leavers, licences, mailboxes, groups and support requests. Each month we review Secure Score, sign-in risk and licence use with you.",
    ],
    challenges: [
      "Phishing and business email compromise reaching users because SPF, DKIM and DMARC are not fully enforced.",
      "Accounts protected only by passwords or SMS codes, with no conditional access policies blocking risky sign-ins.",
      "Company data on personal and unmanaged phones and laptops with no compliance or app protection policies.",
      "Teams and SharePoint sites with broad or external sharing nobody has reviewed, creating oversharing risk ahead of Microsoft 365 Copilot adoption.",
    ],
    solutionHeading: "A Secure, Well-Run Microsoft 365 Tenant",
    solutionDescription:
      "We start with a tenant security and configuration review, fix the high-risk gaps first, and then run the tenant for you. Security policies are applied in report-only mode before enforcement, changes are documented, and daily administration is handled through our service desk, so your users get fast help and your tenant stays aligned to Microsoft's recommended baselines.",
    differentiatorBullets: [
      "Email authentication taken all the way to an enforced DMARC policy, not left at monitoring only",
      "Conditional access and phishing-resistant MFA tested in report-only mode before enforcement to avoid locking users out",
      "Intune compliance and app protection policies that cover company-owned and personal devices",
      "Joiners, movers and leavers handled to an agreed checklist, with licences reclaimed when people leave",
    ],
    capabilities: [
      {
        number: "01",
        title: "Email Security and Exchange Online",
        description: "Configuring SPF, DKIM and DMARC through to enforcement, Defender for Office 365 Safe Links, Safe Attachments and anti-phishing policies, and managing mailboxes, shared mailboxes, distribution lists and mail flow rules.",
        deliverables: ["SPF, DKIM and DMARC enforcement plan with reporting", "Defender for Office 365 policy configuration", "Mailbox and mail flow administration"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Identity and Access with Entra ID",
        description: "Designing conditional access policies, rolling out phishing-resistant MFA such as passkeys and Microsoft Authenticator, enabling self-service password reset, and reviewing privileged roles and guest accounts.",
        deliverables: ["Conditional access policy set tested in report-only mode", "MFA and passwordless rollout plan", "Quarterly privileged role and guest access review"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Device and App Management with Intune",
        description: "Enrolling Windows, macOS, iOS and Android devices, enforcing compliance policies including disk encryption, deploying apps and configuration profiles, and applying app protection policies to personal devices.",
        deliverables: ["Compliance and configuration profiles per platform", "App protection policies for personal devices", "Remote wipe and lost device procedure"],
        iconType: "default",
      },
      {
        number: "04",
        title: "SharePoint, Teams and Daily Administration",
        description: "Setting Teams creation and external sharing policies, tidying SharePoint permissions, applying retention and sensitivity labels, and handling joiners, leavers, licence assignment and day-to-day user requests.",
        deliverables: ["Teams and SharePoint governance policy", "Sharing and permissions review with remediation", "Joiner, mover and leaver process with licence reclaim"],
        iconType: "default",
      },
      { number: "05", title: "Data Loss Prevention and Copilot Readiness", description: "Configuring Microsoft Purview data loss prevention, auto-labelling for sensitive information, and SharePoint Advanced Management oversharing reports, so Microsoft 365 Copilot only surfaces content users should already see.", deliverables: ["Data loss prevention policies for email, Teams and OneDrive", "Oversharing report and site permission remediation", "Copilot readiness checklist and pilot plan"], iconType: "default" },
      { number: "06", title: "Service Health and Change Management", description: "Tracking Microsoft 365 service health incidents and Message Center announcements, assessing the impact of upcoming feature and policy changes, and communicating them to users and administrators before they land.", deliverables: ["Service health incident notifications", "Monthly summary of upcoming Microsoft changes and their impact", "User communication templates for major changes"], iconType: "default" },
    ],
    inclusions: [
      { title: "Secure", description: "Protecting identities, email and data.", items: ["Conditional access and MFA policies", "Defender for Office 365 anti-phishing configuration", "DMARC enforcement and reporting", "Monthly Secure Score review"] },
      { title: "Manage", description: "Running the tenant day to day.", items: ["User, group and mailbox administration", "Licence assignment and reclaim", "Intune device enrolment and compliance", "Service desk support for Microsoft 365 issues"] },
      { title: "Govern", description: "Keeping collaboration under control.", items: ["Teams creation and naming policy", "SharePoint and external sharing review", "Retention and sensitivity labels", "Guest account and access reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Tenant Review", description: "Assessing identity, email security, device management, sharing settings, licences and Secure Score across your Microsoft 365 tenant.", outcome: "Prioritised list of security and configuration gaps." },
      { step: "02", title: "Hardening", description: "Fixing the high-risk gaps first: MFA and conditional access, email authentication, Defender policies and external sharing settings.", outcome: "Tenant aligned to Microsoft recommended security baselines." },
      { step: "03", title: "Onboarding to Managed Service", description: "Setting up delegated access, documenting the tenant, agreeing joiner and leaver processes and connecting alerts to our service desk.", outcome: "Tenant ready for day-to-day managed administration." },
      { step: "04", title: "Ongoing Management", description: "Daily administration, security alert handling, policy updates as Microsoft releases changes, and monthly reviews of Secure Score and licence use.", outcome: "A secure, tidy tenant that stays that way." },
      { step: "05", title: "Quarterly Tenant Review", description: "Reviewing Secure Score trends, conditional access results, sharing and guest activity, licence use and open actions with your IT and security leads.", outcome: "Agreed security and governance priorities for the next quarter." },
      { step: "06", title: "Annual Licence and Roadmap Planning", description: "Planning licence renewals, edition changes and adoption of new capabilities such as Copilot or advanced Purview features ahead of your Microsoft renewal date.", outcome: "A board-ready Microsoft 365 roadmap and licence plan." },
    ],
    techGroups: [
      { groupName: "Productivity and Collaboration", technologies: ["Microsoft 365", "Exchange Online", "SharePoint", "Microsoft Teams", "OneDrive"] },
      { groupName: "Identity and Devices", technologies: ["Microsoft Entra ID", "Microsoft Intune", "Conditional Access", "Windows Autopilot"] },
      { groupName: "Security and Compliance", technologies: ["Defender for Office 365", "Microsoft Defender XDR", "Microsoft Purview", "Microsoft Secure Score"] },
      { groupName: "Data Protection and Copilot", technologies: ["Microsoft Purview Data Loss Prevention", "Microsoft Purview Information Protection", "SharePoint Advanced Management", "Microsoft 365 Copilot", "Microsoft 365 admin center"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response SLA", description: "Contractual response time for Priority 1 incidents affecting Microsoft 365 services.", classification: "contractual" },
      { metric: "24/7/365", label: "Security Alert Cover", description: "High-severity Defender and sign-in risk alerts handled around the clock.", classification: "operational" },
      { metric: "100%", label: "Tenant Sovereignty", description: "Your tenant, licences and data stay yours, administered through revocable delegated access.", classification: "operational" },
      { metric: "Monthly", label: "Secure Score Review", description: "Secure Score and tenant configuration reviewed each month, with improvements tracked to completion.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Conditional access, retention policies and email security configured to support record-keeping, data protection and operational resilience expectations, with evidence available for audit.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Legal & Professional Services", description: "Protecting client confidentiality with sensitivity labels, controlled external sharing in Teams and SharePoint, and strong defences against invoice fraud and email impersonation.", complianceTags: ["SRA", "Cyber Essentials"], iconType: "legal" },
      { name: "Healthcare & Life Sciences", description: "Secure email, managed devices and controlled sharing for clinical and administrative staff handling patient information.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Legal & Professional Services",
      clientProfile: "Representative scenario: a UK law firm with offices in London and the regions, preparing to adopt Microsoft 365 Copilot.",
      challenge: "Spoofed emails impersonating partners were reaching finance staff because DMARC sat at monitoring only, and several fee earners still signed in with passwords and SMS codes. Matter files were shared widely across Teams and SharePoint, raising concerns about what Copilot would expose.",
      solution: "Devopstrio took DMARC through to enforcement, tuned Defender for Office 365 impersonation protection, and rolled out conditional access with phishing-resistant MFA after a report-only trial. Sensitivity labels, data loss prevention and an oversharing clean-up using SharePoint Advanced Management were completed before a controlled Copilot pilot.",
      outcomes: [
        { stat: "100%", label: "User accounts covered by conditional access and phishing-resistant MFA" },
        { stat: "Monthly", label: "Secure Score, sign-in risk and sharing activity reviewed with the firm" },
        { stat: "24/7/365", label: "High-severity Defender and sign-in risk alerts handled around the clock" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Can you help us migrate from Google Workspace to Microsoft 365?", answer: "Yes. We have executed hundreds of seamless mailbox, calendar, contacts, and drive migrations with zero message loss or downtime." },
      { question: "Which Microsoft 365 licences do we need for these security features?", answer: "Microsoft 365 Business Premium covers most needs for organisations up to 300 users, including Intune, Entra ID P1 conditional access and Defender for Office 365 Plan 1. Larger organisations typically use Microsoft 365 E3 or E5, with E5 adding Entra ID P2 risk-based policies and Defender for Office 365 Plan 2. We review your current licences and recommend only what you need." },
      { question: "Will enforcing MFA and conditional access disrupt our users?", answer: "We roll policies out in report-only mode first, review the sign-in logs to see who would be affected, communicate the change, and then enforce in stages. Break-glass accounts are set up and excluded so administrators cannot be locked out." },
      { question: "Do you handle day-to-day user administration?", answer: "Yes. Joiners, movers and leavers, licence changes, mailbox and shared mailbox requests, group and Teams membership, and password or MFA resets are all handled through our service desk under the agreed SLA." },
      { question: "Do we keep ownership of our Microsoft 365 tenant?", answer: "Yes. The tenant, its data and its licences remain yours. We work through delegated, role-based administrative access with least privilege, which you can review or remove at any time." },
    ],
    finalCta: {
      heading: "Secure and Simplify Your Microsoft 365 Tenant",
      description: "Get a review of your tenant's identity, email security, devices and sharing settings, with a prioritised list of fixes. Start with a Microsoft 365 assessment or a 30-minute call with an engineer.",
      primaryLabel: "Get a Microsoft 365 Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an M365 Engineer",
      secondaryHref: "/request-consultation",
    },
  },
  {
    id: "managed-finops",
    slug: "managed-finops",
    title: "Managed FinOps",
    category: "cloud",
    badge: "Save 30-45% Cloud Spend",
    iconName: "TrendingDown",
    shortDescription:
      "Continuous cloud cost optimization, waste elimination, automated rightsizing, and reservation governance across AWS, Azure, and Google Cloud.",
    seoTitle: "Managed FinOps Services UK | Devopstrio",
    seoDescription:
      "Reduce cloud expenditure by 25-45% with managed FinOps services. Continuous waste elimination, commitment discounts, unit economics, and 24/7 cost alerts.",
    heroHeadline: "Slash Cloud Invoices by 30% to 45% with Managed FinOps",
    heroSubheadline:
      "Stop leaking budget on idle cloud infrastructure. Devopstrio combines FinOps certified practitioners with automated tooling to maximize cloud efficiency.",
    heroCtas: {
      primary: { label: "Get a FinOps Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a FinOps Practitioner", href: "/request-consultation" },
    },
    claims: [
      { value: "30-45%", label: "Typical Savings Identified", classification: "representative", disclaimer: "Representative range based on Devopstrio cost assessments, 2025–2026. Savings vary by estate, commitment appetite and workload profile.", approved: true },
      { value: "Monthly", label: "FinOps Review Cadence", classification: "operational", disclaimer: "Cost, budget, forecast and allocation reporting is reviewed with finance and engineering stakeholders every month as standard.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Billing accounts, subscriptions, projects and any commitments purchased remain in the client's name.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "The FinOps practice is built on native cloud billing tools, FOCUS-format billing data and open-source tooling that the client keeps.", approved: true },
    ],
    overviewParagraphs: [
      "Cutting a cloud bill once is not enough. New projects launch, teams scale up, commitments expire and prices change, so without an ongoing practice the savings fade within a year. Finance sees one large invoice it cannot break down, engineering teams never see what their services cost, and budget overruns are discovered at month end rather than when they start.",
      "Devopstrio's Managed FinOps service runs that ongoing practice for you, following the FinOps Foundation framework of Inform, Optimise and Operate. We put cost allocation and tagging in place, give every team showback or chargeback reporting, set budgets and anomaly alerts, forecast spend, track unit costs, govern commitment coverage and run a monthly review with finance and engineering. Hands-on savings engineering is delivered through our Cloud Cost Optimization service.",
    ],
    challenges: [
      "Cloud spend that cannot be attributed to teams, products or customers because tagging is incomplete or inconsistent.",
      "Budget overruns and cost spikes discovered when the invoice arrives, weeks after they started.",
      "Finance and engineering working from different numbers, with no shared forecast or review process.",
      "Reservations and Savings Plans bought once and then left unmonitored, expiring or sitting underused.",
    ],
    solutionHeading: "An Ongoing FinOps Practice, Run for You",
    solutionDescription:
      "We act as your FinOps team. We define the allocation model and tagging policy, enforce it with cloud policies, build reporting each team can use, set budgets and anomaly alerts, and forecast spend with finance. Every month we review cost, unit economics, commitment coverage and open optimisation actions with your stakeholders, so cost becomes a routine part of how engineering and finance work.",
    differentiatorBullets: [
      "Cost allocation and tagging enforced through Azure Policy, AWS tag policies and Google Cloud labels, not left to goodwill",
      "Showback or chargeback reporting built on FOCUS-format billing data across every cloud",
      "Anomaly alerts routed to the owning team so spikes are investigated within days, not at month end",
      "A monthly review cadence with finance and engineering, run by FinOps Certified Practitioners",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cost Allocation and Tagging",
        description: "Designing an allocation model by business unit, product, environment and cost centre, defining a mandatory tagging and labelling policy, enforcing it with cloud policies, and allocating shared and untaggable costs fairly.",
        deliverables: ["Allocation model and tagging policy", "Policy-based tag enforcement and compliance report", "Shared cost allocation rules"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Budgets, Forecasting and Anomaly Detection",
        description: "Setting budgets per team, subscription, account or project, building rolling forecasts with finance, and configuring cost anomaly detection in Microsoft Cost Management, AWS Cost Anomaly Detection and Google Cloud budgets.",
        deliverables: ["Budgets and alert thresholds per cost owner", "Rolling monthly and annual spend forecast", "Anomaly alerts routed to owning teams"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Showback, Chargeback and Unit Economics",
        description: "Building cost reports and dashboards for each team, setting up showback or chargeback to cost centres, and tracking unit costs such as cost per customer, per transaction or per environment.",
        deliverables: ["Team-level cost dashboards", "Showback or chargeback reports for finance", "Unit cost metrics and trend tracking"],
        iconType: "default",
      },
      {
        number: "04",
        title: "FinOps Governance and Commitment Oversight",
        description: "Running the monthly FinOps review, tracking optimisation actions to their owners, maintaining cost guardrails, and monitoring the utilisation, coverage and expiry dates of existing Reservations, Savings Plans and Committed Use Discounts.",
        deliverables: ["Monthly FinOps review pack and action log", "Commitment utilisation, coverage and expiry tracker", "Cost guardrails and policy exceptions register"],
        iconType: "default",
      },
      { number: "05", title: "Kubernetes and Shared Platform Cost Allocation", description: "Allocating the cost of shared clusters, platforms and networking to the teams and products that use them, using OpenCost or Kubecost for namespace and workload costs and agreed split rules for shared services.", deliverables: ["Namespace and workload cost allocation", "Shared platform cost split model", "Team-level container cost reporting"], iconType: "default" },
      { number: "06", title: "AI and Marketplace Spend Visibility", description: "Bringing fast-growing spend such as Azure OpenAI, Amazon Bedrock and Vertex AI usage and cloud marketplace purchases into the allocation model, with budgets and anomaly alerts for each owning team.", deliverables: ["AI service spend allocated by team and use case", "Marketplace purchase tracking and ownership", "Budgets and anomaly alerts for AI consumption"], iconType: "default" },
    ],
    inclusions: [
      { title: "Inform", description: "Making cloud cost visible.", items: ["Billing data ingestion across Azure, AWS and Google Cloud", "Allocation model and tagging policy", "Team and cost centre dashboards", "Unit cost metrics"] },
      { title: "Plan", description: "Keeping spend predictable.", items: ["Budgets per cost owner", "Rolling spend forecasts with finance", "Cost anomaly detection and alerting", "Commitment coverage and expiry tracking"] },
      { title: "Operate", description: "Making cost part of how you work.", items: ["Monthly FinOps review with stakeholders", "Optimisation action tracking by owner", "Tagging compliance and guardrail reporting", "FinOps maturity assessment and roadmap"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "FinOps Assessment", description: "Reviewing billing data, tagging coverage, budgets, commitments and current reporting, and assessing FinOps maturity across your teams.", outcome: "Maturity baseline and a prioritised FinOps roadmap." },
      { step: "02", title: "Visibility and Allocation", description: "Setting up billing exports, defining the allocation model and tagging policy, enforcing tags and building team-level dashboards.", outcome: "Every pound of cloud spend attributed to an owner." },
      { step: "03", title: "Budgets and Guardrails", description: "Agreeing budgets and forecasts with finance, configuring anomaly alerts and putting cost guardrails and commitment tracking in place.", outcome: "Predictable spend with early warning of overruns." },
      { step: "04", title: "Monthly FinOps Operations", description: "Running the monthly review, tracking actions, reporting unit costs and maturing the practice over time.", outcome: "An embedded, ongoing FinOps practice." },
      { step: "05", title: "Quarterly Business Review", description: "Reviewing spend against budget and forecast, unit cost trends, allocation accuracy and the outcome of optimisation actions with finance and engineering leadership.", outcome: "Re-forecast spend and agreed priorities for the next quarter." },
      { step: "06", title: "Annual Budget and Maturity Planning", description: "Building next year's cloud budget with finance from forecasts and product plans, and reassessing FinOps maturity to set the practice's goals for the year ahead.", outcome: "A board-ready cloud budget and FinOps maturity roadmap." },
    ],
    techGroups: [
      { groupName: "Native Cloud Billing", technologies: ["Microsoft Cost Management", "AWS Cost Explorer", "AWS Cost and Usage Reports", "AWS Cost Anomaly Detection", "Google Cloud Billing"] },
      { groupName: "Allocation and Governance", technologies: ["Azure Policy", "AWS Organizations Tag Policies", "Google Cloud Labels", "FOCUS Billing Data", "Terraform"] },
      { groupName: "Reporting and Kubernetes Cost", technologies: ["Power BI", "Looker Studio", "Kubecost", "OpenCost", "Datadog FinOps"] },
      { groupName: "Cost Data and Analytics", technologies: ["AWS Data Exports", "Amazon Athena", "Google BigQuery", "Microsoft Fabric", "OpenCost"] },
    ],
    benefits: [
      { metric: "30-45%", label: "Typical Savings Identified", description: "Representative range from Devopstrio cost assessments, 2025–2026; actual savings vary by estate.", classification: "representative" },
      { metric: "Monthly", label: "FinOps Reviews", description: "A regular review of cost, forecasts, unit economics and actions with finance and engineering.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native billing tools and open data formats you keep after the engagement.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Billing accounts, subscriptions, projects and commitments stay in your name.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cloud spend allocated to business lines and cost centres, with forecasts and budget controls that give finance teams the predictability and audit trail they expect.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Showback for clinical, research and corporate workloads, so grant-funded and project budgets can be tracked accurately against actual cloud consumption.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Unit economics such as cost per customer and cost per tenant, giving product and finance teams the data they need to protect gross margin as the platform grows.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Technology & SaaS",
      clientProfile: "Representative scenario: a UK B2B software company running a multi-tenant platform on AWS and Google Cloud.",
      challenge: "Finance received one large cloud invoice each month that could not be split by product or customer, and cost spikes were only noticed at month end. Engineering teams never saw what their services cost, and nobody could say how cloud cost per customer was changing as the business grew.",
      solution: "Devopstrio defined an allocation model by product, environment and team, enforced it with AWS tag policies and Google Cloud labels, and normalised billing data from both clouds into FOCUS format. Team dashboards, budgets, anomaly alerts routed to owners and a monthly review with finance and engineering were put in place, along with cost per tenant tracking.",
      outcomes: [
        { stat: "Monthly", label: "FinOps review of cost, forecasts and unit economics with finance and engineering" },
        { stat: "Same day", label: "Cost anomaly alerts routed to the owning team instead of found at month end" },
        { stat: "Board-ready", label: "Cost per tenant reporting shared with product and finance leadership" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Does FinOps optimization require system downtime?", answer: "No. Rightsizing and reservation conversions are executed during scheduled maintenance windows or online without disrupting end users." },
      { question: "How is Managed FinOps different from Cloud Cost Optimization?", answer: "Managed FinOps is the ongoing practice: cost allocation, tagging, showback and chargeback, budgets, forecasting, anomaly alerts, unit economics and a monthly review cadence. Cloud Cost Optimization is the hands-on engineering that reduces spend. Many clients run both, with the FinOps practice keeping savings from drifting back." },
      { question: "Which clouds does Managed FinOps cover?", answer: "Microsoft Azure, AWS and Google Cloud, plus Kubernetes cost allocation through OpenCost or Kubecost. Where you run more than one cloud, billing data is normalised using the FinOps Open Cost and Usage Specification (FOCUS) so you get one consistent view." },
      { question: "Who from our side needs to be involved?", answer: "Typically a finance contact for budgets and forecasts, and a named owner for each major team or product who receives their cost reports and anomaly alerts. We run the monthly review and do the analysis; your stakeholders make the decisions." },
      { question: "Do we need to buy a third-party FinOps platform?", answer: "Not usually. Native billing tools, billing exports and a reporting layer such as Power BI or Looker Studio cover most organisations. If you already use a third-party platform, we run the practice on it." },
    ],
    finalCta: {
      heading: "Put Your Cloud Spend Under Control",
      description: "We will review your billing data, tagging and budgets and show you what an ongoing FinOps practice would look like for your organisation. Start with a FinOps assessment or a 30-minute call.",
      primaryLabel: "Get a FinOps Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a FinOps Practitioner",
      secondaryHref: "/request-consultation",
    },
    relatedServices: ["cloud-cost-optimization"],
  },
  {
    id: "cloud-cost-optimization",
    slug: "cloud-cost-optimization",
    title: "Cloud Cost Optimization",
    category: "cloud",
    badge: "Azure, AWS, Google Cloud",
    iconName: "TrendingDown",
    shortDescription:
      "Hands-on engineering to cut cloud spend on Azure, AWS and Google Cloud: rightsizing, waste removal, commitment discounts, spot capacity, storage tiering and licence optimisation.",
    slaTier: "Cost Optimisation - Prioritised Savings Backlog",
    seoTitle: "Cloud Cost Optimization Services UK | Devopstrio",
    seoDescription:
      "Cloud cost optimization for Azure, AWS and Google Cloud. Rightsizing, waste clean-up, Savings Plans, Reservations, CUDs, spot and storage tiering.",
    heroHeadline: "Cloud Cost Optimization for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Our engineers find and remove the waste in your cloud bill: oversized compute, idle and orphaned resources, uncommitted spend, hot storage nobody reads and licences you are paying for twice.",
    heroCtas: {
      primary: { label: "Get a Cloud Cost Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Cost Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "30-45%", label: "Typical Savings Identified", classification: "representative", disclaimer: "Representative range based on Devopstrio cost assessments, 2025–2026. Savings vary by estate, commitment appetite and workload profile.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Optimisation uses native cloud tooling and open-source cost tools; no proprietary platform is required.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Billing accounts, subscriptions, projects and all commitments purchased remain in the client's name.", approved: true },
      { value: "Tested", label: "Change Before Commit", classification: "operational", disclaimer: "Rightsizing and architectural changes are validated against performance baselines before commitments are purchased.", approved: true },
    ],
    overviewParagraphs: [
      "Most cloud estates carry avoidable cost: virtual machines sized for a peak that never arrives, disks and snapshots left behind by deleted servers, non-production environments running all weekend, on-demand pricing for workloads that have run unchanged for years, and data sitting in premium storage tiers long after anyone last read it. None of it is visible on the invoice line by line, so it grows quietly.",
      "Devopstrio's cloud cost optimization service is the engineering work that removes it. We analyse billing and utilisation data across Azure, AWS and Google Cloud, build a prioritised savings backlog, and then make the changes: rightsizing, clean-up, scheduling, commitment purchasing, spot adoption, storage tiering, licence optimisation and egress reduction. The ongoing FinOps practice of allocation, budgets and forecasting sits with our Managed FinOps service.",
    ],
    challenges: [
      "Compute provisioned for worst-case load and never revisited, running at low average utilisation.",
      "Orphaned disks, snapshots, public IPs, load balancers and old images accumulating after projects end.",
      "Long-running steady workloads still billed at on-demand rates with no Reservations, Savings Plans or Committed Use Discounts.",
      "Recommendations from Azure Advisor, AWS Compute Optimizer or Google Cloud Recommender sitting unactioned because nobody owns the change.",
    ],
    solutionHeading: "Savings Engineered, Not Just Reported",
    solutionDescription:
      "We do not hand you a spreadsheet of recommendations. Our engineers validate each opportunity against performance data, agree the change with your application owners, implement it through your change process and Infrastructure as Code, and confirm the saving on the next bill.",
    differentiatorBullets: [
      "Rightsize and clean up first, then commit, so you never lock discounts onto waste",
      "Commitment strategy modelled across Reservations, Savings Plans and Committed Use Discounts by workload stability",
      "Changes made through your change control and codified in Terraform or Bicep so savings do not drift back",
      "Savings tracked against a recorded baseline and verified on actual invoices, not estimated",
    ],
    capabilities: [
      {
        number: "01",
        title: "Rightsizing & Waste Removal",
        description: "Analysing CPU, memory and I/O utilisation to resize or change instance families, and removing idle and orphaned resources such as unattached disks, stale snapshots, unused IPs and empty load balancers.",
        deliverables: ["Utilisation-based rightsizing plan per workload", "Orphaned and idle resource clean-up log", "Non-production start/stop schedules"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Commitment & Pricing Model Optimisation",
        description: "Modelling and purchasing Azure Reservations and savings plan for compute, AWS Savings Plans and Reserved Instances, and Google Cloud Committed Use Discounts, plus moving fault-tolerant workloads to Spot VMs and Spot Instances.",
        deliverables: ["Commitment coverage and term recommendation", "Spot and preemptible suitability assessment", "Utilisation tracking for existing commitments"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Storage, Data & Egress Optimisation",
        description: "Applying lifecycle policies and access tiers, enabling S3 Intelligent-Tiering or Cloud Storage Autoclass, tidying backup retention, and reducing data transfer through private endpoints, caching and better regional placement.",
        deliverables: ["Storage tiering and lifecycle policies", "Snapshot and backup retention review", "Egress and inter-region traffic reduction plan"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Licence & Architecture Optimisation",
        description: "Applying Azure Hybrid Benefit and bring-your-own-licence options for Windows Server and SQL Server, consolidating databases, and identifying ARM-based compute, serverless or container moves where they reduce unit cost.",
        deliverables: ["Licence entitlement and Hybrid Benefit review", "Database and platform consolidation options", "Architecture savings proposals with effort estimates"],
        iconType: "default",
      },
      { number: "05", title: "Kubernetes and Container Cost Optimisation", description: "Rightsizing pod requests and limits, tuning cluster autoscaling with Karpenter or the Cluster Autoscaler, consolidating node pools and running suitable workloads on spot nodes in AKS, Amazon EKS and GKE.", deliverables: ["Pod request and limit rightsizing recommendations", "Node pool consolidation and autoscaling tuning", "Spot node pool adoption for tolerant workloads"], iconType: "default" },
      { number: "06", title: "AI and GPU Workload Optimisation", description: "Reducing the cost of AI and GPU workloads by choosing suitable GPU instance types, scheduling or scaling down idle GPU capacity, and comparing pay-as-you-go, provisioned throughput and batch options for Azure OpenAI, Amazon Bedrock and Vertex AI.", deliverables: ["GPU utilisation and idle capacity review", "Model hosting and pricing option comparison", "Batch and caching opportunities for inference workloads"], iconType: "default" },
    ],
    inclusions: [
      { title: "Discover", description: "Finding where the money goes.", items: ["Billing and usage data analysis across all clouds", "Utilisation baseline for compute, storage and databases", "Native recommendation review (Advisor, Compute Optimizer, Recommender)", "Recorded cost baseline for savings tracking"] },
      { title: "Optimise", description: "Making the changes.", items: ["Rightsizing and instance family changes", "Idle and orphaned resource removal", "Scheduling, spot adoption and storage tiering", "Commitment purchasing and licence optimisation"] },
      { title: "Verify", description: "Proving the result.", items: ["Savings verified against actual invoices", "Performance checks after every change", "Codified changes to prevent drift", "Hand-over of remaining backlog or move to Managed FinOps"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cost Baseline & Analysis", description: "Reviewing billing exports, utilisation metrics and existing commitments across Azure, AWS and Google Cloud.", outcome: "Recorded baseline and a ranked list of savings opportunities." },
      { step: "02", title: "Savings Backlog & Approval", description: "Sizing each opportunity by saving, effort and risk, and agreeing the order of work with application owners and finance.", outcome: "Approved, prioritised savings backlog." },
      { step: "03", title: "Implementation", description: "Rightsizing, clean-up, scheduling, tiering and licence changes made through change control, followed by commitment purchasing on the optimised footprint.", outcome: "Lower run rate without performance regression." },
      { step: "04", title: "Verification & Hand-off", description: "Confirming savings on invoices, codifying changes and setting guardrails so waste does not return.", outcome: "Verified savings report and ongoing guardrails." },
      { step: "05", title: "Quarterly Savings Review", description: "Re-running utilisation analysis to catch new waste from recent projects, checking that earlier savings have held, and adding fresh opportunities to the backlog.", outcome: "An updated savings backlog with verified results to date." },
      { step: "06", title: "Commitment Renewal Planning", description: "Modelling renewals and new purchases ahead of commitment expiry dates, based on the optimised footprint and planned workload changes for the year ahead.", outcome: "A renewal plan that avoids lapsing to on-demand rates or over-committing." },
    ],
    techGroups: [
      { groupName: "Microsoft Azure", technologies: ["Microsoft Cost Management", "Azure Advisor", "Azure Reservations", "Azure savings plan for compute", "Azure Hybrid Benefit", "Azure Spot VMs"] },
      { groupName: "AWS", technologies: ["AWS Cost Explorer", "AWS Cost Optimization Hub", "AWS Compute Optimizer", "Savings Plans", "EC2 Spot Instances", "S3 Intelligent-Tiering"] },
      { groupName: "Google Cloud and Cross-Cloud", technologies: ["Google Cloud Recommender", "Committed Use Discounts", "Spot VMs", "Cloud Storage Autoclass", "OpenCost / Kubecost", "Terraform"] },
      { groupName: "Kubernetes and Workload Rightsizing", technologies: ["Karpenter", "Kubernetes Cluster Autoscaler", "Vertical Pod Autoscaler", "KEDA", "Goldilocks"] },
    ],
    benefits: [
      { metric: "30-45%", label: "Typical Savings Identified", description: "Representative range from Devopstrio cost assessments, 2025–2026; actual savings vary by estate.", classification: "representative" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native cloud tooling and open-source cost tools you keep after the engagement.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Every account, subscription and commitment stays in your name.", classification: "operational" },
      { metric: "Tested", label: "Change Before Commit", description: "Rightsizing and architecture changes validated against performance baselines before any commitment is purchased.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cost reduction delivered through controlled change, with every rightsizing and commitment decision documented for internal audit and operational resilience reviews.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Freeing budget from over-provisioned infrastructure and research storage, while keeping patient and research data in approved regions and tiers.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Lowering the cost to serve each customer through rightsizing, spot capacity for batch and CI workloads, and Kubernetes cost optimisation that protects gross margin.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Media, Entertainment & Creative",
      clientProfile: "Representative scenario: a UK digital media and streaming business running rendering and content platforms on AWS and Azure.",
      challenge: "Rendering and transcoding servers were sized for peak release weeks and left running in between, and old project storage sat in premium tiers long after delivery. Steady platform workloads were still billed at on-demand rates, and native recommendations went unactioned because no one owned the changes.",
      solution: "Devopstrio baselined spend across both clouds, rightsized and scheduled compute through change control, and moved fault-tolerant rendering and transcoding jobs onto EC2 Spot Instances and Azure Spot VMs. Lifecycle policies and S3 Intelligent-Tiering were applied to project storage, and Savings Plans and Azure Reservations were purchased only after the footprint had been optimised.",
      outcomes: [
        { stat: "Tested", label: "Every rightsizing change validated against performance baselines before commitments were bought" },
        { stat: "Zero", label: "Performance regressions on customer-facing streaming services from optimisation changes" },
        { stat: "100%", label: "Commitments and accounts held in the client's name" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "How is cloud cost optimization different from Managed FinOps?", answer: "Cost optimization is the hands-on engineering that reduces spend: rightsizing, clean-up, commitments, spot, storage tiering and licence changes. Managed FinOps is the ongoing practice around it: cost allocation, showback and chargeback, budgets, forecasting and a monthly review cadence. Many clients start with optimization and then move to Managed FinOps to keep costs under control." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We optimise all three, using each provider's own levers: Azure Reservations, savings plan for compute and Hybrid Benefit; AWS Savings Plans, Reserved Instances and Spot; and Google Cloud Committed Use Discounts, Spot VMs and Autoclass. If you run more than one cloud, you get one baseline, one backlog and one savings report." },
      { question: "Will rightsizing affect application performance?", answer: "It should not. We size against observed utilisation over a representative period, including peaks, agree changes with application owners, apply them in maintenance windows where a restart is needed, and monitor performance afterwards with a rollback plan for every change." },
      { question: "Why rightsize before buying Reservations or Savings Plans?", answer: "Commitments are billed whether you use them or not. Buying them on an oversized estate locks in waste for one or three years. We remove and resize first, then commit on the optimised footprint so discounts apply to capacity you actually need." },
      { question: "Do we need a third-party cost management platform?", answer: "Not usually. Native tools such as Microsoft Cost Management, AWS Cost Explorer and Cost Optimization Hub, and Google Cloud Billing reports and Recommender cover most needs, with OpenCost or Kubecost for Kubernetes. If you already use a third-party platform, we work with it." },
    ],
    finalCta: {
      heading: "Find the Waste in Your Cloud Bill",
      description: "Share read-only billing access and we will baseline your spend across Azure, AWS and Google Cloud and show you where the savings are. Start with a cost assessment or a 30-minute call.",
      primaryLabel: "Get a Cloud Cost Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Cost Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Oversized compute running at low average utilisation.",
      "Idle and orphaned resources accumulating unnoticed.",
      "Steady workloads billed at on-demand rates.",
      "Native cost recommendations left unactioned.",
    ],
    devopstrioSolution:
      "Hands-on cloud cost optimization across Azure, AWS and Google Cloud: rightsizing, waste removal, scheduling, commitment purchasing, spot adoption, storage tiering, licence optimisation and egress reduction, verified against actual invoices.",
    scopeOfServices: [
      { title: "Rightsizing & Waste Removal", description: "Utilisation-based resizing and clean-up of idle and orphaned resources." },
      { title: "Commitment Purchasing", description: "Reservations, Savings Plans and Committed Use Discounts sized to the optimised estate." },
      { title: "Spot & Scheduling", description: "Spot capacity for fault-tolerant workloads and start/stop schedules for non-production." },
      { title: "Storage & Egress Optimisation", description: "Access tiers, lifecycle policies, retention review and data transfer reduction." },
      { title: "Licence Optimisation", description: "Azure Hybrid Benefit, bring-your-own-licence and database consolidation." },
      { title: "Savings Verification", description: "Savings tracked against a recorded baseline and confirmed on invoices." },
    ],
    keyCapabilities: ["Rightsizing & Idle Resource Clean-up", "Reservations, Savings Plans & CUDs", "Spot Capacity & Storage Tiering", "Licence & Egress Optimisation"],
    technologies: ["Microsoft Cost Management", "Azure Advisor", "AWS Cost Explorer", "AWS Compute Optimizer", "Google Cloud Recommender", "OpenCost", "Terraform"],
    businessBenefits: [
      { metric: "30-45%", label: "Typical Savings Identified", description: "Representative range from Devopstrio cost assessments, 2025–2026; savings vary by estate." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native and open-source tooling only." },
      { metric: "100%", label: "Account Sovereignty", description: "All accounts and commitments remain in your name." },
    ],
    relatedServices: ["managed-finops", "cloud-tco-assessment", "cloud-infrastructure-management"],
  },
  {
    id: "managed-devops",
    slug: "managed-devops",
    title: "Managed DevOps Services",
    category: "devops",
    badge: "Flagship Engineering",
    iconName: "GitMerge",
    shortDescription:
      "End-to-end GitOps workflows, automated CI/CD release pipelines, Kubernetes cluster administration, and infrastructure as code management.",
    seoTitle: "Managed DevOps Services UK | Devopstrio",
    seoDescription:
      "Enterprise DevOps managed services and platform engineering UK. Kubernetes operations, GitOps CI/CD pipelines, Terraform automation, and 24/7 SRE pods.",
    heroHeadline: "Accelerate Software Releases with Managed DevOps Services",
    heroSubheadline:
      "Transform your development lifecycle with automated delivery pipelines, resilient container platforms, and embedded platform engineering that frees your developers to code.",
    heroCtas: {
      primary: { label: "Get a DevOps Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a DevOps Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 incidents affecting in-scope pipelines, deployment tooling and production environments, as defined in the service agreement.", approved: true },
      { value: "24/7/365", label: "Production Release Support", classification: "operational", disclaimer: "On-call DevOps engineers are available around the clock for production incidents and agreed out-of-hours releases.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Source repositories, pipelines, container registries and cloud accounts remain in the client's name and organisation.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Pipelines and infrastructure are built on open, widely used tooling and documented in your own repositories.", approved: true },
    ],
    overviewParagraphs: [
      "Many engineering teams still release software through a mix of manual steps, fragile scripts and tribal knowledge. Deployments happen out of hours because they feel risky, environments drift apart so bugs appear only in production, security checks are run occasionally rather than on every change, and when a pipeline breaks the developers have to stop feature work to fix it.",
      "Devopstrio's Managed DevOps service takes ownership of your delivery pipeline and the infrastructure it deploys to. We build and run CI/CD pipelines in GitHub Actions, GitLab CI or Azure DevOps, manage infrastructure as code in Terraform or OpenTofu, deploy through GitOps with Argo CD, embed security scanning and supply chain controls in every build, and monitor releases in production. Your developers push code; we keep the path to production fast, safe and working.",
    ],
    challenges: [
      "Manual or partly scripted deployments that need a specific person, take hours and often end in rollback.",
      "Test, staging and production environments built by hand and drifting apart over time.",
      "Security scanning, secrets handling and dependency checks missing from the pipeline, so vulnerabilities reach production.",
      "No clear view of deployment frequency, lead time, change failure rate or recovery time to show whether delivery is improving.",
    ],
    solutionHeading: "Your Path to Production, Managed",
    solutionDescription:
      "We assess your current delivery process, then rebuild and run it: pipelines as code, infrastructure as code, GitOps deployments with progressive rollout, and security gates on every change. Our engineers maintain the pipelines and runners, handle failures and releases, keep tooling patched and report DORA metrics monthly, so delivery keeps improving without pulling your developers away from product work.",
    differentiatorBullets: [
      "Pipelines, infrastructure and deployment configuration kept as code in your own repositories",
      "Blue/green and canary releases with automated rollback on failed health checks",
      "Security and supply chain checks in every build, including SAST, dependency scanning, image scanning and secret detection",
      "DORA metrics reported monthly so you can see delivery speed and stability improving",
    ],
    capabilities: [
      {
        number: "01",
        title: "CI/CD Pipeline Management",
        description: "Designing, building and maintaining pipelines in GitHub Actions, GitLab CI or Azure DevOps, with reusable templates, caching, managed runners and automated test stages, and fixing pipeline failures as they happen.",
        deliverables: ["Pipeline templates for build, test and release", "Runner and agent management with patching", "Pipeline failure triage and resolution"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Infrastructure as Code and Environments",
        description: "Codifying cloud infrastructure in Terraform, OpenTofu or Pulumi with reusable modules, remote state, plan reviews in pull requests and drift detection, so every environment is built the same way from code.",
        deliverables: ["Version-controlled infrastructure modules", "Plan and apply workflow with pull request review", "Scheduled drift detection and reporting"],
        iconType: "default",
      },
      {
        number: "03",
        title: "GitOps Deployment and Release Management",
        description: "Deploying to Kubernetes and cloud platforms through Argo CD, with blue/green and canary rollouts, automated health checks and rollback, release scheduling and support for production releases.",
        deliverables: ["GitOps repository structure and Argo CD configuration", "Progressive delivery with automated rollback", "Release runbooks and out-of-hours release support"],
        iconType: "default",
      },
      {
        number: "04",
        title: "DevSecOps and Delivery Observability",
        description: "Adding SAST, dependency and container image scanning, secret detection, image signing and SBOM generation to pipelines, and monitoring deployments with Prometheus, Grafana and tracing to catch regressions early.",
        deliverables: ["Security gates with agreed severity thresholds", "SBOM and signed artefacts for each release", "Monthly DORA metrics and pipeline health report"],
        iconType: "default",
      },
      { number: "05", title: "Release Governance and Change Approval", description: "Connecting pipelines to your change process in ServiceNow or Jira, enforcing branch protection, required reviews and environment approvals, and keeping segregation of duties and an audit trail for every production release.", deliverables: ["Change records created automatically from pipelines", "Environment approval gates and branch protection rules", "Release audit trail for compliance reviews"], iconType: "default" },
      { number: "06", title: "Artefact and Dependency Management", description: "Running artefact and container registries, automating dependency and base image updates with Renovate or Dependabot, and setting retention rules so builds stay reproducible and up to date.", deliverables: ["Artefact and container registry configuration", "Automated dependency and base image update pull requests", "Registry retention and clean-up policies"], iconType: "default" },
    ],
    inclusions: [
      { title: "Build", description: "Automating the path to production.", items: ["CI/CD pipelines as code", "Infrastructure as code modules", "GitOps deployment configuration", "Automated test and quality stages"] },
      { title: "Secure", description: "Protecting every change.", items: ["Static code and dependency scanning", "Container image scanning and signing", "Secret detection and secrets management", "Branch protection and approval rules"] },
      { title: "Run", description: "Keeping delivery working.", items: ["Pipeline and runner maintenance", "Release support including out of hours", "Deployment monitoring and rollback", "Monthly DORA metrics report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "DevOps Assessment", description: "Reviewing your repositories, pipelines, environments, deployment process, security checks and current DORA metrics.", outcome: "Baseline metrics and a prioritised improvement plan." },
      { step: "02", title: "Pipeline and Infrastructure Build", description: "Codifying infrastructure, building pipeline templates and moving services onto automated build, test and deploy workflows.", outcome: "Repeatable, automated delivery for priority services." },
      { step: "03", title: "Secure and Progressive Delivery", description: "Adding security gates, GitOps deployment, blue/green or canary rollouts and automated rollback.", outcome: "Safer releases with fewer failed deployments." },
      { step: "04", title: "Managed Operations", description: "Running pipelines and tooling day to day, supporting releases, resolving failures and reporting delivery metrics monthly.", outcome: "Delivery that keeps improving without distracting developers." },
      { step: "05", title: "Quarterly Delivery Review", description: "Reviewing DORA metrics, pipeline reliability, security gate findings and release incidents against the baseline with your engineering leads.", outcome: "Agreed delivery improvements for the next quarter." },
      { step: "06", title: "Annual Tooling Roadmap", description: "Planning major tooling upgrades, runner and registry changes and the next set of services to bring onto automated delivery for the year ahead.", outcome: "A board-ready delivery roadmap with owners and milestones." },
    ],
    techGroups: [
      { groupName: "CI/CD and GitOps", technologies: ["GitHub Actions", "GitLab CI", "Azure DevOps", "ArgoCD"] },
      { groupName: "Infrastructure and Containers", technologies: ["Terraform", "OpenTofu", "Kubernetes", "Docker", "Helm"] },
      { groupName: "Security and Observability", technologies: ["Trivy", "SonarQube", "Sigstore Cosign", "Prometheus", "Grafana", "OpenTelemetry"] },
      { groupName: "Release and Artefact Management", technologies: ["Jira", "ServiceNow", "JFrog Artifactory", "Renovate", "Dependabot"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response SLA", description: "Contractual response time for Priority 1 incidents affecting pipelines and production deployments.", classification: "contractual" },
      { metric: "24/7/365", label: "Release Support", description: "On-call engineers for production incidents and agreed out-of-hours releases.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open tooling with all pipelines and infrastructure code kept in your repositories.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Repositories, pipelines, registries and cloud accounts stay in your organisation.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Automated pipelines with approval gates, segregation of duties and a full audit trail of every change, supporting change management and operational resilience requirements.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Controlled, repeatable releases for clinical and research applications, with security scanning and documented change records for each deployment.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Frequent, low-risk releases through GitOps and progressive delivery, so product teams can ship features daily without risking customer-facing outages.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Public Sector & Government",
      clientProfile: "Representative scenario: a UK public sector body running citizen-facing digital services on Azure.",
      challenge: "Releases relied on manual steps known to a few engineers and were scheduled out of hours because they often failed. Test and production environments had drifted apart, and security scanning ran only before major releases rather than on every change.",
      solution: "Devopstrio rebuilt delivery in Azure DevOps with reusable pipeline templates, codified environments in Terraform with plan reviews in pull requests, and introduced GitOps deployment through Argo CD with canary rollouts and automated rollback. Dependency, image and secret scanning were added to every build, with change records and approvals linked to the existing change process.",
      outcomes: [
        { stat: "100%", label: "Production releases deployed through automated pipelines with an audit trail" },
        { stat: "Monthly", label: "DORA metrics reported against the starting baseline" },
        { stat: "24/7/365", label: "On-call support for production incidents and agreed out-of-hours releases" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "How does Managed DevOps work with our internal software developers?", answer: "We act as your dedicated Platform Engineering and DevOps team. We build the self-service tooling, pipelines, and infrastructure so your developers simply push code and let our automated pipelines handle the rest." },
      { question: "Which CI/CD tools do you support?", answer: "We work with GitHub Actions, GitLab CI and Azure DevOps Pipelines, and can maintain Jenkins where it is already in place. We usually keep the tool you already use and improve how it is used, rather than forcing a migration." },
      { question: "Can you manage our existing pipelines rather than rebuild them?", answer: "Yes. We start by reviewing what you have, take over maintenance of working pipelines, and refactor or replace the parts that are fragile, slow or insecure in a planned order agreed with your team." },
      { question: "How do you measure whether delivery is improving?", answer: "We report the four DORA metrics each month: deployment frequency, lead time for changes, change failure rate and time to restore service, alongside pipeline duration and failure rates, measured against the baseline taken at the start." },
      { question: "Do we keep ownership of our code and pipelines?", answer: "Yes. Repositories, pipeline definitions, infrastructure code, container registries and cloud accounts all stay in your organisation. Everything we build is documented in your repositories, so you can take it in-house at any time." },
    ],
    finalCta: {
      heading: "Make Every Release Routine",
      description: "We will review your pipelines, environments and release process and show you where automation and security gates will make the biggest difference. Start with a DevOps assessment or a 30-minute call.",
      primaryLabel: "Get a DevOps Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a DevOps Engineer",
      secondaryHref: "/request-consultation",
    },
    relatedServices: ["platform-engineering"],
  },
  {
    id: "platform-engineering",
    slug: "platform-engineering",
    title: "Platform Engineering",
    category: "devops",
    badge: "Internal Developer Platforms",
    iconName: "Layers",
    shortDescription:
      "We design, build and run internal developer platforms on Azure, AWS and Google Cloud, with golden paths, self-service environments and a developer portal your teams actually use.",
    slaTier: "Platform Operations - P1 < 15 min",
    seoTitle: "Platform Engineering Services UK | Devopstrio",
    seoDescription:
      "Platform engineering for Azure, AWS and Google Cloud. Internal developer platforms, golden paths, Backstage portals, self-service environments and IaC modules.",
    heroHeadline: "Platform Engineering and Internal Developer Platforms",
    heroSubheadline:
      "Give developers paved, self-service routes from idea to production. We build and run your internal developer platform as a product, so teams ship faster without each one reinventing infrastructure.",
    heroCtas: {
      primary: { label: "Get a Platform Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Platform Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Platform Incident Response", classification: "contractual", disclaimer: "Contractual initial response for priority 1 incidents affecting the managed platform.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Platform built on open-source components such as Backstage, Terraform or OpenTofu, Argo CD and Crossplane, held in your repositories.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Platform code, templates and cloud accounts remain owned by the client.", approved: true },
      { value: "Quarterly", label: "Developer Experience Review", classification: "operational", disclaimer: "Platform adoption, DORA metrics and developer survey results reviewed with stakeholders each quarter.", approved: true },
    ],
    overviewParagraphs: [
      "As organisations grow, every product team ends up solving the same problems: how to create a new service, provision a database, get secrets, set up pipelines, meet security controls and get to production. Each team does it slightly differently, cognitive load rises, and a small central operations team becomes a ticket queue.",
      "Platform engineering fixes this by building an internal developer platform: a curated set of self-service capabilities, golden paths and reusable building blocks, run as a product for developers. Devopstrio designs, builds and operates that platform on Azure, AWS and Google Cloud. CI/CD pipelines and day-to-day release operations remain with our Managed DevOps Services, which plug into the platform.",
    ],
    challenges: [
      "Developers waiting days on tickets for environments, databases or cloud access.",
      "Every team building its own pipelines, Terraform and Kubernetes manifests, with inconsistent security and quality.",
      "Onboarding new engineers takes weeks because knowledge lives in wikis and people's heads.",
      "Platform investments that nobody adopts because they were built without asking developers what they need.",
    ],
    solutionHeading: "A Platform Run as a Product",
    solutionDescription:
      "We treat your internal developer platform as a product with real users. We start from developer pain points, deliver golden paths in thin slices, measure adoption and developer experience, and keep improving the platform based on what teams actually use.",
    differentiatorBullets: [
      "Golden paths that bake in security, observability and cost tagging by default rather than by review",
      "Developer portal built on Backstage, with a software catalogue, templates and TechDocs in one place",
      "Reusable, versioned Infrastructure as Code modules shared across Azure, AWS and Google Cloud",
      "Success measured with DORA metrics, platform adoption and developer surveys, not just features shipped",
    ],
    capabilities: [
      {
        number: "01",
        title: "Internal Developer Platform Design",
        description: "Defining platform scope, reference architecture and team topology, choosing the right building blocks across Kubernetes, managed services and serverless on each cloud.",
        deliverables: ["Platform vision and product roadmap", "Reference architecture per cloud", "Platform team operating model"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Golden Paths & Self-Service",
        description: "Building opinionated templates for new services and infrastructure, and self-service environments provisioned on demand through the portal, GitOps or Crossplane, with policy guardrails applied automatically.",
        deliverables: ["Service and infrastructure templates", "Self-service and ephemeral environment workflows", "Policy-as-code guardrails (OPA, Kyverno, Azure Policy)"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Developer Portal & Catalogue",
        description: "Implementing a Backstage developer portal with a software catalogue, ownership data, scaffolder templates, TechDocs and plugins for your CI/CD, cloud and observability tools.",
        deliverables: ["Backstage portal deployment and plugins", "Populated software catalogue with ownership", "Documentation-as-code with TechDocs"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Reusable IaC Modules & Platform Operations",
        description: "Publishing versioned Terraform or OpenTofu modules in a private registry, running the platform's clusters and shared services, and measuring developer experience to steer the roadmap.",
        deliverables: ["Versioned module registry with tests", "Platform SLOs and on-call support", "Developer experience metrics dashboard"],
        iconType: "default",
      },
      { number: "05", title: "Team Onboarding and Platform Enablement", description: "Moving existing services onto golden paths team by team, running platform office hours and pairing sessions, and keeping onboarding guides current so new engineers can ship from their first week.", deliverables: ["Service migration plan per product team", "Platform office hours and pairing schedule", "Engineer onboarding guide in TechDocs"], iconType: "default" },
      { number: "06", title: "Software Supply Chain Guardrails", description: "Building image signing, SBOM generation and provenance into golden path templates by default, and verifying signatures at cluster admission so only trusted artefacts reach production.", deliverables: ["Sigstore Cosign signing in service templates", "SBOM generation with Syft for every image", "Admission policy that rejects unsigned images"], iconType: "default" },
    ],
    inclusions: [
      { title: "Build", description: "The platform foundations.", items: ["Platform reference architecture on each cloud", "Shared Kubernetes and managed service foundations", "Private module registry", "Backstage developer portal"] },
      { title: "Enable", description: "Paved roads for developers.", items: ["Golden path templates for common service types", "Self-service and ephemeral environments", "Embedded security, observability and cost tagging", "Onboarding guides and TechDocs"] },
      { title: "Run", description: "Operating the platform as a product.", items: ["Platform monitoring, upgrades and on-call", "Roadmap and backlog management", "Adoption and DORA metric reporting", "Quarterly developer experience review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Developer Discovery", description: "Interviewing teams, mapping the path to production and measuring current lead time, onboarding time and ticket volume.", outcome: "Prioritised list of developer pain points and a baseline." },
      { step: "02", title: "Thinnest Viable Platform", description: "Delivering the first golden path end to end, from template to production, with one or two pilot teams.", outcome: "A working paved road proven with real users." },
      { step: "03", title: "Scale and Adopt", description: "Adding templates, self-service capabilities and portal plugins, and onboarding further teams with documentation and support.", outcome: "Broad adoption across product teams." },
      { step: "04", title: "Operate and Improve", description: "Running the platform with SLOs and on-call, tracking adoption and developer experience metrics, and iterating on the roadmap.", outcome: "A reliable platform that keeps pace with developer needs." },
      { step: "05", title: "Quarterly Developer Experience Review", description: "Reviewing golden path adoption, DORA metrics, onboarding time and developer survey results with engineering leadership, and reprioritising the platform backlog.", outcome: "An agreed platform backlog grounded in measured developer needs." },
      { step: "06", title: "Platform Roadmap Refresh", description: "Retiring golden paths and plugins that teams no longer use, revisiting build-versus-buy decisions for platform components, and planning the next year of platform capabilities.", outcome: "A lean platform with a forward roadmap leadership has signed off." },
    ],
    techGroups: [
      { groupName: "Developer Portal and Delivery", technologies: ["Backstage", "Argo CD", "Flux", "GitHub Actions", "GitLab CI", "Azure Pipelines"] },
      { groupName: "Infrastructure and Self-Service", technologies: ["Terraform / OpenTofu", "Crossplane", "Azure Deployment Environments", "AWS Service Catalog", "Google Cloud Config Connector", "Helm"] },
      { groupName: "Runtime and Guardrails", technologies: ["AKS, EKS and GKE", "Open Policy Agent", "Kyverno", "External Secrets Operator", "OpenTelemetry", "OpenCost"] },
      { groupName: "Supply Chain Security", technologies: ["Sigstore Cosign", "Syft", "Grype", "Harbor"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Platform Response", description: "Contractual response when a platform incident blocks your developers.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open-source platform components in your own repositories.", classification: "operational" },
      { metric: "Quarterly", label: "Developer Experience Review", description: "Adoption, DORA metrics and developer feedback reviewed with your leadership.", classification: "operational" },
      { metric: "Self-service", label: "Environment Provisioning", description: "Developers create services and environments through the portal or GitOps without raising tickets, with guardrails applied automatically.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Golden paths that embed segregation of duties, approvals and audit evidence, so teams move quickly while meeting operational resilience and change control expectations.", complianceTags: ["FCA", "DORA (EU)", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Self-service environments with data residency, encryption and access controls built in, helping clinical and research teams deliver without bypassing governance.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Paved roads that let fast-growing engineering organisations add teams and services without multiplying infrastructure toil or onboarding time.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Technology & SaaS",
      clientProfile: "Representative scenario: a UK B2B SaaS provider with 180 engineers across 20 product teams on AWS and Google Cloud.",
      challenge: "Each product team maintained its own Terraform, Helm charts and service scaffolding, so creating a new service meant copying another team's repository and raising tickets for databases and cloud access. New engineers took weeks to make a first production change, and security controls were applied inconsistently from team to team.",
      solution: "Devopstrio deployed a Backstage developer portal with a populated software catalogue and delivered golden path templates for the three most common service types, backed by versioned OpenTofu modules and Crossplane for self-service databases. Policy-as-code guardrails and image signing were built into every template, and adoption and DORA metrics were reviewed with engineering leadership each quarter.",
      outcomes: [
        { stat: "Self-service", label: "New services and environments created through the portal without tickets" },
        { stat: "Zero", label: "Vendor lock-in, with open-source platform components held in the client's repositories" },
        { stat: "Quarterly", label: "Developer experience review of adoption, DORA metrics and survey results" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "How is platform engineering different from Managed DevOps?", answer: "Managed DevOps Services runs your CI/CD pipelines and release operations. Platform engineering builds and runs the internal developer platform those pipelines sit on: golden paths, self-service environments, the developer portal and reusable infrastructure modules. They work together, and many clients use both." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We build platforms on AKS, EKS or GKE and on each cloud's managed services, using cloud-neutral tools such as Backstage, Terraform or OpenTofu, Argo CD and Crossplane where they fit. For organisations on more than one cloud, a single portal and template set can provision to each provider." },
      { question: "Do we have to use Backstage?", answer: "No. Backstage is a common choice because it is open source and extensible, but some teams are better served by a lighter approach built on Git templates and pipelines, or by a commercial portal. We recommend based on team size, skills and how much you want to own." },
      { question: "Do we need Kubernetes for an internal developer platform?", answer: "Not necessarily. Many platforms use Kubernetes as the runtime, but golden paths can equally target serverless or managed application services such as Azure Container Apps, AWS Fargate or Google Cloud Run. The platform should fit your workloads, not the other way round." },
      { question: "How do you measure whether the platform is working?", answer: "We track adoption of golden paths, DORA metrics such as lead time and deployment frequency, time to onboard a new engineer, time to create a new service and regular developer satisfaction surveys, and review them with you each quarter." },
    ],
    finalCta: {
      heading: "Build a Platform Your Developers Want to Use",
      description: "Tell us how your teams get code to production today and we will show you where a platform would remove the most friction. Start with a platform assessment or a 30-minute call.",
      primaryLabel: "Get a Platform Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Platform Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Developers waiting on tickets for environments and access.",
      "Inconsistent, duplicated infrastructure code across teams.",
      "Slow onboarding for new engineers.",
      "Low adoption of central tooling.",
    ],
    devopstrioSolution:
      "Design, build and operation of internal developer platforms on Azure, AWS and Google Cloud, with golden paths, self-service environments, a Backstage developer portal, reusable IaC modules and developer experience metrics.",
    scopeOfServices: [
      { title: "Platform Design", description: "Platform vision, reference architecture and operating model." },
      { title: "Golden Paths", description: "Opinionated templates for services and infrastructure with guardrails built in." },
      { title: "Self-Service Environments", description: "On-demand and ephemeral environments through the portal or GitOps." },
      { title: "Developer Portal", description: "Backstage catalogue, scaffolder templates and TechDocs." },
      { title: "Reusable IaC Modules", description: "Versioned, tested Terraform or OpenTofu modules in a private registry." },
      { title: "Platform Operations", description: "Platform SLOs, upgrades, on-call support and roadmap management." },
    ],
    keyCapabilities: ["Internal Developer Platforms", "Golden Paths & Self-Service", "Backstage Developer Portals", "Developer Experience Metrics"],
    technologies: ["Backstage", "Terraform", "OpenTofu", "Crossplane", "Argo CD", "Kubernetes", "Open Policy Agent"],
    businessBenefits: [
      { metric: "< 15 min", label: "P1 Platform Response", description: "Contractual response for platform incidents." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open-source components in your repositories." },
      { metric: "Quarterly", label: "Developer Experience Review", description: "Adoption and DORA metrics reviewed with you." },
    ],
    relatedServices: ["managed-devops", "kubernetes-management", "infrastructure-as-code"],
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
    seoTitle: "Kubernetes Management Services UK | K8s SRE | Devopstrio",
    seoDescription:
      "Production Kubernetes managed operations across AKS, EKS, and GKE. Zero-downtime cluster upgrades, GitOps deployment pipelines, and 24/7 container SRE.",
    heroHeadline: "Enterprise Managed Kubernetes (AKS, EKS & GKE)",
    heroSubheadline:
      "Run your microservices on production-hardened Kubernetes clusters designed, secured, and operated 24/7 by certified Kubernetes administrators (CKA).",
    heroCtas: {
      primary: { label: "Get a Kubernetes Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Kubernetes Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Availability target for in-scope production clusters deployed across multiple availability zones, as defined in the service agreement.", approved: true },
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 incidents affecting in-scope Kubernetes clusters, as defined in the service agreement.", approved: true },
      { value: "24/7/365", label: "Cluster Operations", classification: "operational", disclaimer: "Cluster, node and workload alerts are monitored and actioned by on-shift engineers around the clock.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Clusters are managed with upstream Kubernetes and CNCF tooling, with all configuration held in the client's Git repositories.", approved: true },
    ],
    overviewParagraphs: [
      "Kubernetes gives teams a consistent way to run containers, but operating it in production is demanding. A new minor version arrives roughly every four months, each with API removals to plan around; autoscaling, networking and ingress need careful tuning; security depends on RBAC, network policies and admission controls being set up correctly; and when something fails at night, someone has to understand both the cluster and the workloads on it.",
      "Devopstrio manages the full lifecycle of your clusters on Amazon EKS, Azure AKS, Google GKE or self-hosted Kubernetes. We plan and run version upgrades before support ends, tune pod and node autoscaling, harden security, operate ingress, Gateway API and service mesh, manage cluster add-ons and backups, and monitor clusters and workloads 24/7. Cluster configuration is held in Git and applied through GitOps, so every change is reviewed and repeatable.",
    ],
    challenges: [
      "Clusters falling behind the supported Kubernetes versions, leading to extended support charges or rushed upgrades blocked by deprecated APIs.",
      "Autoscaling that reacts too slowly or overprovisions nodes, causing either latency under load or wasted capacity.",
      "Over-permissive RBAC, no network policies and no admission controls, leaving a compromised pod free to move across the cluster.",
      "Ingress controllers and add-ons left unmaintained, including clusters still relying on the retired community ingress-nginx project.",
    ],
    solutionHeading: "Production Kubernetes Operated by Specialists",
    solutionDescription:
      "We take operational ownership of your clusters. After a health and security review, we bring clusters onto supported versions, codify their configuration in Git, harden security and tune scaling. From then on our CKA-certified engineers run upgrades, manage add-ons, handle incidents and capacity, and report on cluster health, security and cost every month.",
    differentiatorBullets: [
      "Upgrades planned against deprecated API scans and rehearsed in non-production before touching production",
      "Cluster configuration and add-ons managed through GitOps, so every cluster can be rebuilt from code",
      "Security hardening with Pod Security Standards, network policies, policy-as-code admission control and runtime detection",
      "Support for EKS, AKS, GKE and self-hosted clusters under one service and one SLA",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cluster Upgrades and Lifecycle",
        description: "Tracking Kubernetes and provider support windows, scanning for deprecated APIs, upgrading control planes and node pools in rehearsed stages with pod disruption budgets, and keeping add-ons such as CoreDNS, CNI and CSI drivers current.",
        deliverables: ["Version lifecycle calendar per cluster", "Deprecated API scan and remediation report", "Staged upgrade runbook with rollback plan"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Autoscaling and Capacity Management",
        description: "Tuning resource requests and limits, Horizontal Pod Autoscaler and KEDA event-driven scaling, and node scaling with Karpenter, AKS node auto-provisioning or Cluster Autoscaler, balancing performance against cost.",
        deliverables: ["Requests and limits recommendations per workload", "Pod and node autoscaling configuration", "Monthly capacity and cluster cost report"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Kubernetes Security and Hardening",
        description: "Applying least-privilege RBAC, Pod Security Standards, Cilium network policies, Kyverno or OPA Gatekeeper admission policies, workload identity for cloud access, image scanning and Falco runtime threat detection.",
        deliverables: ["RBAC and namespace access review", "Network and admission policy baseline", "CIS Kubernetes Benchmark assessment and remediation"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Traffic, Add-ons and Cluster Operations",
        description: "Operating ingress controllers and Gateway API, cert-manager TLS automation and service mesh, managing cluster add-ons through GitOps, backing up cluster state and volumes with Velero, and responding to cluster and workload incidents 24/7.",
        deliverables: ["Ingress or Gateway API configuration with automated TLS", "GitOps-managed add-on catalogue", "Cluster backup and tested restore procedure"],
        iconType: "default",
      },
      { number: "05", title: "Multi-Tenancy and Namespace Governance", description: "Structuring clusters for multiple teams and environments with namespace conventions, resource quotas and LimitRanges, per-team RBAC and tenancy tooling such as Capsule or vCluster where stronger isolation is needed.", deliverables: ["Namespace and tenancy model per cluster", "Resource quotas and LimitRanges per team", "Tenant onboarding and offboarding runbook"], iconType: "default" },
      { number: "06", title: "Workload Onboarding and Readiness Standards", description: "Reviewing applications before they move onto managed clusters, standardising Helm charts and Kustomize overlays, and checking probes, pod disruption budgets and resource requests so workloads survive upgrades and node rotation.", deliverables: ["Production readiness checklist for workloads", "Standard Helm chart and Kustomize base", "Readiness review report per onboarded service"], iconType: "default" },
    ],
    inclusions: [
      { title: "Operate", description: "Keeping clusters healthy.", items: ["24/7 cluster and workload monitoring", "Incident response for nodes, networking and workloads", "Cluster backup and restore testing", "Capacity and autoscaling management"] },
      { title: "Maintain", description: "Keeping clusters current.", items: ["Control plane and node pool upgrades", "Deprecated API detection and remediation", "Add-on and ingress controller updates", "Node image and OS patching"] },
      { title: "Secure", description: "Keeping clusters protected.", items: ["RBAC and access reviews", "Pod Security Standards and network policies", "Admission control with policy as code", "Runtime threat detection and image scanning"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cluster Health Review", description: "Assessing versions, add-ons, autoscaling, security configuration, observability and backup across every cluster in scope.", outcome: "Health and security report with prioritised remediation." },
      { step: "02", title: "Stabilise and Codify", description: "Bringing clusters onto supported versions, fixing critical findings and moving cluster configuration and add-ons into Git with GitOps.", outcome: "Supported, reproducible clusters managed from code." },
      { step: "03", title: "Harden and Tune", description: "Applying security baselines, tuning requests, limits and autoscaling, and setting up monitoring, alerting and backups.", outcome: "Secure, right-sized clusters with full visibility." },
      { step: "04", title: "Managed Operations", description: "Running upgrades, patching, add-on updates and incident response, with monthly reporting on health, security and capacity.", outcome: "Production Kubernetes operated to an agreed SLA." },
      { step: "05", title: "Quarterly Cluster Review", description: "Reviewing availability, incidents, capacity trends, security findings and upcoming version deadlines with your engineering leads, and agreeing tuning and hardening actions.", outcome: "Agreed improvement actions and an updated upgrade calendar." },
      { step: "06", title: "Annual Lifecycle Planning", description: "Planning the coming year's Kubernetes versions, add-on replacements, provider feature adoption and node architecture changes before support windows close.", outcome: "A cluster lifecycle plan that keeps every cluster supported." },
    ],
    techGroups: [
      { groupName: "Kubernetes Platforms", technologies: ["Kubernetes", "Amazon EKS", "Azure AKS", "Google GKE", "RKE2", "k3s"] },
      { groupName: "Delivery and Scaling", technologies: ["Helm", "ArgoCD", "Karpenter", "KEDA", "Gateway API", "cert-manager"] },
      { groupName: "Security and Operations", technologies: ["Cilium", "Kyverno", "Falco", "Velero", "Prometheus", "Grafana"] },
      { groupName: "Tenancy and Service Mesh", technologies: ["Capsule", "vCluster", "Kustomize", "Istio", "Linkerd"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Contractual availability target for multi-zone production clusters in scope.", classification: "contractual" },
      { metric: "< 15 min", label: "P1 Response SLA", description: "Contractual response time for Priority 1 cluster incidents.", classification: "contractual" },
      { metric: "24/7/365", label: "Cluster Operations", description: "Engineers monitoring and responding to cluster and workload alerts around the clock.", classification: "operational" },
      { metric: "Zero", label: "Missed End-of-Support Dates", description: "Upgrades scheduled against provider support calendars so clusters move to a supported version before standard support ends.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Hardened, highly available clusters with documented upgrade and change records, network segmentation and access reviews that support operational resilience and audit requirements.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Secure container platforms for clinical and research workloads, with namespace isolation, encrypted storage and clusters hosted in approved UK regions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Multi-tenant clusters that scale with customer demand, with upgrades and add-on maintenance handled so product teams can keep shipping.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Retail & E-Commerce",
      clientProfile: "Representative scenario: a UK online retailer with 400 staff running its storefront and order services on Amazon EKS.",
      challenge: "The retailer's production clusters had fallen two minor versions behind and were incurring EKS extended support charges, with upgrades blocked by deprecated APIs in older Helm charts. Node scaling lagged behind traffic during promotions, and ingress still relied on the retired community ingress-nginx controller.",
      solution: "Devopstrio scanned and remediated deprecated APIs, rehearsed upgrades in staging and rolled production node pools with pod disruption budgets in place. Karpenter and KEDA replaced static node groups for faster scaling, ingress moved to a Gateway API implementation in stages, and cluster configuration was brought into Git and managed through Argo CD.",
      outcomes: [
        { stat: "99.99%", label: "Target availability for multi-zone production clusters under the service agreement" },
        { stat: "Zero", label: "Clusters left on extended support after the upgrade programme" },
        { stat: "24/7/365", label: "Cluster and workload alerts monitored and actioned by on-shift engineers" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Do you support self-hosted Kubernetes on bare-metal or VMs?", answer: "Yes, we support both managed cloud Kubernetes (EKS, AKS, GKE) and on-premise clusters using kubeadm, RKE2, and k3s." },
      { question: "How do you upgrade clusters without disrupting workloads?", answer: "We scan for deprecated APIs, check add-on compatibility and rehearse the upgrade in non-production first. In production we upgrade the control plane, then roll node pools using surge capacity, cordon and drain, and pod disruption budgets, with health checks at each stage and a rollback plan." },
      { question: "Our clusters use the community ingress-nginx controller. What should we do?", answer: "The Kubernetes project retired ingress-nginx in March 2026, so it no longer receives releases or security fixes. We assess your ingress rules and annotations and migrate to a maintained option, typically a Gateway API implementation or your cloud provider's supported ingress controller, with traffic switched over in stages." },
      { question: "Do we keep control of our clusters?", answer: "Yes. Clusters run in your cloud accounts or data centres, configuration lives in your Git repositories, and our access is role-based and revocable. You can bring operations in-house or move to another provider at any time." },
    ],
    finalCta: {
      heading: "Run Production Kubernetes With Confidence",
      description: "We will review your clusters' versions, security, scaling and add-ons and give you a prioritised plan. Start with a Kubernetes assessment or a 30-minute call with a Kubernetes engineer.",
      primaryLabel: "Get a Kubernetes Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Kubernetes Engineer",
      secondaryHref: "/request-consultation",
    },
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
    seoTitle: "CI/CD Pipeline Management Services UK | Devopstrio",
    seoDescription:
      "Automate and secure software delivery with managed CI/CD pipeline services. GitHub Actions, GitLab CI, ArgoCD GitOps, build caching, and automated testing.",
    heroHeadline: "Automated CI/CD Pipeline Management & Continuous Delivery",
    heroSubheadline:
      "Ship software faster, safer, and with complete confidence. Devopstrio designs and maintains automated CI/CD workflows that turn code commits into production value.",
    heroCtas: {
      primary: { label: "Get a Pipeline Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a DevOps Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "75%", label: "Faster Build Times", classification: "representative", disclaimer: "Representative improvement from Devopstrio pipeline optimisation engagements. Results vary by codebase, test suite and runner capacity.", approved: true },
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response target for priority 1 incidents, such as a production deployment pipeline outage, under the managed service agreement.", approved: true },
      { value: "100%", label: "Client Repository Sovereignty", classification: "operational", disclaimer: "Repositories, pipeline definitions, runners, registries and secrets remain in the client's own Git organisation and cloud accounts.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Pipelines are written as standard YAML on the client's chosen CI platform using open-source build and scanning tools.", approved: true },
    ],
    overviewParagraphs: [
      "A slow or fragile pipeline taxes every engineer on every commit. Builds that rebuild every container layer from scratch, test suites that run in a single serial job, flaky tests that fail at random and manual release steps that only one person understands all add up to lost hours each week and releases that teams are nervous to ship.",
      "Devopstrio's CI/CD pipeline management service takes ownership of that delivery path. We baseline your current pipelines on GitHub Actions, GitLab CI or Azure DevOps, cut build times through caching and parallel execution, add security and quality gates that fail fast, and put blue/green or canary releases with automated rollback in front of production. We then run and tune the pipelines, runners and registries as a managed service.",
    ],
    challenges: [
      "Builds that take 30 minutes or more because container layers, dependencies and test results are never cached.",
      "Flaky tests and brittle pipeline configuration causing broken builds that block releases for hours.",
      "Container images pushed to production registries without vulnerability, licence or secret scanning.",
      "Manual, ticket-driven deployments with no consistent way to roll back when a release causes errors.",
    ],
    solutionHeading: "Fast, Gated Pipelines Your Engineers Trust",
    solutionDescription:
      "We treat your pipelines as production systems. Every workflow is version-controlled, measured and owned: we fix the slowest stages first, add scanning and quality gates where they catch real problems, standardise release patterns across services, and keep runners, caches and registries healthy so engineers can merge and deploy without waiting.",
    differentiatorBullets: [
      "Build time baselined per pipeline before any change, so every improvement is measured",
      "Security scanning built into the pipeline with severity thresholds agreed with your team, not bolted on later",
      "Reusable workflow templates so new services inherit the same caching, gates and release pattern",
      "Cloud credentials issued to pipelines through OIDC federation rather than long-lived secrets",
    ],
    capabilities: [
      {
        number: "01",
        title: "Pipeline Performance and Caching",
        description: "Profiling each pipeline stage, then applying Docker BuildKit layer caching, dependency caching and test sharding so builds finish in minutes rather than tens of minutes.",
        deliverables: ["Build time baseline and bottleneck analysis per pipeline", "BuildKit layer and dependency cache configuration", "Test sharding and parallel job matrix design"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Security and Quality Gates",
        description: "Adding SonarQube static analysis, Trivy container and dependency scanning, secret detection and automated dependency updates, with clear pass and fail thresholds at each stage.",
        deliverables: ["SonarQube quality gate with coverage thresholds", "Trivy image scanning with fail-on-severity policy", "Dependabot or Renovate dependency update workflow"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Release Governance and Rollback",
        description: "Standardising blue/green and canary releases, environment protection rules and approval gates, with automated rollback when error rates or health checks breach agreed thresholds.",
        deliverables: ["Blue/green and canary deployment workflows", "Automated rollback triggers on error-rate breach", "Environment protection rules and approval gates"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Runner Fleet and Pipeline Operations",
        description: "Running autoscaling self-hosted runners, managing artifact and container registries, and triaging pipeline failures so the delivery platform stays fast and available.",
        deliverables: ["Autoscaling self-hosted runners on Kubernetes or ephemeral VMs", "Artifact and image retention policies", "Pipeline health dashboard with failure triage"],
        iconType: "default",
      },
      { number: "05", title: "Reusable Workflows and Pipeline Governance", description: "Publishing shared GitHub Actions reusable workflows or GitLab CI/CD components, pinning third-party actions to commit SHAs, and reviewing pipeline changes like application code so every service inherits the same standard.", deliverables: ["Versioned library of reusable workflow templates", "Third-party action pinning and allow-list policy", "Pipeline change review and ownership rules"], iconType: "default" },
      { number: "06", title: "Build Provenance and Artefact Signing", description: "Generating SBOMs for each build, signing container images with Sigstore Cosign and recording build provenance with artifact attestations, so you can show exactly what was built, from which commit and by which pipeline.", deliverables: ["SBOM generated and stored for every release", "Signed images and build attestations", "Verification step before production deployment"], iconType: "default" },
    ],
    inclusions: [
      { title: "Build Performance", description: "Making every build faster.", items: ["Per-pipeline build time baseline", "Layer, dependency and test result caching", "Parallel and sharded test execution", "Flaky test detection and quarantine"] },
      { title: "Pipeline Security", description: "Stopping problems before production.", items: ["Container and dependency vulnerability scanning", "Static analysis and quality gates", "Secret detection on every commit", "OIDC federation for cloud deployment credentials"] },
      { title: "Ongoing Operations", description: "Keeping delivery running.", items: ["Self-hosted runner scaling and patching", "Registry and artifact retention management", "Pipeline failure triage and fixes", "Monthly pipeline performance report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Pipeline Audit", description: "Reviewing existing workflows, build times, failure rates, runners and release steps across your repositories.", outcome: "Measured baseline and a ranked list of pipeline improvements." },
      { step: "02", title: "Design and Standards", description: "Agreeing reusable workflow templates, gate thresholds, release patterns and runner architecture with your engineering leads.", outcome: "Approved pipeline standard and rollout plan." },
      { step: "03", title: "Implementation and Migration", description: "Applying caching, gates and release automation service by service, through pull requests your team reviews.", outcome: "Faster, gated pipelines in production without a delivery freeze." },
      { step: "04", title: "Run and Improve", description: "Operating runners and registries, fixing pipeline failures and reviewing build metrics each month.", outcome: "Pipelines that stay fast as the codebase grows." },
      { step: "05", title: "Quarterly Delivery Review", description: "Reviewing build times, failure rates, flaky test trends and DORA metrics with your engineering leads, and agreeing the next set of pipeline improvements.", outcome: "A prioritised improvement plan based on measured delivery performance." },
      { step: "06", title: "Platform and Tooling Refresh", description: "Planning for CI platform changes, deprecated actions and runner image updates, and retiring workflow templates that no longer match how teams build and release.", outcome: "Pipelines kept on supported tooling with no surprise breakages." },
    ],
    techGroups: [
      { groupName: "CI Platforms", technologies: ["GitHub Actions", "GitLab CI", "Azure DevOps Pipelines", "Actions Runner Controller"] },
      { groupName: "Build and Delivery", technologies: ["Docker", "BuildKit", "Argo CD", "Helm"] },
      { groupName: "Security and Quality", technologies: ["Trivy", "SonarQube", "Dependabot", "Renovate"] },
      { groupName: "Registries and Signing", technologies: ["JFrog Artifactory", "Harbor", "Sigstore Cosign", "Syft"] },
    ],
    benefits: [
      { metric: "75%", label: "Faster Build Times", description: "Representative improvement from multi-stage layer caching and runner parallelisation; results vary by codebase.", classification: "representative" },
      { metric: "100%", label: "Automated Rollbacks", description: "Production releases revert automatically when agreed error thresholds are breached.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Standard pipeline definitions on your own CI platform, with open-source tooling you keep.", classification: "operational" },
      { metric: "Monthly", label: "Pipeline Performance Report", description: "Build times, failure rates, runner usage and open fixes reported every month so improvements are visible.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Release pipelines with enforced approval gates, segregation of duties and a full audit trail of who changed what and when, supporting change management and operational resilience reviews.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Validated, repeatable deployments with scanning and approval evidence for clinical and research systems that handle patient and trial data.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Fast feedback on every pull request and safe canary releases, so product teams can deploy many times a day without risking customer-facing outages.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Media, Entertainment & Creative",
      clientProfile: "Representative scenario: a UK digital publisher with 90 engineers releasing web and app services on GitHub Actions.",
      challenge: "Pipelines rebuilt every container layer from scratch and ran test suites serially, so engineers waited on builds before every merge. Releases to production were manual and relied on one senior engineer, and cloud deployment keys were stored as long-lived repository secrets.",
      solution: "Devopstrio baselined each pipeline, added BuildKit layer and dependency caching and sharded the test suites across autoscaling self-hosted runners. Reusable workflows introduced Trivy scanning, OIDC federation for cloud credentials and canary releases through Argo CD with automated rollback on error-rate breaches.",
      outcomes: [
        { stat: "100%", label: "Production releases protected by automated rollback on agreed error thresholds" },
        { stat: "Zero", label: "Long-lived cloud credentials stored in pipeline secrets" },
        { stat: "Monthly", label: "Pipeline performance report shared with engineering leadership" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Can we use our existing GitHub or GitLab repositories?", answer: "Yes. We plug directly into your current Git provider and optimize your existing workflow without requiring codebase restructuring." },
      { question: "Do you manage self-hosted runners?", answer: "Yes. We run autoscaling self-hosted runners on Kubernetes using Actions Runner Controller or GitLab Runner, or as ephemeral cloud VMs, so jobs start quickly, each run gets a clean environment and you only pay for capacity while builds are running." },
      { question: "Will adding security scanning slow our builds down?", answer: "Not noticeably when it is set up well. Scans run in parallel with tests, results are cached between runs, and thresholds are agreed with your team so only critical and high findings block a merge while lower findings are reported for triage." },
      { question: "Can you set up GitOps deployments to Kubernetes?", answer: "Yes. We use Argo CD so the cluster state is driven from Git: the CI pipeline builds and scans the image and updates the manifest, and Argo CD syncs the change, with drift detection and a simple rollback to any previous commit." },
      { question: "Who owns the pipelines after the engagement?", answer: "You do. Every workflow, template and runner configuration lives in your own repositories and cloud accounts, documented and reviewed by your team, so you can take the pipelines in-house at any time." },
    ],
    finalCta: {
      heading: "Make Every Release Fast and Safe",
      description: "Give us read access to a few representative repositories and we will baseline your build times, failure rates and release process, then show you where the biggest gains are. Start with a pipeline assessment or a 30-minute call.",
      primaryLabel: "Get a Pipeline Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a DevOps Engineer",
      secondaryHref: "/request-consultation",
    },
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
    seoTitle: "Infrastructure as Code (IaC) Services UK | Devopstrio",
    seoDescription:
      "Enterprise Infrastructure as Code (IaC) management. Production Terraform, OpenTofu, Bicep, and CDK automation with automated drift detection and testing.",
    heroHeadline: "Infrastructure as Code (IaC) Architecture & Automation",
    heroSubheadline:
      "Treat your servers, networks, and cloud policies like software code. Version-controlled, peer-reviewed, and automated infrastructure provisioning.",
    heroCtas: {
      primary: { label: "Get an IaC Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an IaC Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response target for priority 1 incidents, such as a failed production infrastructure deployment, under the managed service agreement.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Code repositories, remote state, modules and cloud accounts remain owned by and in the name of the client.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Infrastructure is written in open tooling such as Terraform, OpenTofu, Ansible and Bicep that the client's own team can maintain.", approved: true },
      { value: "Audit-ready", label: "Change History", classification: "operational", disclaimer: "Every infrastructure change is a reviewed pull request with plan output, approver and apply log recorded in Git and the pipeline.", approved: true },
    ],
    overviewParagraphs: [
      "When infrastructure is built by hand in cloud consoles, nobody can say with confidence what is running, why it is configured that way or how to rebuild it. Small manual fixes accumulate into drift between environments, outages take longer to recover from, and auditors receive screenshots instead of evidence.",
      "Devopstrio's Infrastructure as Code service puts your cloud estate under version control. We design reusable Terraform and OpenTofu modules, import existing resources without downtime, run every change through pull request review with automated security and policy checks, and detect drift on a schedule. We then manage the codebase, state and pipelines as an ongoing service so your infrastructure stays codified as it grows.",
    ],
    challenges: [
      "Manual changes in cloud consoles creating untracked drift between development, staging and production.",
      "No reliable way to rebuild an environment quickly after a regional outage or for testing.",
      "Infrastructure changes made without peer review, security checks or an audit trail.",
      "Terraform state files stored locally or without locking, risking corruption and exposed secrets.",
    ],
    solutionHeading: "Your Infrastructure, Reviewed Like Code",
    solutionDescription:
      "We build a modular, tested IaC codebase and the workflow around it. Engineers propose changes as pull requests, automated checks scan the plan for security and policy issues, a reviewer approves, and the pipeline applies it. Scheduled drift detection flags anything changed outside that path so it can be reverted or codified.",
    differentiatorBullets: [
      "Existing resources imported into code without rebuilding or interrupting live services",
      "Versioned module registry so teams reuse approved patterns instead of copying code",
      "Policy as code checks on every plan, not just a security review at the end",
      "Remote state encrypted and locked, with secrets injected from a vault rather than stored in code",
    ],
    capabilities: [
      {
        number: "01",
        title: "Module Architecture and Registry",
        description: "Designing clean, versioned Terraform and OpenTofu modules for networking, Kubernetes, databases and identity, published to a private registry with documented inputs and outputs.",
        deliverables: ["Module library for core platform components", "Private module registry with semantic versioning", "Environment composition using Terragrunt or workspaces"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Drift Detection and Remediation",
        description: "Running scheduled plans against every environment to flag changes made outside code, then reverting them or bringing them into code through a reviewed pull request.",
        deliverables: ["Scheduled drift detection pipeline per environment", "Drift alerts routed to the owning team", "Remediation runbook for revert or codify decisions"],
        iconType: "default",
      },
      {
        number: "03",
        title: "State and Secrets Governance",
        description: "Moving state to encrypted remote backends with locking, separating state by environment and blast radius, and injecting credentials from HashiCorp Vault or the cloud provider's secret store.",
        deliverables: ["Encrypted remote state with locking per environment", "State access controls and backup policy", "Vault or cloud secret store integration for providers"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Import and Pull Request Workflows",
        description: "Bringing manually built resources under code with import blocks and generated configuration, and setting up a pull request workflow with plan output, security linting and approval before apply.",
        deliverables: ["Import plan and codified inventory of existing resources", "Pull request pipeline with plan, lint and policy checks", "Branch protection and apply approval rules"],
        iconType: "default",
      },
      { number: "05", title: "Automated Module Testing", description: "Testing modules before they are published with terraform test or Terratest, validating plans against expected outcomes and building short-lived test environments so changes to shared modules do not break consumers.", deliverables: ["Unit and integration tests for core modules", "Ephemeral test environment pipeline", "Release gate that blocks untested module versions"], iconType: "default" },
      { number: "06", title: "Provider and Version Lifecycle", description: "Keeping Terraform or OpenTofu, providers and modules on supported versions with automated update pull requests from Renovate, planned upgrade paths for major provider releases and clear version constraints in every root module.", deliverables: ["Automated provider and module update pull requests", "Major version upgrade plan and test results", "Version constraint standard for root modules"], iconType: "default" },
    ],
    inclusions: [
      { title: "Codify", description: "Getting the estate into code.", items: ["Inventory of existing cloud resources", "Zero-downtime import into Terraform or OpenTofu", "Reusable module library", "Environment layout and naming standards"] },
      { title: "Govern", description: "Controlling how changes happen.", items: ["Pull request review with plan output", "Security linting and policy as code checks", "Encrypted, locked remote state", "Vault-backed secrets injection"] },
      { title: "Operate", description: "Keeping code and reality aligned.", items: ["Scheduled drift detection and alerting", "Provider and module version upgrades", "Pipeline maintenance and failure fixes", "Monthly IaC health report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Estate Discovery", description: "Inventorying cloud resources, existing scripts and templates, and how changes are made today.", outcome: "Clear view of what is codified, what is not and where drift exists." },
      { step: "02", title: "Module and Workflow Design", description: "Agreeing module structure, state layout, policy checks and the pull request workflow with your engineering leads.", outcome: "Approved IaC standard and import plan." },
      { step: "03", title: "Import and Automation", description: "Importing resources environment by environment, building modules and enabling the plan and apply pipeline.", outcome: "Live infrastructure managed from Git without service interruption." },
      { step: "04", title: "Run and Govern", description: "Detecting drift, reviewing changes, upgrading providers and keeping modules current.", outcome: "Infrastructure that stays codified and auditable over time." },
      { step: "05", title: "Quarterly Codebase Review", description: "Reviewing module adoption, drift trends, policy exceptions and pipeline failures with your engineering leads, and agreeing refactoring and clean-up work.", outcome: "A healthier codebase with fewer exceptions and less duplicated code." },
      { step: "06", title: "Standards Evolution", description: "Retiring legacy patterns, adopting new language and provider features, and updating the IaC standard and module templates for the year ahead.", outcome: "An IaC standard that stays current as tooling and cloud services change." },
    ],
    techGroups: [
      { groupName: "Provisioning", technologies: ["HashiCorp Terraform", "OpenTofu", "Terragrunt", "Azure Bicep", "AWS CDK"] },
      { groupName: "Configuration and Secrets", technologies: ["Ansible", "HashiCorp Vault", "Azure Key Vault", "AWS Secrets Manager"] },
      { groupName: "Testing and Policy", technologies: ["Trivy", "Checkov", "Open Policy Agent", "terraform test"] },
      { groupName: "Workflow and Automation", technologies: ["HCP Terraform", "Spacelift", "Atlantis", "Terratest", "Renovate"] },
    ],
    benefits: [
      { metric: "100%", label: "Environment Parity", description: "Identical development, staging and production environments built from the same modules.", classification: "operational" },
      { metric: "Zero", label: "Console Drift", description: "Changes outside code are detected on a schedule and reverted or codified.", classification: "operational" },
      { metric: "Audit-ready", label: "Change History", description: "Every change reviewed, approved and recorded in your Git history.", classification: "operational" },
      { metric: "Peer-reviewed", label: "Every Infrastructure Change", description: "No change reaches production without a pull request, plan output, automated checks and an approver.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Peer-reviewed infrastructure changes with a complete Git audit trail, supporting change management, operational resilience testing and the ability to rebuild critical services on demand.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Codified, repeatable environments with policy checks that keep patient and research data in approved regions and enforce encryption by default.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Reusable modules that let platform teams stand up new environments and regions quickly, with consistent security baselines across every customer-facing service.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Banking & Financial Services",
      clientProfile: "Representative scenario: a UK specialist lender with 250 staff running its lending platform on Microsoft Azure.",
      challenge: "Most of the lender's Azure estate had been built by hand in the portal, so staging and production differed in ways nobody could fully explain. Auditors asked for evidence of infrastructure change control and the team could only provide screenshots and ticket notes.",
      solution: "Devopstrio inventoried the estate and imported live resources into Terraform using import blocks, environment by environment, without rebuilding services. State moved to an encrypted, locked Azure Storage backend, every change ran through a pull request pipeline with Checkov and policy checks, and scheduled drift detection alerted the owning team to any change made outside code.",
      outcomes: [
        { stat: "Audit-ready", label: "Change history with plan output, approver and apply log for every infrastructure change" },
        { stat: "Zero", label: "Unreviewed changes applied to production infrastructure" },
        { stat: "100%", label: "Environment parity, with staging and production built from the same modules" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What if our existing infrastructure was built manually?", answer: "We reverse-engineer and import your existing cloud resources into Terraform cleanly without causing any service interruption." },
      { question: "Should we use Terraform or OpenTofu?", answer: "Both work well and share the same language and most providers. Terraform is licensed under the Business Source Licence, while OpenTofu is an open-source fork governed by the Linux Foundation. We help you choose based on licensing, features such as state encryption, and your existing tooling, and we can migrate between them." },
      { question: "Do you support Bicep and AWS CDK as well as Terraform?", answer: "Yes. Many Azure-only estates use Bicep and some AWS teams prefer CDK. We work in the tool that suits your platform and team, and apply the same pull request review, policy checks and drift detection whichever you use." },
      { question: "How do you stop secrets ending up in state files or code?", answer: "Credentials are pulled at run time from HashiCorp Vault, Azure Key Vault or AWS Secrets Manager, pipelines authenticate to the cloud through OIDC federation, and state is stored in an encrypted, access-controlled remote backend. Secret scanning runs on every pull request." },
      { question: "What happens when someone makes a change in the console?", answer: "Scheduled drift detection compares live resources with the code and alerts the owning team. The change is then either reverted by re-applying the code or, if it was intentional, written into code through a normal pull request." },
    ],
    finalCta: {
      heading: "Put Your Infrastructure Under Version Control",
      description: "We will review how your cloud estate is built and changed today, show you how much is already codified and where drift sits, and set out a zero-downtime path to full Infrastructure as Code. Start with an assessment or a 30-minute call.",
      primaryLabel: "Get an IaC Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an IaC Engineer",
      secondaryHref: "/request-consultation",
    },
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
    seoTitle: "Managed Cybersecurity Services UK | MSSP & 24/7 SOC | Devopstrio",
    seoDescription:
      "Managed cybersecurity for UK businesses. 24/7 SOC monitoring, managed detection and response, endpoint protection, and Cyber Essentials readiness.",
    heroHeadline: "Proactive Managed Cybersecurity & 24/7 SOC Services",
    heroSubheadline:
      "Protect your business data, users, and infrastructure with multi-layered Zero-Trust cybersecurity, real-time threat hunting, and rapid incident containment.",
    heroCtas: {
      primary: { label: "Get a Security Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Security Specialist", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Critical Incident Response", classification: "contractual", disclaimer: "Contractual response target for critical security incidents, as set out in the Security SLA.", approved: true },
      { value: "24/7/365", label: "SOC Monitoring", classification: "operational", disclaimer: "Security telemetry is monitored by Devopstrio analysts around the clock, including weekends and UK bank holidays.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Security tooling, logs, detections and licences remain in the client's own tenants and accounts.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Detection rules, playbooks and log data stay in the client's SIEM and security tools and can be handed over at any time.", approved: true },
    ],
    overviewParagraphs: [
      "Most organisations now hold more security tooling than they can watch. Firewalls, email filters, identity logs, cloud audit trails and vulnerability scanners all generate alerts, but without analysts reviewing them around the clock, a phishing compromise or suspicious sign-in can go unnoticed until data has gone or ransomware has run.",
      "Devopstrio's managed cybersecurity service is the security programme that sits across all of it. Our SOC monitors identity, email, network and cloud telemetry 24/7, hunts for threats, triages vulnerabilities, hardens email and identity, and leads incident response with documented root cause analysis. Endpoint detection and response is delivered through our dedicated Managed Detection and Response service, and certification work through Cyber Essentials Certification Support, so each is scoped and reported clearly.",
    ],
    challenges: [
      "Phishing, business email compromise and ransomware campaigns that target users and identities first.",
      "Security logs collected but not reviewed out of hours, leaving attackers unnoticed for weeks or months.",
      "Compliance frameworks such as ISO 27001 and UK GDPR requiring evidence of monitoring and controls.",
      "Too few qualified analysts to investigate alerts, tune detections and separate real threats from noise.",
    ],
    solutionHeading: "One Security Programme, Watched Around the Clock",
    solutionDescription:
      "We connect your identity, email, network and cloud telemetry to a SIEM, tune detections to your environment, and staff it with analysts 24/7. Alerts are investigated and either closed with a reason or escalated with clear actions, vulnerabilities are prioritised by real exposure, and incidents are run to a documented playbook from containment to lessons learned.",
    differentiatorBullets: [
      "Analyst-reviewed alerts with a recorded outcome, not raw tool notifications forwarded to your inbox",
      "Detections tuned to your environment and mapped to the MITRE ATT&CK framework",
      "Vulnerabilities prioritised by exploitability and exposure, not CVSS score alone",
      "Monthly security report with trends, open risks and recommended actions for leadership",
    ],
    capabilities: [
      {
        number: "01",
        title: "SOC Monitoring and Threat Hunting",
        description: "Collecting identity, email, network and cloud audit logs into Microsoft Sentinel or Wazuh, running tuned analytics rules, and carrying out proactive hunts for attacker behaviour that rules miss.",
        deliverables: ["SIEM onboarding of priority log sources", "Tuned detection rules mapped to MITRE ATT&CK", "Monthly threat hunt summary"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Vulnerability and Patch Triage",
        description: "Scanning external IP ranges and internal systems on a recurring schedule with Tenable Nessus, then ranking findings by exploitability and exposure so remediation effort goes where it matters.",
        deliverables: ["Recurring external and internal vulnerability scans", "Risk-ranked remediation backlog with owners", "Patch compliance tracking against agreed timescales"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Email and Identity Protection",
        description: "Hardening Microsoft 365 email with anti-phishing and impersonation policies, and protecting identities with Conditional Access, phishing-resistant MFA and alerts for impossible travel and risky sign-ins.",
        deliverables: ["Email authentication review covering SPF, DKIM and DMARC", "Conditional Access and MFA policy baseline", "Risky sign-in and impossible travel alerting"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Incident Response and Recovery",
        description: "Leading containment, investigation and recovery when an incident is confirmed, preserving evidence, coordinating with your team and insurers, and documenting root cause and improvements.",
        deliverables: ["Incident response plan and playbooks", "Containment within the Security SLA", "Root cause analysis and lessons learned report"],
        iconType: "default",
      },
      { number: "05", title: "Security Awareness and Phishing Simulation", description: "Running regular phishing simulations and short awareness training for staff, targeting the lures your organisation actually receives, and following up with users and teams who need extra support.", deliverables: ["Phishing simulation programme and schedule", "Role-based awareness training modules", "Click and report rate tracking by department"], iconType: "default" },
      { number: "06", title: "Security Governance and Risk Reporting", description: "Maintaining a security risk register, reviewing security policies, supporting customer security questionnaires and supplier due diligence, and turning SOC findings into clear reporting for leadership and the board.", deliverables: ["Security risk register with owners and actions", "Annual security policy review", "Quarterly board-level security summary"], iconType: "default" },
    ],
    inclusions: [
      { title: "Monitor", description: "Watching your environment 24/7.", items: ["24/7/365 SOC analyst coverage", "SIEM log collection and retention", "Tuned analytics and alert triage", "Proactive threat hunting"] },
      { title: "Protect", description: "Reducing the attack surface.", items: ["Recurring vulnerability scanning", "Risk-ranked remediation guidance", "Email anti-phishing and impersonation policies", "Identity hardening and Conditional Access"] },
      { title: "Respond", description: "Acting when something happens.", items: ["Incident containment under the Security SLA", "Forensic evidence preservation", "Root cause analysis", "Monthly security posture report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Security Assessment", description: "Reviewing your current tooling, log sources, identity and email configuration, and known vulnerabilities.", outcome: "Baseline security posture and a prioritised onboarding plan." },
      { step: "02", title: "Onboarding and Tuning", description: "Connecting log sources to the SIEM, deploying detection rules, agreeing escalation contacts and tuning out noise.", outcome: "Live monitoring with alerts that reflect real risk." },
      { step: "03", title: "Monitoring and Response", description: "Analysts investigate alerts 24/7, hunt for threats and lead containment when an incident is confirmed.", outcome: "Threats found and contained before they become breaches." },
      { step: "04", title: "Review and Improve", description: "Monthly reporting on alerts, vulnerabilities and incidents, with detection and control improvements agreed each cycle.", outcome: "A security posture that strengthens over time." },
      { step: "05", title: "Quarterly Leadership Review", description: "Presenting threat trends, incidents, risk register changes and programme progress to leadership, and agreeing priorities and investment for the next quarter.", outcome: "Security priorities agreed and owned by leadership." },
      { step: "06", title: "Incident Response Exercise and Programme Plan", description: "Running a tabletop exercise against a realistic scenario such as ransomware or business email compromise, updating playbooks from the lessons, and setting the security programme plan for the year ahead.", outcome: "Tested playbooks and an annual security programme plan." },
    ],
    techGroups: [
      { groupName: "SIEM and Monitoring", technologies: ["Microsoft Sentinel", "Wazuh", "Microsoft Defender"] },
      { groupName: "Detection and Response", technologies: ["SentinelOne", "CrowdStrike", "Microsoft Defender XDR"] },
      { groupName: "Exposure and Edge Protection", technologies: ["Tenable Nessus", "Cloudflare", "Microsoft Defender for Office 365", "Microsoft Entra ID Protection"] },
      { groupName: "Awareness and Governance", technologies: ["KnowBe4", "Microsoft Attack Simulation Training", "Microsoft Purview Compliance Manager"] },
    ],
    benefits: [
      { metric: "< 15m", label: "Threat Containment", description: "Contractual response target for critical security incidents, with analyst-led containment.", classification: "contractual" },
      { metric: "24/7/365", label: "SOC Coverage", description: "Analysts monitoring your environment every hour of every day.", classification: "operational" },
      { metric: "100%", label: "Audit Readiness", description: "Monitoring and incident evidence ready for ISO 27001, Cyber Essentials and UK GDPR reviews.", classification: "operational" },
      { metric: "Board-ready", label: "Security Reporting", description: "Quarterly summaries that translate SOC activity, incidents and risks into decisions for leadership and the board.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "24/7 monitoring, tested incident response and evidence of control effectiveness to support operational resilience obligations and regulator expectations.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Protecting patient and research data with continuous monitoring, email and identity hardening, and incident handling aligned to UK data protection reporting duties.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Security operations that give customers and auditors confidence, with monitoring of cloud control planes and identities and the evidence needed for security questionnaires.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Legal & Professional Services",
      clientProfile: "Representative scenario: a UK law firm with 300 staff across four offices handling client funds and conveyancing.",
      challenge: "The firm had Microsoft 365 security tooling in place but nobody reviewed sign-in and mailbox alerts outside office hours, and a near miss with a spoofed payment instruction exposed how exposed client funds were to business email compromise. Clients and insurers were also asking for evidence of continuous monitoring and incident response.",
      solution: "Devopstrio connected Entra ID, Exchange Online, firewall and cloud audit logs to Microsoft Sentinel with detections tuned to payment diversion and mailbox rule abuse, and hardened email authentication and Conditional Access. Phishing simulations were introduced for fee earners and finance staff, and a tabletop exercise tested the firm's response to a compromised mailbox.",
      outcomes: [
        { stat: "24/7/365", label: "SOC monitoring of identity, email and network telemetry" },
        { stat: "< 15 min", label: "Contractual response target for critical security incidents" },
        { stat: "Board-ready", label: "Quarterly security reporting for partners, clients and insurers" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is the difference between Managed IT and Managed Cybersecurity?", answer: "Managed IT ensures your systems and employees can work smoothly and productively. Managed Cybersecurity acts as an independent defense shield, monitoring all systems 24/7 for malicious actors, vulnerabilities, and regulatory compliance." },
      { question: "How does this service relate to your MDR service?", answer: "Managed cybersecurity is the wider programme: SIEM monitoring across identity, email, network and cloud, vulnerability triage, email and identity hardening and incident response. Managed Detection and Response focuses specifically on endpoint telemetry, host isolation and ransomware rollback. Many clients take both, with one SOC handling the alerts." },
      { question: "Do you replace our internal IT or security team?", answer: "No. We work alongside them. Your team keeps ownership of systems and decisions, while our analysts provide 24/7 monitoring, investigation and response capacity, and agreed escalation paths make sure the right people are called at the right time." },
      { question: "Which security tools do you work with?", answer: "We commonly run Microsoft Sentinel and the Microsoft Defender suite, SentinelOne, CrowdStrike, Wazuh, Tenable Nessus and Cloudflare. Where you already have licences, we use and tune what you own rather than asking you to replace it." },
      { question: "What happens when you detect a real incident?", answer: "An analyst confirms the threat, contains it within the Security SLA, for example by disabling a compromised account or blocking an IP, and calls your named contacts. We then investigate scope and root cause, support recovery and deliver a written incident report with recommended improvements." },
    ],
    finalCta: {
      heading: "Get Your Security Watched Around the Clock",
      description: "We will review your current tooling, log coverage, email and identity controls and open vulnerabilities, and show you where the gaps are and what 24/7 monitoring would cover. Start with a security assessment or a 30-minute call.",
      primaryLabel: "Get a Security Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Security Specialist",
      secondaryHref: "/request-consultation",
    },
  },
  {
    id: "managed-security-services",
    slug: "managed-security-services",
    title: "Managed Security Services",
    category: "cybersecurity",
    badge: "Security Controls Run for You",
    iconName: "ShieldCheck",
    shortDescription:
      "Day-to-day operation of your security controls as a monthly service: firewalls, endpoint protection, email filtering, identity and MFA, patch baselines and SIEM alert triage.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Managed Security Services UK | Devopstrio",
    seoDescription:
      "Managed security services for UK SMEs and mid-market firms. Firewalls, EDR, email security, MFA, patching and SIEM alert triage run for you every month.",
    heroHeadline: "Managed Security Services That Run Your Security Tools for You",
    heroSubheadline:
      "Firewalls, endpoint protection, email filtering, identity controls, patching and security logging, configured, maintained and watched by our engineers so your team does not have to.",
    heroCtas: {
      primary: { label: "Get a Security Controls Review", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Security Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Security Response", classification: "contractual", disclaimer: "Contractual response target for P1 security incidents raised against managed controls, as set out in the Enterprise Security SLA.", approved: true },
      { value: "24/7/365", label: "Alert Triage Coverage", classification: "operational", disclaimer: "High-severity alerts from managed firewalls, endpoint, email, identity and SIEM tooling are triaged around the clock, including weekends and UK bank holidays.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Security tools, licences, policies and log data remain in the client's own tenants, devices and accounts.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Firewall configurations, endpoint and email policies, and SIEM content are documented and can be handed over to the client or another provider at any time.", approved: true },
    ],
    overviewParagraphs: [
      "Most small and mid-sized organisations already pay for good security tools: a next-generation firewall, Microsoft Defender or another EDR product, an email filtering service, Microsoft Entra ID with MFA. The problem is running them. Firewall rules accumulate, endpoint agents drop off devices, phishing policies sit on defaults, MFA exceptions are never closed, patches slip and security logs are collected but nobody reads them. Each tool works only as well as the person maintaining it, and that person is usually an IT generalist with other priorities.",
      "Devopstrio's managed security services take over the hands-on operation of those controls for a fixed monthly fee. Our engineers manage your firewalls and network edge, keep endpoint and EDR agents healthy and policies current, tune email security, harden identity and MFA, hold servers and devices to patch and configuration baselines, and send security logs to a SIEM where alerts are triaged. You receive a monthly report on what was changed, blocked and fixed. For a full 24/7 SOC with threat hunting, a vulnerability scanning programme, or an overall security strategy, our Managed Detection and Response, Vulnerability Management and Managed Cybersecurity services go further.",
    ],
    challenges: [
      "Security tools bought and licensed but left on default settings, with no one responsible for tuning them.",
      "Firewall rule bases, VPN accounts and admin access that have grown for years without review.",
      "Endpoint agents missing or out of date on a share of devices, and MFA exceptions that were never closed.",
      "Security logs and alerts going unread because the IT team is busy keeping the business running.",
    ],
    solutionHeading: "Your Security Controls, Operated Every Day",
    solutionDescription:
      "We take ownership of the controls you rely on. Each one is brought to an agreed baseline, changes go through a documented process, health and coverage are checked continuously, and alerts from every tool land in one SIEM where our engineers triage them. Each month you see what was changed, what was blocked and what still needs a decision.",
    differentiatorBullets: [
      "Named controls with agreed baselines, so you know exactly what is managed and to what standard",
      "Works with the firewalls, EDR and email tools you already license rather than forcing a replacement",
      "Every change logged and reversible, with firewall and policy configurations backed up",
      "One monthly security report covering all managed controls, written for both IT and leadership",
    ],
    capabilities: [
      {
        number: "01",
        title: "Managed Firewalls and Secure Network Edge",
        description: "Operating your firewalls and remote access: rule base reviews, firmware updates, VPN and ZTNA access management, IPS and web filtering profiles, and configuration backups, all under change control.",
        deliverables: ["Firewall rule base review and clean-up", "Firmware and signature update schedule", "Configuration backups and change log"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Endpoint, EDR and Email Security Management",
        description: "Keeping endpoint protection and EDR agents deployed, healthy and on current policies across servers and devices, and tuning email filtering for phishing, impersonation, malicious attachments and links.",
        deliverables: ["Agent coverage and health report", "EDR and anti-malware policy baseline", "Anti-phishing and impersonation policy tuning"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Identity, MFA and Configuration Baselines",
        description: "Hardening Microsoft Entra ID or Okta with phishing-resistant MFA and Conditional Access, separating admin accounts, and holding servers and devices to patch and CIS-aligned configuration baselines.",
        deliverables: ["MFA and Conditional Access baseline", "Privileged account review", "Monthly patch and configuration compliance figures"],
        iconType: "default",
      },
      {
        number: "04",
        title: "SIEM Logging, Alert Triage and Reporting",
        description: "Collecting firewall, endpoint, email, identity and server logs into Microsoft Sentinel or Wazuh, running tuned detection rules, triaging alerts with a recorded outcome, and reporting monthly.",
        deliverables: ["Log source onboarding and retention settings", "Triaged alerts with recorded outcomes", "Monthly security report"],
        iconType: "default",
      },
      { number: "05", title: "Mobile and Cloud App Security", description: "Managing app protection and compliance policies for phones and tablets, controlling access to corporate data from personal devices, and discovering and governing unsanctioned cloud apps with Microsoft Defender for Cloud Apps.", deliverables: ["Mobile app protection and compliance policies", "Cloud app discovery and sanctioning report", "Conditional access rules for unmanaged devices"], iconType: "default" },
      { number: "06", title: "DNS and Roaming Web Protection", description: "Protecting users on and off the corporate network with DNS-layer filtering that blocks malicious and newly registered domains, with category policies and allow-lists managed under change control.", deliverables: ["DNS filtering policy for office and remote users", "Malicious and newly registered domain blocking", "Monthly blocked request summary"], iconType: "default" },
    ],
    inclusions: [
      { title: "Protect", description: "Running the controls at your edge and on your devices.", items: ["Firewall and VPN management", "Endpoint and EDR agent management", "Email security and phishing filtering", "Web filtering and IPS profiles"] },
      { title: "Harden", description: "Keeping identities and systems to a baseline.", items: ["MFA and Conditional Access policies", "Privileged and admin account controls", "Patch baselines for servers and devices", "Secure configuration aligned to CIS Benchmarks"] },
      { title: "Watch and Report", description: "Seeing and acting on what the controls detect.", items: ["Security log collection into a SIEM", "Alert triage with recorded outcomes", "P1 response under the Enterprise Security SLA", "Monthly security report and review call"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Controls Review", description: "Reviewing your firewalls, endpoint, email and identity configuration, patch levels and current log coverage.", outcome: "A clear picture of each control's state and a prioritised onboarding plan." },
      { step: "02", title: "Onboarding and Baselines", description: "Taking over administration, backing up configurations, fixing urgent gaps and applying agreed baselines to each control.", outcome: "Every managed control documented and brought to standard." },
      { step: "03", title: "Daily Operation", description: "Managing changes, updates and policies, checking agent and log health, and triaging alerts as they arrive.", outcome: "Controls that stay current and alerts that are acted on." },
      { step: "04", title: "Monthly Review", description: "Reporting on changes, blocked threats, alerts, patch compliance and open risks, and agreeing improvements for the next month.", outcome: "Steady, measurable improvement in your security baseline." },
      { step: "05", title: "Quarterly Baseline Review", description: "Re-checking each managed control against updated CIS Benchmarks and vendor guidance, recertifying firewall rules and admin access, and closing out MFA and policy exceptions.", outcome: "Baselines kept current and exceptions kept to a minimum." },
      { step: "06", title: "Annual Controls Roadmap", description: "Planning licence renewals, end-of-life firewall and agent replacements and new controls for the year ahead, aligned with your budget cycle.", outcome: "A costed security controls roadmap ready for budget approval." },
    ],
    techGroups: [
      { groupName: "Firewalls and Network Edge", technologies: ["Fortinet FortiGate", "Palo Alto Networks", "Sophos Firewall", "Cloudflare Zero Trust"] },
      { groupName: "Endpoint, Email and Identity", technologies: ["Microsoft Defender for Endpoint", "SentinelOne", "CrowdStrike Falcon", "Microsoft Defender for Office 365", "Mimecast", "Microsoft Entra ID"] },
      { groupName: "SIEM and Patch Management", technologies: ["Microsoft Sentinel", "Wazuh", "Microsoft Intune", "NinjaOne"] },
      { groupName: "Cloud App and DNS Protection", technologies: ["Microsoft Defender for Cloud Apps", "Cisco Umbrella", "Cloudflare Gateway", "DNSFilter"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Security Response", description: "Contractual response target for P1 security incidents affecting managed controls.", classification: "contractual" },
      { metric: "24/7/365", label: "Alert Triage", description: "High-severity alerts from your managed security tools reviewed every hour of every day.", classification: "operational" },
      { metric: "Monthly", label: "Security Reporting", description: "One report covering changes, blocked threats, alerts, patch compliance and open risks.", classification: "operational" },
      { metric: "Documented", label: "Control Baselines", description: "Every managed control has a written baseline, configuration backup and change log you can show to auditors and insurers.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Firewalls, identity controls and logging run to a documented baseline, with change records and monthly reports that support FCA operational resilience expectations and supplier due diligence.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Email filtering, endpoint protection and MFA managed across clinical and administrative users, with evidence of patching and access controls for Data Security and Protection Toolkit submissions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Legal & Professional Services", description: "Strong defences against payment diversion and business email compromise, hardened identities for fee earners working remotely, and the controls evidence that clients and insurers ask for.", complianceTags: ["SRA", "Cyber Essentials"], iconType: "legal" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Education & Academia",
      clientProfile: "Representative scenario: a UK further education college with 600 staff and a small in-house IT team.",
      challenge: "The college licensed a FortiGate firewall, Microsoft Defender for Endpoint and Defender for Office 365, but policies had sat on defaults for years and nobody had time to read the alerts. MFA had exceptions for many staff accounts, and several hundred devices were missing endpoint agents or behind on patches.",
      solution: "Devopstrio took over administration of each control, backed up configurations and applied agreed baselines, starting with closing MFA exceptions and redeploying missing agents. Logs from the firewall, endpoints, email and Entra ID were sent to Microsoft Sentinel for alert triage, and the IT team received a monthly report on changes, blocked threats and patch compliance.",
      outcomes: [
        { stat: "100%", label: "Staff accounts covered by MFA once exceptions were closed" },
        { stat: "24/7/365", label: "Triage of high-severity alerts from managed security tools" },
        { stat: "Monthly", label: "Security report covering changes, blocked threats and open risks" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "How is this different from your Managed Cybersecurity (MSSP) service?", answer: "Managed security services focus on operating your security controls day to day: firewalls, endpoint and EDR agents, email filtering, identity and MFA, patch baselines, and SIEM alert triage. Managed Cybersecurity is the wider security programme, with a 24/7 SOC, threat hunting, incident response leadership and security strategy. Many smaller firms start with managed security services and add the wider programme as they grow." },
      { question: "Do you include 24/7 threat hunting?", answer: "No. We triage high-severity alerts from your managed tools around the clock and respond to P1 incidents within the SLA, but proactive threat hunting and host isolation by dedicated analysts are part of our Managed Detection and Response service, which can be added on top." },
      { question: "Can you manage the security tools we already own?", answer: "Yes. We regularly take over existing Fortinet, Palo Alto Networks and Sophos firewalls, Microsoft Defender, SentinelOne and CrowdStrike endpoint tools, Microsoft Defender for Office 365 or Mimecast email filtering, and Microsoft Entra ID. We review and baseline what you have before recommending any change." },
      { question: "Does this include vulnerability scanning?", answer: "We keep servers and devices to agreed patch and configuration baselines and report compliance monthly. A full vulnerability scanning programme, with external and authenticated internal scans and risk-based prioritisation, is delivered through our Vulnerability Management service." },
      { question: "Will this help with Cyber Essentials?", answer: "The controls we manage, including firewalls, secure configuration, patching, user access and malware protection, map directly to the Cyber Essentials technical themes, so keeping them to baseline makes certification and renewal much easier. The certification process itself is handled by our Cyber Essentials Certification Support service." },
    ],
    finalCta: {
      heading: "Have Your Security Controls Run for You",
      description: "We will review your firewalls, endpoint and email protection, identity settings, patch levels and log coverage, and show you what we would fix first and how we would run them each month. Start with a security controls review or a 30-minute call.",
      primaryLabel: "Get a Security Controls Review",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Security Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Security tools licensed but left on default settings with no one owning their configuration.",
      "Firewall rules, VPN accounts and admin access that have not been reviewed in years.",
      "Gaps in endpoint agent coverage, MFA enforcement and patching across servers and devices.",
      "Security logs and alerts collected but not reviewed because IT teams lack time and specialist skills.",
    ],
    devopstrioSolution:
      "Devopstrio operates your security controls as a monthly managed service. We manage firewalls and the network edge, endpoint and EDR agents, email security, identity and MFA, and patch and configuration baselines, collect security logs into a SIEM, triage alerts, and report monthly on what was changed, blocked and fixed.",
    scopeOfServices: [
      { title: "Managed Firewalls and Network Edge", description: "Rule base reviews, firmware updates, VPN and ZTNA access, IPS and web filtering, and configuration backups." },
      { title: "Endpoint and EDR Agent Management", description: "Agent deployment, health monitoring and policy management across servers and devices." },
      { title: "Email Security and Phishing Filtering", description: "Anti-phishing, impersonation, attachment and link protection tuned to your organisation." },
      { title: "Identity and MFA Hardening", description: "Phishing-resistant MFA, Conditional Access and privileged account controls." },
      { title: "Patch and Configuration Baselines", description: "Agreed patch timescales and CIS-aligned configuration with monthly compliance reporting." },
      { title: "SIEM Logging and Alert Triage", description: "Log collection into Microsoft Sentinel or Wazuh, tuned detections and triaged alerts with recorded outcomes." },
    ],
    keyCapabilities: ["Managed Firewalls and VPN", "Endpoint and EDR Agent Management", "Email Security and Phishing Filtering", "MFA and Conditional Access Hardening", "Patch and Configuration Baselines", "SIEM Alert Triage and Monthly Reporting"],
    technologies: ["Fortinet FortiGate", "Palo Alto Networks", "Sophos Firewall", "Microsoft Defender for Endpoint", "SentinelOne", "CrowdStrike Falcon", "Microsoft Defender for Office 365", "Mimecast", "Microsoft Entra ID", "Microsoft Sentinel", "Wazuh", "Microsoft Intune"],
    businessBenefits: [
      { metric: "< 15 min", label: "P1 Security Response", description: "Contractual response target for P1 security incidents affecting managed controls." },
      { metric: "24/7/365", label: "Alert Triage", description: "High-severity alerts from managed security tools reviewed around the clock." },
      { metric: "Monthly", label: "Security Reporting", description: "Clear reporting on changes, blocked threats, patch compliance and open risks." },
    ],
    relatedServices: ["managed-cybersecurity", "managed-detection-response", "vulnerability-management"],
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
    seoTitle: "MDR Services London | 24/7 Managed Detection | Devopstrio",
    seoDescription:
      "Enterprise MDR services in London. 24/7 threat hunting, SentinelOne & CrowdStrike EDR telemetry, and under 15-minute incident containment by UK analysts.",
    heroHeadline: "24/7 Managed Detection & Response (MDR)",
    heroSubheadline:
      "Stop modern attackers before they move laterally. Devopstrio combines behavioral EDR telemetry with 24/7 human security analysts to isolate threats instantly.",
    heroCtas: {
      primary: { label: "Get an MDR Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Security Analyst", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Host Isolation SLA", classification: "contractual", disclaimer: "Contractual target for isolating a host after a critical threat is confirmed, as set out in the MDR Critical SLA.", approved: true },
      { value: "24/7/365", label: "Analyst Coverage", classification: "operational", disclaimer: "Escalated EDR detections are investigated by Devopstrio analysts around the clock, including weekends and UK bank holidays.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "EDR consoles, licences, telemetry and policies remain in the client's own tenant.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "MDR runs on the client's chosen EDR platform, including existing SentinelOne, CrowdStrike or Microsoft Defender licences.", approved: true },
    ],
    overviewParagraphs: [
      "Modern attacks rarely look like a virus. They use stolen credentials, fileless techniques, legitimate admin tools and memory injection to blend in, and they move laterally within hours. Signature-based antivirus misses most of this, and an EDR console nobody watches at 3am only records what happened.",
      "Devopstrio's Managed Detection and Response service pairs behavioural EDR from SentinelOne, CrowdStrike or Microsoft Defender for Endpoint with 24/7 analysts. Our SOC investigates every escalated detection, hunts for attacker behaviour across your hosts, isolates compromised machines within the SLA and uses rollback and forensic tooling to recover. It is focused on host-level detection and response; wider log monitoring and security programme work sits with our Managed Cybersecurity service.",
    ],
    challenges: [
      "Legacy antivirus failing to stop fileless malware, zero-day exploits and living-off-the-land techniques.",
      "Internal teams overwhelmed by noisy EDR alerts with no time to investigate them properly.",
      "No one watching detections overnight or at weekends, when ransomware operators prefer to strike.",
      "Long attacker dwell times because suspicious behaviour is never correlated or hunted for.",
    ],
    solutionHeading: "Behavioural Detection with Analysts Behind It",
    solutionDescription:
      "Sensors watch every process, script and network connection on your hosts. Machine-speed correlation blocks known-bad behaviour immediately, and anything suspicious is escalated to our analysts, who investigate, isolate the host if needed, remove the threat and roll back changes, then report what happened and how to stop it recurring.",
    differentiatorBullets: [
      "Every escalated detection reviewed by a human analyst with a recorded verdict",
      "Detections and investigations mapped to the MITRE ATT&CK framework",
      "Isolation keeps the host reachable for remote investigation and recovery",
      "Works with the EDR licences you already own rather than forcing a platform change",
    ],
    capabilities: [
      {
        number: "01",
        title: "Behavioural Threat Detection",
        description: "Deploying and tuning EDR policies that watch process behaviour, script execution, memory injection and credential access in real time, blocking malicious activity at machine speed.",
        deliverables: ["EDR sensor deployment and policy baseline", "Detection tuning and exclusion review", "Coverage report of protected hosts"],
        iconType: "default",
      },
      {
        number: "02",
        title: "24/7 Analyst Investigation",
        description: "Analysts triaging escalated detections around the clock, building process trees and timelines, and separating real attacks from benign admin activity.",
        deliverables: ["Analyst verdict on every escalated detection", "Investigation timeline for confirmed threats", "Proactive threat hunts across host telemetry"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Automated Host Containment",
        description: "Isolating compromised hosts from the network while keeping the EDR management channel open, killing malicious processes and quarantining files within the isolation SLA.",
        deliverables: ["Agreed isolation rules and escalation contacts", "Host isolation within the SLA", "Threat removal and release confirmation"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Ransomware Rollback and Forensics",
        description: "Using EDR rollback to reverse unauthorised file encryption and system changes where the platform supports it, and collecting forensic artefacts with Velociraptor to establish scope and root cause.",
        deliverables: ["Rollback of affected files and settings", "Forensic artefact collection and analysis", "Incident report with root cause and actions"],
        iconType: "default",
      },
      { number: "05", title: "Server and Cloud Workload Protection", description: "Extending behavioural detection to Windows and Linux servers, cloud virtual machines and container hosts, with policies tuned for server workloads so protection does not disrupt business applications.", deliverables: ["Server and cloud VM sensor deployment", "Server-specific policy and exclusion baseline", "Linux and container host coverage report"], iconType: "default" },
      { number: "06", title: "Sensor Coverage and Tamper Protection", description: "Finding hosts that are missing an EDR sensor or have stopped reporting, enforcing tamper and uninstall protection, and alerting when an attacker or user tries to disable protection.", deliverables: ["Unprotected and silent host detection", "Tamper and uninstall protection enforcement", "Weekly coverage exceptions list"], iconType: "default" },
    ],
    inclusions: [
      { title: "Detect", description: "Seeing attacker behaviour early.", items: ["Behavioural EDR policy management", "Real-time process and script telemetry", "Detection tuning to your environment", "MITRE ATT&CK mapped detections"] },
      { title: "Investigate", description: "Deciding what is real.", items: ["24/7/365 analyst triage", "Process tree and timeline analysis", "Proactive threat hunting", "Clear verdict and next steps for each case"] },
      { title: "Respond", description: "Stopping the attack.", items: ["Host isolation within the SLA", "Malicious process and file removal", "Ransomware rollback where supported", "Post-incident report and recommendations"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assessment and Scoping", description: "Reviewing your current EDR platform, host coverage, existing policies and escalation needs.", outcome: "Agreed scope, coverage gaps and onboarding plan." },
      { step: "02", title: "Deployment and Tuning", description: "Deploying or taking over sensors, setting policies, agreeing isolation rules and tuning out benign activity.", outcome: "Full host coverage with low-noise detections." },
      { step: "03", title: "Detection and Response", description: "Analysts investigate escalations 24/7, hunt for threats and isolate and remediate compromised hosts.", outcome: "Threats contained before they spread." },
      { step: "04", title: "Reporting and Review", description: "Monthly reporting on detections, incidents and coverage, with tuning and hardening actions agreed.", outcome: "Fewer false positives and a stronger detection baseline." },
      { step: "05", title: "Quarterly Threat Review", description: "Reviewing threat activity relevant to your sector, recent investigations and hunt findings, and agreeing new hunt themes and detection tuning for the next quarter.", outcome: "Hunts and detections focused on the threats most likely to target you." },
      { step: "06", title: "Detection Validation Exercise", description: "Simulating attacker techniques mapped to MITRE ATT&CK on test hosts to confirm that detections fire, escalations reach analysts and isolation works as agreed.", outcome: "Evidence that detection and response work end to end." },
    ],
    techGroups: [
      { groupName: "EDR Platforms", technologies: ["SentinelOne Complete", "CrowdStrike Falcon", "Microsoft Defender for Endpoint"] },
      { groupName: "Forensics and Investigation", technologies: ["Velociraptor", "Wazuh"] },
      { groupName: "Frameworks and Correlation", technologies: ["MITRE ATT&CK", "Microsoft Defender XDR", "Microsoft Sentinel"] },
      { groupName: "Detection Validation and Telemetry", technologies: ["Atomic Red Team", "MITRE Caldera", "Sysmon", "osquery"] },
    ],
    benefits: [
      { metric: "< 15m", label: "Isolation SLA", description: "Contractual target for isolating a compromised host once a critical threat is confirmed.", classification: "contractual" },
      { metric: "24/7/365", label: "Analyst Coverage", description: "Human analysts investigating detections every hour of every day.", classification: "operational" },
      { metric: "Zero", label: "Ransom Paid", description: "Behavioural detection and rollback designed to remove the need to negotiate with attackers.", classification: "operational" },
      { metric: "Tested", label: "Detection Coverage", description: "Detections validated against simulated MITRE ATT&CK techniques rather than assumed to work.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Round-the-clock detection and containment on trading, payments and back-office hosts, with investigation records that support incident reporting and resilience reviews.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Fast isolation of compromised hosts to protect clinical systems and patient data from ransomware, with forensic evidence for data protection breach assessments.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "EDR coverage across engineering workstations and production servers, catching credential theft and supply chain attacks before they reach customer environments.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Manufacturing & Industrial",
      clientProfile: "Representative scenario: a UK precision engineering manufacturer with 450 staff across three sites.",
      challenge: "The manufacturer ran Microsoft Defender for Endpoint, but alerts went to a shared mailbox that nobody checked at weekends, when production systems and file servers were most exposed to ransomware. A share of servers and engineering workstations had no sensor at all.",
      solution: "Devopstrio took over the Defender deployment, closed sensor coverage gaps on servers and workstations and enforced tamper protection. Isolation rules and out-of-hours contacts were agreed with the operations team, and analysts began investigating every escalated detection around the clock, with Velociraptor used for forensic collection on confirmed cases.",
      outcomes: [
        { stat: "< 15 min", label: "Contractual target for isolating a host once a critical threat is confirmed" },
        { stat: "24/7/365", label: "Analyst investigation of escalated EDR detections, including weekends" },
        { stat: "Zero", label: "In-scope hosts left without an EDR sensor after onboarding" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Does MDR replace traditional antivirus?", answer: "Yes. MDR replaces legacy signature-based antivirus with proactive behavioral analysis that stops unknown zero-day malware." },
      { question: "Which EDR platforms do you support?", answer: "We deliver MDR on SentinelOne, CrowdStrike Falcon and Microsoft Defender for Endpoint. If you already hold licences for one of these, we take over and tune your existing deployment rather than asking you to switch." },
      { question: "What happens if a threat is detected out of hours?", answer: "Our analysts work 24/7/365. They investigate the detection, isolate the host within the SLA if the threat is confirmed, and call your named out-of-hours contact. You receive a written summary of what happened and what was done." },
      { question: "Will isolation stop us investigating or fixing the machine?", answer: "No. EDR isolation cuts the host off from the network but keeps the management connection to the EDR platform open, so our analysts can investigate, remove the threat, roll back changes and release the host remotely." },
      { question: "How is MDR different from your Managed Cybersecurity service?", answer: "MDR focuses on host-level detection, isolation and recovery using EDR. Managed Cybersecurity is the wider programme covering SIEM monitoring of identity, email, network and cloud logs, vulnerability triage and incident response. They work together and share the same SOC." },
    ],
    finalCta: {
      heading: "Put Analysts Behind Your EDR",
      description: "We will review your current EDR coverage, policies and alert handling, and show you how 24/7 detection and response would work in your environment. Start with an MDR assessment or a 30-minute call.",
      primaryLabel: "Get an MDR Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Security Analyst",
      secondaryHref: "/request-consultation",
    },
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
    seoTitle: "Cyber Essentials Certification UK | Devopstrio",
    seoDescription:
      "Guaranteed Cyber Essentials and Cyber Essentials Plus certification. Pre-audit gap analysis, automated endpoint hardening, and full remediation support.",
    heroHeadline: "Achieve UK Cyber Essentials & Cyber Essentials Plus Certification",
    heroSubheadline:
      "Win government contracts, reduce cyber insurance premiums, and protect against 80%+ of common attacks with guaranteed accreditation guidance.",
    heroCtas: {
      primary: { label: "Get a Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Compliance Specialist", href: "/request-consultation" },
    },
    claims: [
      { value: "5", label: "NCSC Technical Controls Covered", classification: "operational", disclaimer: "Readiness work covers all five Cyber Essentials control themes: firewalls, secure configuration, security update management, user access control and malware protection.", approved: true },
      { value: "Audit-ready", label: "Evidence Pack", classification: "operational", disclaimer: "Configuration evidence and scope documentation are prepared before the assessment so questionnaire answers can be supported.", approved: true },
      { value: "Annual", label: "Recertification Support", classification: "operational", disclaimer: "Certificates are valid for 12 months; Devopstrio tracks renewal dates and re-checks controls before each recertification.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "All remediation is configured in the client's own Microsoft 365, cloud and firewall environments, and the certificate is issued in the client's name.", approved: true },
    ],
    overviewParagraphs: [
      "Cyber Essentials is the UK government-backed baseline for protecting organisations against common internet-based attacks. It is required for many central government contracts and increasingly asked for in enterprise supply chains and by cyber insurers, but the technical requirements around scope, cloud services, patching timescales and administrative access catch many organisations out.",
      "Devopstrio's Cyber Essentials certification support takes you through the whole process. We define the scope, run a gap analysis against all five technical controls, fix what does not comply, prepare the evidence, and work with an accredited certification body through the self-assessment and, for Cyber Essentials Plus, the independent technical audit. We then keep the controls in place so renewal each year is straightforward.",
    ],
    challenges: [
      "Tenders and supply chain contracts that cannot be bid for without a current Cyber Essentials certificate.",
      "Unclear scope, particularly for cloud services, remote workers and bring-your-own-device use.",
      "Patching, firewall and administrative access requirements that existing configurations do not meet.",
      "Risk of failing the hands-on vulnerability scans and configuration tests required for Cyber Essentials Plus.",
    ],
    solutionHeading: "Certification Without the Guesswork",
    solutionDescription:
      "We find and fix the gaps before an assessor does. Our engineers check your real configuration against each requirement, remediate firewalls, accounts, patching and malware protection in your own environment, and prepare clear evidence for every answer, so the formal assessment confirms what is already in place.",
    differentiatorBullets: [
      "Gap analysis based on your actual configuration, not just a questionnaire walkthrough",
      "Remediation carried out by our engineers rather than handed back as a to-do list",
      "Cyber Essentials Plus technical tests rehearsed before the assessor arrives",
      "Renewal dates tracked and controls re-checked ahead of each annual recertification",
    ],
    capabilities: [
      {
        number: "01",
        title: "Scoping and Gap Analysis",
        description: "Defining the certification scope, including cloud services and remote working, and testing firewalls, secure configuration, user access, malware protection and patch levels against the current requirements.",
        deliverables: ["Agreed certification scope statement", "Control-by-control gap report", "Prioritised remediation plan with owners"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Technical Remediation",
        description: "Fixing non-compliant settings: enforcing MFA on cloud services, separating administrative accounts, removing default passwords and unsupported software, tightening firewall rules and bringing critical and high-risk patches within 14 days.",
        deliverables: ["Firewall and boundary rule review", "MFA and admin account separation", "Patch compliance and unsupported software removal"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Submission and Assessor Liaison",
        description: "Preparing the self-assessment answers and supporting evidence, liaising with an accredited certification body, and rehearsing the Cyber Essentials Plus vulnerability scans and configuration tests.",
        deliverables: ["Completed self-assessment with supporting evidence", "Cyber Essentials Plus test rehearsal", "Assessor liaison through to certificate issue"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Annual Recertification",
        description: "Keeping controls in place between assessments with periodic checks, tracking changes to the requirements and the certificate expiry date, and re-running readiness ahead of each renewal.",
        deliverables: ["Renewal date tracking and reminders", "Pre-renewal control re-check", "Summary of requirement changes affecting you"],
        iconType: "default",
      },
      { number: "05", title: "Device and BYOD Configuration", description: "Bringing laptops, phones and tablets in scope up to the requirements, including personal devices that access organisational data, using Intune compliance policies, device lock, supported operating systems and app protection.", deliverables: ["Device compliance policies for in-scope platforms", "BYOD scope decision and app protection policy", "Device lock and default account settings applied"], iconType: "default" },
      { number: "06", title: "Asset and Software Inventory", description: "Building and maintaining an inventory of in-scope devices, cloud services and installed software, so unsupported software is found and removed and every self-assessment answer reflects the real estate.", deliverables: ["In-scope device and cloud service register", "Installed software and support status report", "Unsupported software removal tracking"], iconType: "default" },
    ],
    inclusions: [
      { title: "Assess", description: "Knowing where you stand.", items: ["Scope definition including cloud services", "Gap analysis across all five controls", "External vulnerability scan", "Prioritised remediation plan"] },
      { title: "Remediate", description: "Closing the gaps.", items: ["Firewall and boundary configuration", "MFA and administrative account controls", "Patching within required timescales", "Malware protection configuration"] },
      { title: "Certify", description: "Getting and keeping the certificate.", items: ["Self-assessment preparation and evidence", "Cyber Essentials Plus test rehearsal", "Certification body liaison", "Annual recertification support"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Scope and Gap Analysis", description: "Agreeing what is in scope and testing your configuration against each Cyber Essentials requirement.", outcome: "Clear scope and a prioritised list of gaps to close." },
      { step: "02", title: "Remediation", description: "Our engineers fix firewall, access, patching, configuration and malware protection gaps in your environment.", outcome: "Controls that meet the requirements before assessment." },
      { step: "03", title: "Assessment", description: "Submitting the self-assessment with evidence and, for Cyber Essentials Plus, supporting the independent technical audit.", outcome: "Certificate issued by an accredited certification body." },
      { step: "04", title: "Maintain and Recertify", description: "Periodic control checks, tracking requirement updates and preparing for renewal each year.", outcome: "Continuous certification without a scramble at renewal." },
      { step: "05", title: "Requirements Update Review", description: "Assessing each published update to the Cyber Essentials requirements and question set, and planning any configuration changes needed before your next assessment.", outcome: "No surprises from requirement changes at renewal time." },
      { step: "06", title: "Progression Planning", description: "Planning the next step beyond your current certificate, such as moving from Cyber Essentials to Cyber Essentials Plus or aligning controls with an ISO 27001 programme.", outcome: "A clear route from baseline certification to stronger assurance." },
    ],
    techGroups: [
      { groupName: "Configuration and Access", technologies: ["Microsoft Intune", "Microsoft Entra ID"] },
      { groupName: "Vulnerability Scanning", technologies: ["Tenable Nessus", "Qualys"] },
      { groupName: "Boundary and Malware Protection", technologies: ["Fortinet", "SentinelOne", "Microsoft Defender Antivirus"] },
      { groupName: "Asset Inventory and Device Enrolment", technologies: ["Lansweeper", "NinjaOne", "Apple Business Manager", "Microsoft Defender Vulnerability Management"] },
    ],
    benefits: [
      { metric: "Eligible", label: "UK Public Tenders", description: "Meet the Cyber Essentials requirement in government and enterprise supply chain contracts.", classification: "operational" },
      { metric: "5", label: "Controls Covered", description: "Firewalls, secure configuration, security updates, user access and malware protection, all checked and remediated.", classification: "operational" },
      { metric: "Annual", label: "Recertification", description: "Renewal tracked and controls re-checked so your certificate never lapses unexpectedly.", classification: "operational" },
      { metric: "Audit-ready", label: "Evidence Pack", description: "Configuration evidence and scope documentation prepared before assessment so every answer can be supported.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "A recognised baseline of technical controls that supports supplier due diligence, cyber insurance applications and wider ISO 27001 programmes.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Certification that many NHS and health sector contracts expect from suppliers, with controls that also support Data Security and Protection Toolkit evidence.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "A fast route to a certificate that public sector and enterprise buyers ask for in procurement, with cloud services and remote engineers properly scoped.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Construction & Real Estate",
      clientProfile: "Representative scenario: a UK construction contractor with 220 staff bidding for public sector framework work.",
      challenge: "A public sector framework required Cyber Essentials Plus, but the contractor's site teams used shared tablets and personal phones for email, some cloud services had no MFA, and older site laptops ran unsupported software. The firm was unsure what had to be in scope.",
      solution: "Devopstrio agreed a scope covering head office, site devices and Microsoft 365, enrolled site tablets in Intune and applied app protection to personal phones. MFA was enforced on all cloud services, unsupported software was removed, and the Cyber Essentials Plus scans and configuration tests were rehearsed before the accredited certification body's audit.",
      outcomes: [
        { stat: "Audit-ready", label: "Evidence pack prepared for every self-assessment answer" },
        { stat: "100%", label: "In-scope cloud services protected by multi-factor authentication" },
        { stat: "Annual", label: "Renewal tracked with controls re-checked before each recertification" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is the difference between Cyber Essentials and Cyber Essentials Plus?", answer: "Cyber Essentials is a verified self-assessment questionnaire. Cyber Essentials Plus involves an independent hands-on technical audit and external vulnerability scan of your systems. We support both." },
      { question: "How long does certification take?", answer: "It depends mainly on how much remediation is needed. Organisations with well-managed systems can often complete Cyber Essentials within a few weeks; where firewall, patching or access changes are needed, the remediation phase sets the timeline. We give you a plan with dates after the gap analysis." },
      { question: "Are cloud services in scope?", answer: "Yes. Cloud services such as Microsoft 365, Google Workspace and your IaaS or PaaS accounts are in scope where they hold or process your data. Multi-factor authentication must be enabled on cloud services, and we check and configure this as part of remediation." },
      { question: "How long is a certificate valid?", answer: "Cyber Essentials and Cyber Essentials Plus certificates are valid for 12 months. To stay certified you need to recertify each year, and we track your renewal date and re-check controls beforehand." },
      { question: "Do we need Cyber Essentials before Cyber Essentials Plus?", answer: "Yes. Cyber Essentials Plus builds on the self-assessment, and the Plus audit must be completed within three months of achieving Cyber Essentials. We usually plan both together so the technical audit follows straight after." },
    ],
    finalCta: {
      heading: "Get Ready for Cyber Essentials",
      description: "We will scope your environment, test it against all five technical controls and show you exactly what needs fixing before assessment. Start with a readiness assessment or a 30-minute call.",
      primaryLabel: "Get a Readiness Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Compliance Specialist",
      secondaryHref: "/request-consultation",
    },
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
    seoTitle: "Vulnerability Management Services UK | Devopstrio",
    seoDescription:
      "Continuous vulnerability scanning, risk prioritization, and automated remediation. Tenable, Qualys, and Microsoft Defender management with monthly audits.",
    heroHeadline: "Continuous Vulnerability Management & Threat Triage",
    heroSubheadline:
      "Find and fix security weaknesses before malicious actors exploit them. Automated continuous scanning paired with human remediation engineering.",
    heroCtas: {
      primary: { label: "Get a Vulnerability Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Security Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 24h", label: "Critical CVE Patching", classification: "contractual", disclaimer: "Target for testing and deploying vendor patches for critical, actively exploited vulnerabilities on in-scope systems, subject to patch availability and agreed change windows.", approved: true },
      { value: "Continuous", label: "Perimeter Visibility", classification: "operational", disclaimer: "External attack surface scans run on a recurring schedule agreed at onboarding, with ad hoc scans after significant changes.", approved: true },
      { value: "24/7/365", label: "Exposure Monitoring", classification: "operational", disclaimer: "Scanner and agent telemetry is monitored around the clock; remediation work follows agreed change windows.", approved: true },
      { value: "Monthly", label: "Risk Posture Reporting", classification: "operational", disclaimer: "Executive and technical vulnerability reports issued each month as standard; frequency can be increased by agreement.", approved: true },
    ],
    overviewParagraphs: [
      "Thousands of new CVEs are published every month, and most organisations cannot patch them all at once. Without a clear view of which systems are exposed and which weaknesses are actually being exploited, internal teams end up working through long scanner reports in CVSS order, fixing low-risk issues while internet-facing services with known exploits stay open.",
      "Devopstrio's vulnerability management service runs the full cycle for you: asset discovery, continuous external and authenticated internal scanning, risk-based prioritisation using exploit intelligence such as the CISA Known Exploited Vulnerabilities catalogue and EPSS, patch or mitigation deployment through your change process, and rescanning to confirm each fix. You get a short, ranked remediation list and evidence that the work was done.",
    ],
    challenges: [
      "Scanner output measured in thousands of findings, with no agreed way to decide what to fix first.",
      "Internet-facing services, open ports and expired TLS certificates that nobody knows are exposed.",
      "Critical patches delayed for weeks because testing, approval and deployment are not owned by anyone.",
      "No evidence trail showing auditors, insurers or customers that vulnerabilities are found and closed on time.",
    ],
    solutionHeading: "Risk-Based Remediation, Not Just Scan Reports",
    solutionDescription:
      "We prioritise each finding by exploitability, asset exposure and business criticality, then do the remediation work: testing and deploying patches, applying configuration mitigations where no patch exists, and rescanning to verify closure. Exceptions are recorded with an owner and a review date.",
    differentiatorBullets: [
      "Prioritisation driven by known exploitation and EPSS likelihood, not CVSS score alone",
      "Authenticated internal scanning and agents for accurate results, alongside external perimeter scans",
      "Remediation delivered through your change control, with verification rescans for every fix",
      "Risk acceptances and exceptions tracked with named owners and expiry dates",
    ],
    capabilities: [
      {
        number: "01",
        title: "External Attack Surface Scanning",
        description: "Discovering and scanning public IP ranges, domains and cloud-hosted services for exposed ports, outdated software, weak TLS configuration and expiring certificates.",
        deliverables: ["External asset inventory with ownership", "Exposed service and open port report", "TLS certificate and cipher configuration findings"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Internal Vulnerability Scanning",
        description: "Credentialed network scans and lightweight agents across Windows and Linux servers and managed endpoints, covering missing patches, insecure configuration and unsupported software.",
        deliverables: ["Authenticated scan coverage report", "Unsupported and end-of-life software list", "Configuration weakness findings mapped to CIS Benchmarks"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Risk-Based Prioritisation",
        description: "Scoring findings using CVSS, EPSS and the CISA Known Exploited Vulnerabilities catalogue, combined with asset criticality and exposure, to produce a short, ranked remediation list.",
        deliverables: ["Ranked remediation backlog per asset group", "Known-exploited vulnerability watch list", "Risk acceptance and exception register"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Patch Deployment and Verification",
        description: "Testing vendor patches, scheduling out-of-hours deployment, applying compensating controls where no patch exists, and rescanning to confirm the vulnerability is closed.",
        deliverables: ["Patch test and deployment schedule", "Compensating control records for unpatched issues", "Verification rescan evidence per fix"],
        iconType: "default",
      },
      { number: "05", title: "Cloud and Container Vulnerability Scanning", description: "Agentless scanning of Azure, AWS and Google Cloud virtual machines, plus scanning of container images in registries and running Kubernetes workloads for vulnerable packages and base images.", deliverables: ["Cloud workload vulnerability coverage report", "Container image and registry scan findings", "Base image update recommendations per application"], iconType: "default" },
      { number: "06", title: "Web Application Vulnerability Scanning", description: "Authenticated dynamic scanning of customer-facing web applications and APIs for injection flaws, broken access control and insecure configuration, with findings routed to the owning development team.", deliverables: ["Scheduled authenticated web application scans", "API and web finding reports mapped to the OWASP Top Ten", "Developer remediation tickets with retest confirmation"], iconType: "default" },
    ],
    inclusions: [
      { title: "Discover", description: "Knowing what you have and what is exposed.", items: ["External and internal asset discovery", "Scanner and agent deployment", "Asset criticality and ownership tagging", "Baseline vulnerability assessment"] },
      { title: "Prioritise", description: "Deciding what to fix first.", items: ["Exploit intelligence enrichment (KEV, EPSS)", "Ranked remediation backlog", "Remediation target times by severity", "Exception and risk acceptance tracking"] },
      { title: "Remediate", description: "Closing the gaps and proving it.", items: ["Patch testing and out-of-hours deployment", "Configuration mitigations and hardening", "Verification rescans", "Monthly executive and technical reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Asset Discovery and Baseline", description: "Mapping external and internal assets, deploying scanners and agents, and running a first full assessment.", outcome: "Complete asset inventory and a measured vulnerability baseline." },
      { step: "02", title: "Prioritisation", description: "Enriching findings with exploit intelligence and asset criticality, and agreeing remediation targets with your team.", outcome: "A ranked, agreed remediation backlog." },
      { step: "03", title: "Remediation", description: "Testing and deploying patches, applying mitigations and hardening configuration through your change process.", outcome: "Highest-risk exposures closed first." },
      { step: "04", title: "Verification and Reporting", description: "Rescanning to confirm fixes, tracking exceptions and reporting trends each month.", outcome: "Evidence of closure and a falling risk score over time." },
      { step: "05", title: "Quarterly Risk Review", description: "Reviewing remediation performance against agreed targets, revisiting open risk acceptances and exceptions, and adjusting scan scope as new systems and cloud services come online.", outcome: "An up-to-date exception register and scan scope that matches the estate." },
      { step: "06", title: "Annual Programme Roadmap", description: "Assessing recurring root causes such as unsupported software or slow patch cycles, and agreeing the improvements, upgrades and tooling changes for the year ahead.", outcome: "A board-ready vulnerability management roadmap." },
    ],
    techGroups: [
      { groupName: "Vulnerability Scanning", technologies: ["Tenable Nessus", "Tenable Vulnerability Management", "Qualys VMDR", "Microsoft Defender Vulnerability Management"] },
      { groupName: "Patch Deployment", technologies: ["NinjaOne", "Automox", "Azure Update Manager", "Ansible"] },
      { groupName: "Prioritisation and Intelligence", technologies: ["CVSS v3.1 and v4.0", "EPSS", "CISA KEV Catalogue", "CIS Benchmarks"] },
      { groupName: "Cloud, Container and Web Application Scanning", technologies: ["Microsoft Defender for Cloud", "Amazon Inspector", "Trivy", "Tenable Web App Scanning", "Burp Suite Enterprise Edition"] },
    ],
    benefits: [
      { metric: "< 24h", label: "Critical CVE Patching", description: "Critical, actively exploited vulnerabilities patched or mitigated within a day of patch availability.", classification: "contractual" },
      { metric: "Continuous", label: "Perimeter Visibility", description: "Recurring external scans so exposed services and expiring certificates are found quickly.", classification: "operational" },
      { metric: "Audit-ready", label: "Remediation Evidence", description: "Scan history, fix verification and exceptions recorded for auditors, insurers and customers.", classification: "operational" },
      { metric: "Monthly", label: "Risk Trend Reporting", description: "A short monthly report showing open exposures, fixes verified and how your risk score is moving.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Vulnerability remediation with documented target times and exception records that support operational resilience, penetration test follow-up and regulator questions.", complianceTags: ["FCA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Continuous scanning of clinical and research systems, with careful scheduling around services that cannot be interrupted and evidence for Data Security and Protection Toolkit submissions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Exposure management for internet-facing platforms and cloud workloads, with remediation evidence ready for customer security questionnaires and SOC 2 audits.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Legal & Professional Services",
      clientProfile: "Representative scenario: a UK law firm with 400 staff across three offices and a growing Azure footprint.",
      challenge: "The firm's IT team received a quarterly scanner export running to hundreds of pages and worked through it in CVSS order. Internet-facing remote access gateways with actively exploited vulnerabilities stayed unpatched for weeks, and client security questionnaires asked for remediation evidence the firm could not produce.",
      solution: "Devopstrio deployed authenticated internal scanning and continuous external attack surface scanning, then ranked findings using the CISA Known Exploited Vulnerabilities catalogue, EPSS and asset criticality. Patches and compensating controls were deployed through the firm's change process, with every fix confirmed by a rescan and recorded for audit.",
      outcomes: [
        { stat: "100%", label: "Known-exploited vulnerabilities on internet-facing systems tracked to verified closure" },
        { stat: "Audit-ready", label: "Remediation evidence available for client security questionnaires and insurers" },
        { stat: "Monthly", label: "Ranked remediation list replacing long scanner exports" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Will vulnerability scanning impact our system performance?", answer: "No. Scans are scheduled during off-peak hours and throttled to ensure zero latency impact on live production workloads." },
      { question: "How do you decide which vulnerabilities to fix first?", answer: "We combine the CVSS score with evidence of real-world exploitation from the CISA Known Exploited Vulnerabilities catalogue, EPSS likelihood, whether the asset is internet-facing and how critical it is to the business. That usually reduces thousands of findings to a short list that genuinely needs urgent action." },
      { question: "Is vulnerability management the same as penetration testing?", answer: "No. Vulnerability management is continuous, automated scanning and remediation of known weaknesses. Penetration testing is a point-in-time, manual exercise where testers try to exploit your systems. The two complement each other: we can also track and remediate findings from your penetration test reports." },
      { question: "What happens when a vulnerability cannot be patched?", answer: "Where no patch exists or a system cannot be updated, we apply compensating controls such as configuration changes, service restrictions or network segmentation, and record a time-limited exception with a named owner so the risk is reviewed rather than forgotten." },
    ],
    finalCta: {
      heading: "Find Out What Is Exposed Before Attackers Do",
      description: "Start with a vulnerability assessment of your external perimeter and core servers, and get a ranked list of what to fix first. Or book a 30-minute call with a security engineer.",
      primaryLabel: "Get a Vulnerability Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Security Engineer",
      secondaryHref: "/request-consultation",
    },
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
    seoTitle: "Server Management Services UK | Linux & Windows | Devopstrio",
    seoDescription:
      "Proactive Linux and Windows server management. OS hardening, automated patching, capacity monitoring, backups, and 24/7 alerting for cloud and on-premise servers.",
    heroHeadline: "Enterprise Linux & Windows Server Management",
    heroSubheadline:
      "Keep your server fleet running at peak efficiency, fully patched, and protected against outages with round-the-clock systems administration.",
    heroCtas: {
      primary: { label: "Get a Server Health Check", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Systems Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 incidents on in-scope servers, measured from alert or ticket creation.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Availability target for in-scope servers deployed with the agreed redundancy design; excludes planned maintenance and third-party outages.", approved: true },
      { value: "24/7/365", label: "Monitoring and Alerting", classification: "operational", disclaimer: "Server telemetry is monitored continuously by the Devopstrio operations team.", approved: true },
      { value: "100%", label: "Client Infrastructure Sovereignty", classification: "operational", disclaimer: "Servers, hypervisors, cloud subscriptions and configuration code remain owned by and accessible to the client.", approved: true },
    ],
    overviewParagraphs: [
      "Servers rarely fail without warning. Disks fill up, memory leaks build, certificates expire and security updates pile up until a reboot breaks something or an attacker finds the gap. In many organisations the warning signs are there in the logs, but nobody is watching them out of hours and patching happens when someone finds time.",
      "Devopstrio's server management service takes day-to-day ownership of your Windows Server and Linux estate, whether it runs on VMware, Hyper-V, physical hardware or as virtual machines in Azure, AWS or Google Cloud. We monitor around the clock, patch on an agreed schedule, harden builds to CIS Benchmarks, manage configuration as code with Ansible, plan capacity ahead of demand and keep backups verified, with a sub-15-minute response to P1 incidents.",
    ],
    challenges: [
      "Unplanned outages caused by full disks, exhausted memory or failed services that went unnoticed overnight.",
      "Operating system patches months behind because nobody owns testing, scheduling and rollback.",
      "Servers built by hand over many years, each configured slightly differently and impossible to rebuild consistently.",
      "End-of-life operating systems such as older Windows Server and Linux releases still running production workloads.",
    ],
    solutionHeading: "Servers Run as a Managed, Codified Fleet",
    solutionDescription:
      "We bring every server under monitoring, a standard patch cycle and configuration management, so each one is built, hardened and maintained the same way. Problems are caught from telemetry before users notice, and changes are made through your change process with a tested rollback.",
    differentiatorBullets: [
      "Configuration managed as code with Ansible, so builds are repeatable and drift is detected",
      "Patch rings with pre-production testing and rollback plans before production goes live",
      "One team for on-premise, VMware, Hyper-V and cloud virtual machines",
      "Capacity forecasting from real utilisation trends, not guesswork",
    ],
    capabilities: [
      {
        number: "01",
        title: "Monitoring and Incident Response",
        description: "Continuous monitoring of CPU, memory, disk, services, event logs and hardware health, with alerts triaged by engineers and P1 incidents answered within 15 minutes.",
        deliverables: ["Monitoring baseline and alert thresholds per server role", "Incident runbooks for common failure modes", "Monthly availability and incident report"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Patching and Hardening",
        description: "Scheduled operating system and package updates in test-first patch rings, kernel live patching where supported, and CIS Benchmark hardening of Windows Server and Linux builds.",
        deliverables: ["Patch ring schedule and maintenance windows", "CIS Benchmark compliance report", "Patch compliance dashboard per server group"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Configuration and Lifecycle Management",
        description: "Standard server builds and configuration defined in Ansible, drift detection, certificate renewal tracking and planned upgrades away from end-of-life operating systems.",
        deliverables: ["Codified server build playbooks", "Configuration drift reports", "End-of-life operating system upgrade plan"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Capacity, Storage and Backup",
        description: "Forecasting disk, memory and compute growth, cleaning up logs and temporary files, expanding storage ahead of exhaustion, and verifying server backups with routine test restores.",
        deliverables: ["Quarterly capacity forecast", "Storage expansion and clean-up log", "Backup verification and test restore records"],
        iconType: "default",
      },
      { number: "05", title: "Core Server Roles and Directory Services", description: "Operating Active Directory domain controllers, DNS, DHCP, file and print servers and certificate services, including replication health checks, Group Policy changes and functional level upgrades.", deliverables: ["Domain controller and replication health reports", "Group Policy change records", "File server permission and share documentation"], iconType: "default" },
      { number: "06", title: "Privileged Access and Server Administration", description: "Controlling who can administer servers, with Windows LAPS for local administrator passwords, just-in-time access through Azure Bastion or jump hosts, SSH key management and logged administrative sessions.", deliverables: ["Server administrator access review", "Windows LAPS and SSH key management configuration", "Administrative session and change audit trail"], iconType: "default" },
    ],
    inclusions: [
      { title: "Monitor", description: "Watching the fleet around the clock.", items: ["24/7 telemetry and alerting", "Hardware and hypervisor health checks", "Engineer triage of every alert", "P1 response within 15 minutes"] },
      { title: "Maintain", description: "Keeping servers patched and consistent.", items: ["Scheduled patching in test-first rings", "CIS Benchmark hardening", "Ansible configuration management", "Certificate and licence renewal tracking"] },
      { title: "Plan", description: "Staying ahead of capacity and lifecycle.", items: ["Capacity forecasting and storage expansion", "Backup verification and test restores", "End-of-life upgrade planning", "Monthly service and availability reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery and Onboarding", description: "Inventorying servers, roles, dependencies and current patch levels, and deploying monitoring agents.", outcome: "Full server inventory and monitoring in place." },
      { step: "02", title: "Baseline and Hardening", description: "Bringing servers up to date, applying CIS Benchmark hardening and capturing configuration in Ansible.", outcome: "A patched, hardened and documented fleet." },
      { step: "03", title: "Steady-State Operations", description: "Running monitoring, incident response, patch cycles and backup checks under agreed SLAs.", outcome: "Stable servers with incidents caught early." },
      { step: "04", title: "Review and Improve", description: "Reviewing incidents, capacity trends and lifecycle risks each month and planning upgrades.", outcome: "Fewer repeat incidents and no surprise end-of-life risk." },
      { step: "05", title: "Quarterly Service Review", description: "Reviewing availability, patch compliance, capacity forecasts and access reviews with your stakeholders, and agreeing changes to maintenance windows and monitoring thresholds.", outcome: "Service performance agreed and next quarter's priorities set." },
      { step: "06", title: "Annual Lifecycle Roadmap", description: "Planning hardware refresh, operating system upgrades, consolidation and the move of suitable workloads between on-premises and cloud for the coming year.", outcome: "A costed server lifecycle roadmap with no unplanned end-of-life risk." },
    ],
    techGroups: [
      { groupName: "Operating Systems", technologies: ["Windows Server", "Red Hat Enterprise Linux", "Ubuntu", "Debian"] },
      { groupName: "Virtualisation and Cloud", technologies: ["VMware ESXi", "Hyper-V", "Azure Virtual Machines", "Amazon EC2", "Google Compute Engine"] },
      { groupName: "Automation and Monitoring", technologies: ["Ansible", "Azure Update Manager", "Azure Monitor", "Prometheus", "Grafana"] },
      { groupName: "Directory and Privileged Access", technologies: ["Active Directory Domain Services", "Windows LAPS", "Microsoft Entra ID", "Azure Bastion", "Group Policy Management"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Server Availability", description: "Target availability for in-scope servers built with the agreed redundancy design.", classification: "contractual" },
      { metric: "< 15 min", label: "P1 Response", description: "Engineers respond to Priority 1 server incidents within 15 minutes, day or night.", classification: "contractual" },
      { metric: "24/7/365", label: "Fleet Monitoring", description: "Disk, memory, service and hardware alerts watched and triaged continuously.", classification: "operational" },
      { metric: "Audit-ready", label: "Patch and Change Records", description: "Every patch cycle, configuration change and administrator session recorded for auditors and insurers.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Controlled patching, hardened builds and documented change records for servers supporting trading, payments and customer platforms, ready for operational resilience reviews.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Reliable operation of servers hosting clinical applications and research workloads, with maintenance scheduled around care delivery and evidence for data security assessments.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Codified, repeatable Linux and Windows server builds across cloud and data centre, keeping production platforms patched without slowing engineering teams down.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Manufacturing & Industrial",
      clientProfile: "Representative scenario: a UK manufacturer with 600 staff, two factory sites and a mixed Windows Server and Linux estate on VMware.",
      challenge: "Servers supporting production scheduling and the ERP system were patched only when someone found time, and several still ran an unsupported Windows Server version. Disk space alerts went unseen overnight, and a full log volume had already stopped a production line for a shift.",
      solution: "Devopstrio deployed 24/7 monitoring with engineer-triaged alerts, introduced test-first patch rings aligned to production downtime windows and captured server builds in Ansible. An upgrade plan moved the remaining unsupported servers to a current Windows Server release, with backups verified by test restores before each change.",
      outcomes: [
        { stat: "< 15 min", label: "Engineer response to P1 server incidents, including overnight shifts" },
        { stat: "Zero", label: "Unsupported server operating systems left in production after the upgrade plan" },
        { stat: "24/7/365", label: "Disk, service and hardware alerts watched and triaged" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Do you manage both cloud virtual machines and on-premise hardware?", answer: "Yes. We manage servers hosted in AWS, Azure, Google Cloud, private data centers, and on-premise server rooms." },
      { question: "How do you patch without breaking applications?", answer: "We use patch rings: updates go to test and lower-risk servers first, then to production in agreed maintenance windows once they have been validated. Every production change has a rollback plan, such as a pre-patch snapshot, and we check application health after each cycle." },
      { question: "Can you help with servers running end-of-life operating systems?", answer: "Yes. We identify every server on an unsupported or soon-to-expire operating system, assess the applications running on it and plan an in-place upgrade, rebuild or migration. Where a server cannot be upgraded straight away, we apply compensating controls such as network isolation until it can." },
      { question: "Will we still have administrative access to our servers?", answer: "Yes. The servers, hypervisors, cloud subscriptions and Ansible code remain yours. We work through named, audited administrative accounts, and your team keeps full access throughout and after the engagement." },
    ],
    finalCta: {
      heading: "Put Your Server Fleet on a Steady Footing",
      description: "Start with a server health check covering patch levels, capacity, hardening and end-of-life risk across your estate. Or book a 30-minute call with a systems engineer.",
      primaryLabel: "Get a Server Health Check",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Systems Engineer",
      secondaryHref: "/request-consultation",
    },
  },
  {
    id: "managed-infrastructure-services",
    slug: "managed-infrastructure-services",
    title: "Managed Infrastructure Services",
    category: "infrastructure",
    badge: "End-to-End Infrastructure Operations",
    iconName: "Layers",
    shortDescription:
      "One managed service for your whole IT infrastructure: servers, storage, networks, firewalls, virtualisation, data centre, hybrid cloud, backup, monitoring and patching under one SLA.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "Managed Infrastructure Services UK | Devopstrio",
    seoDescription:
      "Managed infrastructure services for UK organisations. Servers, storage, networks, VMware and Hyper-V, data centre, hybrid cloud and backup under one SLA.",
    heroHeadline: "Managed Infrastructure Services Under One SLA",
    heroSubheadline:
      "Our engineers run your servers, storage, networks, firewalls, virtualisation, data centre and hybrid cloud as one estate: monitored around the clock, patched on schedule, backed up and changed under control.",
    heroCtas: {
      primary: { label: "Get an Infrastructure Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an Infrastructure Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 incidents on in-scope infrastructure, measured from alert or ticket creation.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Availability target for in-scope services deployed with the agreed redundancy design; excludes planned maintenance, carrier outages and third-party failures outside the design.", approved: true },
      { value: "24/7/365", label: "Infrastructure Monitoring", classification: "operational", disclaimer: "Servers, storage, network devices, hypervisors and cloud resources in scope are monitored continuously by the Devopstrio operations team.", approved: true },
      { value: "100%", label: "Client Infrastructure Sovereignty", classification: "operational", disclaimer: "Hardware, hypervisors, licences, cloud subscriptions, configuration code and administrative credentials remain owned by and accessible to the client.", approved: true },
    ],
    overviewParagraphs: [
      "Most organisations run infrastructure that has grown in layers: a server room or colocation rack, a VMware or Hyper-V cluster, a storage array, firewalls and switches at each office, a growing footprint in Azure or AWS, and backups that span all of it. Each layer often has its own supplier, its own contract and its own support desk, so when something breaks the first hour is spent working out whose problem it is.",
      "Devopstrio's managed infrastructure service brings the whole estate under one team, one service desk and one SLA. We monitor, patch, back up and operate servers, storage, networks, firewalls, virtualisation, data centre and hybrid cloud together, with a single configuration record and a single change process. Where you need depth in one area, the same engineers draw on our specialist server management, network management, managed hosting, backup and cloud infrastructure services, so you get specialist skills without managing several suppliers.",
    ],
    challenges: [
      "Several infrastructure suppliers with separate contracts and SLAs, and incidents that bounce between them while the business waits.",
      "No single, current view of what servers, storage, network devices and cloud resources exist, how they connect and which are out of support.",
      "Patching, firmware and hypervisor upgrades that fall behind because nobody owns testing, scheduling and rollback across the estate.",
      "On-premises, colocation and cloud environments run as separate worlds, with different monitoring, different backup tools and no shared change control.",
    ],
    solutionHeading: "One Team Accountable for the Whole Estate",
    solutionDescription:
      "We take operational ownership of your infrastructure from the data centre floor to the cloud, with one service desk, one monitoring platform, one configuration record and one SLA. You stop coordinating suppliers and get a single team that answers for availability, security and change.",
    differentiatorBullets: [
      "A single SLA and service desk covering servers, storage, networks, firewalls, virtualisation, data centre and cloud",
      "One monitoring platform and configuration record across on-premises, colocation and Azure, AWS or Google Cloud",
      "Specialist engineers for each layer, coordinated by one service delivery manager rather than separate suppliers",
      "Configuration managed as code with Ansible and Terraform, documented and handed to you, with no proprietary lock-in",
    ],
    capabilities: [
      {
        number: "01",
        title: "Compute, Storage and Virtualisation",
        description: "Operating Windows Server and Linux servers, VMware vSphere and Microsoft Hyper-V clusters and SAN, NAS and hyperconverged storage, including capacity, firmware, host upgrades and hardware lifecycle.",
        deliverables: ["Server, hypervisor and storage operations runbooks", "Capacity and performance reports per cluster", "Hardware and software end-of-support register"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Network, Firewall and Connectivity",
        description: "Managing LAN, Wi-Fi, SD-WAN, site-to-site and remote access VPNs, firewalls and the links between offices, data centres and cloud, with policy reviews and firmware kept current.",
        deliverables: ["Network topology and firewall rule documentation", "Scheduled firewall policy review", "WAN, VPN and cloud connectivity monitoring"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Data Centre, Colocation and Hybrid Cloud",
        description: "Running infrastructure in your server rooms, colocation racks and private cloud alongside Azure, AWS and Google Cloud, including hybrid connectivity, identity integration and workload placement decisions.",
        deliverables: ["Hybrid estate architecture and dependency map", "Workload placement review for on-premises and cloud", "Colocation and remote hands coordination"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Monitoring, Patching, Backup and Change",
        description: "24/7 monitoring and alerting, scheduled operating system, hypervisor and firmware patching, backup oversight with restore testing, and a controlled change process across every layer of the estate.",
        deliverables: ["Unified monitoring dashboards and alert routing", "Patch compliance report and maintenance calendar", "Backup success and restore test records"],
        iconType: "default",
      },
      { number: "05", title: "Core Infrastructure Services and Identity", description: "Operating the shared services every layer depends on: Active Directory, DNS, DHCP, NTP, certificate services and the synchronisation of on-premises identity to Microsoft Entra ID.", deliverables: ["Directory and core service health reports", "Certificate inventory with renewal tracking", "Hybrid identity synchronisation monitoring"], iconType: "default" },
      { number: "06", title: "Configuration Records and Asset Management", description: "Maintaining a single configuration management database covering hardware, software, licences, warranties, contracts and dependencies, so incidents and changes are assessed against an accurate picture of the estate.", deliverables: ["Single CMDB for on-premises and cloud assets", "Warranty, support contract and licence register", "Service dependency maps for change impact assessment"], iconType: "default" },
    ],
    inclusions: [
      { title: "Operate", description: "Running the estate every day.", items: ["24/7 monitoring of servers, storage, network and cloud", "Incident response under one P1 SLA", "Scheduled patching for operating systems, hypervisors and firmware", "Backup monitoring and failed job remediation"] },
      { title: "Govern", description: "Keeping the estate controlled and documented.", items: ["Single configuration record and asset register", "Change management with rollback plans", "Firewall rule and access reviews", "End-of-support and hardware lifecycle tracking"] },
      { title: "Improve", description: "Moving the estate forward.", items: ["Monthly service reviews with availability and capacity reporting", "Infrastructure roadmap and refresh planning", "Consolidation and hybrid cloud placement recommendations", "Restore and failover testing against agreed recovery targets"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery and Assessment", description: "Inventorying servers, storage, network devices, hypervisors and cloud resources, mapping dependencies and reviewing support status, security posture and backup coverage.", outcome: "A complete estate inventory and a prioritised risk register." },
      { step: "02", title: "Onboarding and Stabilisation", description: "Deploying monitoring and patching tooling, documenting configuration, fixing urgent risks such as failed backups or unsupported firmware, and agreeing runbooks and escalation paths.", outcome: "A monitored, documented estate ready for steady-state operation." },
      { step: "03", title: "Steady-State Operations", description: "Running monitoring, incident response, patching, backup and change across every layer under one SLA, with a named service delivery manager.", outcome: "Consistent availability, patch compliance and audit-ready change records." },
      { step: "04", title: "Review and Improvement", description: "Monthly reviews of incidents, capacity and lifecycle, and a rolling infrastructure roadmap covering refresh, consolidation and cloud placement.", outcome: "An estate that improves over time rather than accumulating risk." },
      { step: "05", title: "Quarterly Service Review", description: "Reviewing SLA performance, change success, capacity trends and supplier contracts across the estate with your stakeholders, and agreeing priorities for the next quarter.", outcome: "One agreed view of service performance across every layer." },
      { step: "06", title: "Annual Estate Planning", description: "Planning hardware refresh, contract renewals, consolidation of sites and suppliers, and cloud placement decisions for the year ahead, informed by the configuration records.", outcome: "A costed annual infrastructure plan agreed with the business." },
    ],
    techGroups: [
      { groupName: "Compute, Virtualisation and Storage", technologies: ["Windows Server", "Red Hat Enterprise Linux and Ubuntu", "VMware vSphere", "Microsoft Hyper-V", "Nutanix AHV", "Dell PowerStore and NetApp ONTAP"] },
      { groupName: "Network and Security", technologies: ["Fortinet FortiGate", "Palo Alto Networks", "Cisco Meraki", "Cisco Catalyst", "HPE Aruba", "SD-WAN and IPsec VPN"] },
      { groupName: "Cloud, Monitoring and Automation", technologies: ["Azure Arc", "AWS Systems Manager", "Veeam Backup and Replication", "Zabbix and Grafana", "Ansible", "Terraform"] },
      { groupName: "Service Management and CMDB", technologies: ["ServiceNow", "Jira Service Management", "Lansweeper", "NetBox"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response SLA", description: "One contractual response time for critical incidents across every layer of the estate.", classification: "contractual" },
      { metric: "24/7/365", label: "Monitoring Coverage", description: "Servers, storage, networks and cloud resources watched continuously by one operations team.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Your hardware, licences, subscriptions and configuration code stay yours, fully documented.", classification: "operational" },
      { metric: "Single SLA", label: "One Accountable Team", description: "One service desk and one escalation path for servers, storage, networks and cloud, with no supplier finger-pointing.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Infrastructure run with documented change control, tested recovery and clear supplier accountability, supporting operational resilience obligations for important business services.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Clinical and research systems spread across on-premises servers, storage and cloud, kept patched, backed up and monitored, with data held in approved UK locations.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Hybrid estates where production runs in the cloud but build systems, test labs and office networks stay on premises, operated as one environment under one SLA.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Logistics & Supply Chain",
      clientProfile: "Representative scenario: a UK logistics operator with 800 staff, a colocation rack, five distribution centres and workloads in Azure.",
      challenge: "Servers, storage, warehouse networks and Azure were each supported by a different supplier, and a firewall failure at a distribution centre took hours to diagnose while suppliers disputed ownership. Nobody held a complete record of assets, warranties or dependencies.",
      solution: "Devopstrio brought servers, the Hyper-V cluster, storage, site firewalls, SD-WAN and Azure resources under one service desk, one monitoring platform and one change process. A single CMDB recorded every asset, contract and dependency, and failed backups and unsupported firmware were fixed during onboarding.",
      outcomes: [
        { stat: "< 15 min", label: "Response to P1 incidents across every layer under one SLA" },
        { stat: "24/7/365", label: "Monitoring of servers, storage, site networks and cloud resources" },
        { stat: "Zero", label: "Supplier hand-offs needed to diagnose a cross-layer incident" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What do managed infrastructure services cover?", answer: "Everything your applications run on: physical and virtual servers, storage, VMware or Hyper-V clusters, LAN, Wi-Fi, WAN and firewalls, server rooms and colocation, and the infrastructure layer of Azure, AWS or Google Cloud. We monitor, patch, back up and change it all under one SLA and one service desk. End-user devices and day-to-day user support sit with our Managed IT Services." },
      { question: "How does this differ from your server management or network management services?", answer: "Those services cover one layer in depth. Managed infrastructure services is the umbrella: one contract and one accountable team for the whole estate, drawing on the same specialist server, network, hosting, backup and cloud engineers. If you only need one layer managed, the specialist service is usually the better fit." },
      { question: "Can you manage infrastructure in our own server room or a third-party data centre?", answer: "Yes. We manage infrastructure wherever it sits: your own premises, a colocation provider you already use, or our managed hosting facilities. We coordinate remote hands and hardware engineers on site and keep the same monitoring, patching and change process across every location." },
      { question: "Do we have to replace our existing hardware or tools?", answer: "No. We take on the estate as it is, document it and fix urgent risks first. Where hardware or software is out of support we raise it on the lifecycle register and plan replacement with you, rather than requiring a refresh before we start." },
      { question: "Can we keep some infrastructure in-house?", answer: "Yes. Many clients keep ownership of certain systems or sites. We agree a responsibility matrix covering who monitors, patches and changes each component, and work alongside your team with shared tickets and documentation." },
    ],
    finalCta: {
      heading: "Bring Your Whole Infrastructure Under One SLA",
      description: "Tell us what you run and where. We will map your servers, storage, networks and cloud, identify the risks and show how a single managed service would operate it. Start with an infrastructure assessment or a 30-minute call.",
      primaryLabel: "Get an Infrastructure Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an Infrastructure Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Multiple infrastructure suppliers with separate SLAs and unclear accountability.",
      "No single, current view of the infrastructure estate.",
      "Patching, firmware and hypervisor upgrades falling behind.",
      "On-premises and cloud environments run with different tools and processes.",
    ],
    devopstrioSolution:
      "End-to-end managed infrastructure services covering servers, storage, networks, firewalls, VMware and Hyper-V virtualisation, data centre and colocation, hybrid cloud, backup, monitoring and patching, operated by one team under one SLA.",
    scopeOfServices: [
      { title: "Server and Storage Operations", description: "Windows Server, Linux, SAN, NAS and hyperconverged storage, with capacity and lifecycle management." },
      { title: "Virtualisation Management", description: "VMware vSphere and Microsoft Hyper-V cluster operations, upgrades and host patching." },
      { title: "Network and Firewall Management", description: "LAN, Wi-Fi, SD-WAN, VPN and firewall policy operated and monitored." },
      { title: "Data Centre and Colocation", description: "Server rooms, colocation racks and remote hands coordination." },
      { title: "Hybrid Cloud Operations", description: "Infrastructure in Azure, AWS and Google Cloud run alongside on-premises systems." },
      { title: "Monitoring, Patching and Backup", description: "24/7 monitoring, scheduled patching and backup oversight with restore testing." },
    ],
    keyCapabilities: ["Server, Storage and Virtualisation Operations", "Network and Firewall Management", "Data Centre and Hybrid Cloud", "Monitoring, Patching and Backup"],
    technologies: ["Windows Server", "Linux", "VMware vSphere", "Microsoft Hyper-V", "Fortinet FortiGate", "Cisco Meraki", "Azure Arc", "Veeam", "Ansible", "Terraform"],
    businessBenefits: [
      { metric: "< 15 min", label: "P1 Response SLA", description: "One contractual response time across the whole estate." },
      { metric: "24/7/365", label: "Monitoring Coverage", description: "Continuous monitoring by one operations team." },
      { metric: "Zero", label: "Vendor Lock-in", description: "Your hardware, licences and configuration code stay yours." },
    ],
    relatedServices: ["server-management", "network-management", "managed-hosting"],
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
    seoTitle: "Network Management Services UK | SD-WAN & Wi-Fi | Devopstrio",
    seoDescription:
      "Enterprise managed network services UK. SD-WAN deployment, Cisco and Meraki cloud Wi-Fi, firewall security policies, and 24/7 network monitoring SLA.",
    heroHeadline: "Resilient Business Network Management & SD-WAN",
    heroSubheadline:
      "Connect your offices, remote employees, and cloud environments with blazing-fast, secure, and redundant network infrastructure.",
    heroCtas: {
      primary: { label: "Get a Network Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Network Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 network incidents on in-scope sites and devices, measured from alert or ticket creation.", approved: true },
      { value: "24/7/365", label: "Network Monitoring", classification: "operational", disclaimer: "Firewalls, switches, access points and WAN links are monitored continuously by the Devopstrio operations team.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Availability target for in-scope sites deployed with dual WAN links and redundant core devices; excludes carrier outages beyond the agreed design.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "We manage the hardware and platforms you choose; configurations, licences and admin access remain with the client.", approved: true },
    ],
    overviewParagraphs: [
      "Every application your people use depends on the network, yet in many organisations it is the least looked-after part of IT. Firewall rules accumulate for years without review, switch and access point firmware falls behind, single internet lines take whole offices offline, and nobody notices a failing link until calls start dropping.",
      "Devopstrio's network management service operates your wide area network, firewalls, switching and Wi-Fi as one managed service. We design and run SD-WAN with dual-carrier failover between sites and to the cloud, manage next-generation firewall policy and VPNs, segment networks with VLANs, keep firmware current and monitor every device and link around the clock, with a sub-15-minute response to P1 incidents.",
    ],
    challenges: [
      "Single internet connections that take an entire office offline when a line is cut or a carrier has an outage.",
      "Firewall rule bases full of old, overly broad rules that nobody can explain or safely remove.",
      "Flat networks where guest devices, IoT equipment and business systems all share the same segment.",
      "Out-of-date firmware on firewalls, switches and access points carrying known security vulnerabilities.",
    ],
    solutionHeading: "One Managed Network From Office to Cloud",
    solutionDescription:
      "We take ownership of the full network path: internet links, SD-WAN, firewalls, switching, Wi-Fi and connectivity into Azure, AWS and Google Cloud. Configuration is documented and backed up, changes go through your change process, and every device is monitored so faults are found before users report them.",
    differentiatorBullets: [
      "Dual-carrier SD-WAN with automatic failover designed for each site",
      "Regular firewall rule reviews that remove unused and overly permissive rules",
      "VLAN segmentation separating guest, IoT and business traffic",
      "Device configurations backed up and changes tracked for rollback",
    ],
    capabilities: [
      {
        number: "01",
        title: "Firewall and Security Policy Management",
        description: "Operating Fortinet, Palo Alto Networks and Cisco Meraki firewalls: policy changes, IDS/IPS tuning, web filtering, rule base reviews and planned firmware upgrades.",
        deliverables: ["Documented firewall rule base with owners", "Quarterly rule review and clean-up report", "Firmware upgrade schedule and change records"],
        iconType: "default",
      },
      {
        number: "02",
        title: "SD-WAN and Site Connectivity",
        description: "Designing and running SD-WAN across offices, with dual-carrier internet, 4G or 5G backup, application-aware routing and site-to-site IPsec tunnels to data centres and cloud networks.",
        deliverables: ["Per-site WAN design with failover paths", "Link performance and failover reports", "Site-to-cloud VPN configuration records"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Wi-Fi, Switching and Segmentation",
        description: "Managing access points and switches, Wi-Fi surveys and tuning, VLAN design to isolate guest and IoT devices, and 802.1X network access control where required.",
        deliverables: ["VLAN and segmentation design", "Wi-Fi coverage survey and tuning report", "Switch and access point configuration backups"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Remote Access and Network Monitoring",
        description: "Operating remote access VPN and zero trust network access, and monitoring device health, link latency, packet loss and bandwidth around the clock.",
        deliverables: ["Remote access configuration and user policy", "24/7 device and link monitoring dashboards", "Monthly capacity and incident report"],
        iconType: "default",
      },
      { number: "05", title: "DNS, DHCP and IP Address Management", description: "Managing internal and external DNS zones, DHCP scopes and reservations, and an accurate IP address plan across sites and cloud networks, so new sites and subnets are added without conflicts.", deliverables: ["IP address plan and subnet allocation register", "DNS zone and record change log", "DHCP scope utilisation monitoring"], iconType: "default" },
      { number: "06", title: "Private Cloud Connectivity", description: "Designing and operating private links and hub-and-spoke networks between your sites and Azure, AWS or Google Cloud, using ExpressRoute, Direct Connect or Cloud Interconnect with routing and failover to VPN.", deliverables: ["Cloud connectivity and routing design", "Private circuit and failover monitoring", "Cloud network firewall and route table documentation"], iconType: "default" },
    ],
    inclusions: [
      { title: "Connect", description: "Keeping every site online.", items: ["SD-WAN design and operation", "Dual-carrier and 4G or 5G failover", "Site-to-site and site-to-cloud VPNs", "ISP and carrier fault management"] },
      { title: "Protect", description: "Securing the network edge and inside.", items: ["Next-generation firewall policy management", "IDS/IPS and web filtering tuning", "VLAN segmentation for guest and IoT", "Remote access VPN and ZTNA"] },
      { title: "Operate", description: "Running the network day to day.", items: ["24/7 device and link monitoring", "Firmware patching and lifecycle", "Configuration backup and change control", "Monthly performance reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network Assessment", description: "Surveying sites, links, firewalls, switches and Wi-Fi, and reviewing firewall rules and firmware levels.", outcome: "Documented network map and a prioritised risk list." },
      { step: "02", title: "Design and Remediation", description: "Designing failover, segmentation and firewall policy improvements and fixing urgent issues first.", outcome: "A resilient, segmented network design agreed with your team." },
      { step: "03", title: "Onboarding and Monitoring", description: "Bringing devices into monitoring and configuration backup and handing over runbooks.", outcome: "Every device and link monitored 24/7." },
      { step: "04", title: "Ongoing Operations", description: "Managing changes, firmware, incidents and rule reviews, with monthly performance reporting.", outcome: "A stable network that keeps pace with the business." },
      { step: "05", title: "Quarterly Network Review", description: "Reviewing link performance, capacity headroom, firewall rule changes and incident trends with your team, and agreeing upgrades or carrier changes for the next quarter.", outcome: "Network capacity and policy kept ahead of demand." },
      { step: "06", title: "Annual Refresh Roadmap", description: "Planning hardware refresh for firewalls, switches and access points approaching end of support, carrier contract renewals and new site or cloud connectivity for the year ahead.", outcome: "A costed network refresh and connectivity roadmap." },
    ],
    techGroups: [
      { groupName: "Firewalls and Security", technologies: ["Fortinet FortiGate", "Palo Alto Networks", "Cisco Meraki MX", "Cloudflare Zero Trust"] },
      { groupName: "SD-WAN and Connectivity", technologies: ["Fortinet Secure SD-WAN", "Cisco Meraki SD-WAN", "Cloudflare Magic WAN", "IPsec and WireGuard VPN"] },
      { groupName: "Switching and Wi-Fi", technologies: ["Cisco Meraki MS and MR", "Ubiquiti UniFi", "FortiSwitch and FortiAP", "802.1X with RADIUS"] },
      { groupName: "Cloud Networking and IP Management", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "Google Cloud Interconnect", "Azure Virtual WAN", "AWS Transit Gateway", "Infoblox"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Engineers respond to Priority 1 network incidents within 15 minutes, any time of day.", classification: "contractual" },
      { metric: "24/7/365", label: "Device and Link Monitoring", description: "Firewalls, switches, access points and WAN links watched continuously.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "We manage your chosen hardware; configurations and admin access stay with you.", classification: "operational" },
      { metric: "Documented", label: "Network Design and Rules", description: "Topology, IP plan, firewall rules and configuration backups kept current and handed to you on request.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Segmented, documented networks with reviewed firewall policy and resilient branch connectivity, supporting operational resilience and payment card security requirements.", complianceTags: ["FCA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Reliable connectivity for clinics and labs, with medical and IoT devices isolated on their own network segments and secure links to shared health networks.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Fast, resilient office and remote access connectivity for engineering teams, with secure site-to-cloud links into Azure, AWS and Google Cloud environments.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Retail & E-Commerce",
      clientProfile: "Representative scenario: a UK retailer with 40 stores, a head office and an e-commerce platform hosted in AWS.",
      challenge: "Each store relied on a single broadband line, so a carrier fault stopped card payments and stock lookups until an engineer visited. The head office firewall had years of unreviewed rules, and guest Wi-Fi shared a network with point-of-sale devices.",
      solution: "Devopstrio rolled out SD-WAN with dual-carrier internet and 4G backup to every store, segmented point-of-sale, staff, guest and IoT traffic into separate VLANs, and cleaned up the firewall rule base. A private link to AWS replaced internet VPNs for stock and order traffic, with every device and link monitored around the clock.",
      outcomes: [
        { stat: "24/7/365", label: "Monitoring of store links, firewalls, switches and access points" },
        { stat: "Automatic", label: "Failover to a second carrier or 4G when a store link drops" },
        { stat: "Zero", label: "Guest Wi-Fi devices sharing a network with point-of-sale terminals" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Can you help set up a new office network?", answer: "Yes. We handle cable planning, rack installation, Wi-Fi heatmapping, switch provisioning, and ISP coordination for new office fit-outs." },
      { question: "Do we have to replace our existing network equipment?", answer: "No. We manage the supported Fortinet, Palo Alto Networks, Cisco Meraki and Ubiquiti equipment you already have. If devices are end-of-life or no longer receive security updates, we will recommend replacements and plan the change with you." },
      { question: "How does SD-WAN failover work?", answer: "Each site has two or more internet links, often fibre plus a second broadband or 4G or 5G connection. The SD-WAN appliance measures latency, jitter and packet loss on each link and moves traffic automatically when a link degrades or fails, so voice calls and business applications keep working." },
      { question: "Can you connect our offices to Azure, AWS or Google Cloud?", answer: "Yes. We configure site-to-site IPsec VPNs from your firewalls or SD-WAN to cloud virtual networks, and work with your cloud team on private connectivity options such as ExpressRoute, Direct Connect or Cloud Interconnect where higher bandwidth or predictable latency is needed." },
    ],
    finalCta: {
      heading: "Build a Network Your Business Can Rely On",
      description: "Start with a network assessment covering connectivity, firewall policy, segmentation and firmware risk across your sites. Or book a 30-minute call with a network engineer.",
      primaryLabel: "Get a Network Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Network Engineer",
      secondaryHref: "/request-consultation",
    },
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
    seoTitle: "Managed Database Services & DBA UK | Devopstrio",
    seoDescription:
      "24/7 managed database administration for PostgreSQL, MySQL, SQL Server, and cloud native DBs. Query optimization, automated backups, and 99.99% uptime.",
    heroHeadline: "24/7 Managed Database Administration (DBA)",
    heroSubheadline:
      "Protect your most valuable asset: your business data. Devopstrio ensures your production databases remain fast, consistent, and resilient to failure.",
    heroCtas: {
      primary: { label: "Get a Database Health Check", href: "/request-it-assessment" },
      secondary: { label: "Talk to a DBA", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 incidents on in-scope production databases, measured from alert or ticket creation.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Availability target for in-scope databases deployed with the agreed high availability design; excludes planned maintenance and cloud provider outages.", approved: true },
      { value: "15 min", label: "Recovery Point (RPO)", classification: "operational", disclaimer: "Typical recovery point for databases with continuous transaction log or WAL archiving configured; confirmed per database during onboarding.", approved: true },
      { value: "5x+", label: "Query Speedup", classification: "representative", disclaimer: "Representative improvement seen on individual slow queries after indexing and tuning; results vary by workload, schema and data volume.", approved: true },
    ],
    overviewParagraphs: [
      "Most application slowdowns and many outages trace back to the database: a missing index, a query plan that changed after a statistics update, a connection pool that runs out under load, or a disk that fills with transaction logs. Without a DBA watching performance and testing recovery, these problems surface as user complaints, and backups are often only tested when they are needed.",
      "Devopstrio's database management service provides 24/7 DBA cover for PostgreSQL, MySQL, Microsoft SQL Server, Redis and MongoDB, on your own servers or as managed cloud databases such as Amazon RDS and Aurora, Azure SQL and Google Cloud SQL. We tune queries and indexes, design and operate high availability, run point-in-time recovery and regular restore tests, manage version upgrades and keep access and encryption under control.",
    ],
    challenges: [
      "Slow queries and lock contention degrading application response times at peak load.",
      "Backups that exist but have never been restored, so nobody knows the real recovery point or recovery time.",
      "Databases running on versions approaching end of support, with upgrades postponed because of downtime risk.",
      "Over-privileged accounts and unencrypted connections to databases holding personal and financial data.",
    ],
    solutionHeading: "Production Databases Run by Experienced DBAs",
    solutionDescription:
      "We take ownership of the health, performance and recoverability of your production databases. Monitoring covers query performance, replication lag, storage growth and blocking, so issues are found early. Every change is reviewed and scheduled, and recovery is proven through regular restore tests rather than assumed.",
    differentiatorBullets: [
      "Query and index tuning based on real workload data from pg_stat_statements and Query Store",
      "Point-in-time recovery tested with scheduled restores, with results recorded",
      "Major version upgrades planned with replication to keep downtime to a minimum",
      "Least-privilege access, encryption in transit and at rest, and audit logging reviewed regularly",
    ],
    capabilities: [
      {
        number: "01",
        title: "Performance Tuning and Indexing",
        description: "Finding the most expensive queries, reviewing execution plans, adding or removing indexes, tuning configuration parameters and introducing connection pooling with PgBouncer or ProxySQL.",
        deliverables: ["Top slow-query analysis with fixes applied", "Index and configuration tuning report", "Connection pooling design and settings"],
        iconType: "default",
      },
      {
        number: "02",
        title: "High Availability and Replication",
        description: "Designing and operating streaming replication, Always On availability groups, Multi-AZ deployments and read replicas, with failover tested and replication lag monitored.",
        deliverables: ["High availability design per database", "Failover test records", "Replication lag monitoring and alerting"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Backup and Point-in-Time Recovery",
        description: "Configuring full, differential and continuous log backups, setting retention, and running scheduled restore tests to prove recovery point and recovery time.",
        deliverables: ["Backup and retention policy per database", "Scheduled restore test results", "Recovery runbooks with measured restore times"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Upgrades, Security and Maintenance",
        description: "Planning minor and major version upgrades, applying security patches, managing users and roles with least privilege, enforcing TLS and encryption, and running routine maintenance such as vacuum, statistics and index rebuilds.",
        deliverables: ["Version and end-of-support upgrade roadmap", "Access and privilege review", "Maintenance job schedule and health reports"],
        iconType: "default",
      },
      { number: "05", title: "Monitoring and Capacity Planning", description: "Tracking query latency, wait statistics, locks, connection counts, replication health and storage growth, with alerts triaged by DBAs and forecasts that flag capacity limits before they are reached.", deliverables: ["Database monitoring dashboards and alert thresholds", "Storage and connection growth forecast", "Monthly performance and capacity report"], iconType: "default" },
      { number: "06", title: "Schema Change and Release Support", description: "Reviewing schema migrations before release, planning changes that avoid long table locks, and supporting deployments run through Flyway or Liquibase with tested rollback steps.", deliverables: ["Pre-release migration review for high-risk changes", "Lock-safe change patterns for large tables", "Release support and rollback procedures"], iconType: "default" },
    ],
    inclusions: [
      { title: "Monitor", description: "Watching database health around the clock.", items: ["24/7 performance and availability monitoring", "Blocking, deadlock and replication lag alerts", "Storage and log growth tracking", "P1 response within 15 minutes"] },
      { title: "Optimise", description: "Keeping queries fast and costs sensible.", items: ["Slow-query analysis and tuning", "Index design and maintenance", "Connection pooling configuration", "Instance and storage sizing reviews"] },
      { title: "Protect", description: "Making sure data can be recovered.", items: ["Continuous log or WAL archiving", "Scheduled restore testing", "Access, encryption and audit reviews", "Planned version upgrades and patching"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Database Health Check", description: "Reviewing configuration, performance, backups, high availability and security for each in-scope database.", outcome: "A clear picture of risks and quick wins." },
      { step: "02", title: "Stabilise and Protect", description: "Fixing backup gaps, testing a first restore, addressing critical performance issues and tightening access.", outcome: "Recoverable, secured databases with urgent issues resolved." },
      { step: "03", title: "Ongoing DBA Operations", description: "Running monitoring, tuning, maintenance and incident response under agreed SLAs.", outcome: "Consistent performance and fast incident resolution." },
      { step: "04", title: "Review and Roadmap", description: "Reporting on performance, capacity and restore test results and planning upgrades and improvements.", outcome: "Databases kept current and ahead of growth." },
      { step: "05", title: "Quarterly Capacity Review", description: "Reviewing growth trends, instance sizing, replication and restore test results against upcoming product plans, and agreeing scaling or archiving actions.", outcome: "Database capacity planned ahead of application growth." },
      { step: "06", title: "Annual Platform Planning", description: "Planning major version upgrades ahead of end of support, licence and edition changes, and high availability improvements for the year ahead.", outcome: "A database platform roadmap with no end-of-support surprises." },
    ],
    techGroups: [
      { groupName: "Relational Databases", technologies: ["PostgreSQL", "Microsoft SQL Server", "MySQL", "MariaDB"] },
      { groupName: "Managed Cloud Databases", technologies: ["Amazon RDS", "Amazon Aurora", "Azure SQL Database", "Azure Database for PostgreSQL", "Google Cloud SQL"] },
      { groupName: "NoSQL and Tooling", technologies: ["Redis", "MongoDB", "PgBouncer", "pgBackRest", "SQL Server Query Store"] },
      { groupName: "Monitoring and Change Tooling", technologies: ["Datadog Database Monitoring", "Redgate SQL Monitor", "pganalyze", "Flyway", "Liquibase"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "DBAs respond to Priority 1 production database incidents within 15 minutes, day or night.", classification: "contractual" },
      { metric: "15 min", label: "Recovery Point (RPO)", description: "Continuous log archiving keeps potential data loss to minutes, confirmed through restore tests.", classification: "operational" },
      { metric: "Tested", label: "Restore Readiness", description: "Backups proven by scheduled restores with measured recovery times, not just backup success messages.", classification: "operational" },
      { metric: "24/7/365", label: "DBA Cover", description: "Experienced DBAs watching performance and replication alerts and ready to act at any hour.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Highly available, auditable transactional databases with tested point-in-time recovery, privileged access controls and evidence for operational resilience reviews.", complianceTags: ["FCA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Protecting patient and research databases with encryption, least-privilege access and proven recovery, while keeping data in approved UK regions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Keeping multi-tenant application databases fast as customer numbers grow, with query tuning, connection pooling and low-downtime upgrades.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Technology & SaaS",
      clientProfile: "Representative scenario: a UK SaaS company with 150 staff running its product on Amazon RDS for PostgreSQL.",
      challenge: "Page load times rose sharply each month-end as customers ran reports, and the connection limit was regularly exhausted under load. Backups ran every night, but nobody had restored one, and a schema migration had once locked a core table during business hours.",
      solution: "Devopstrio identified and indexed the most expensive reporting queries, introduced PgBouncer connection pooling and moved reporting traffic to a read replica. Point-in-time recovery was proven through scheduled restore tests, and high-risk migrations were reviewed and rewritten to avoid long table locks.",
      outcomes: [
        { stat: "< 15 min", label: "DBA response to P1 production database incidents" },
        { stat: "Tested", label: "Point-in-time recovery proven by scheduled restores with measured times" },
        { stat: "Zero", label: "Connection exhaustion incidents after pooling was introduced" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Do you handle major database version upgrades?", answer: "Yes. We perform planned minor and major database upgrades using replication to ensure virtually zero downtime." },
      { question: "Do you manage cloud databases such as Amazon RDS and Azure SQL?", answer: "Yes. Managed cloud databases handle the underlying infrastructure, but someone still needs to tune queries and indexes, choose instance sizes, configure backups and retention, test restores, manage access and plan version upgrades. We provide that DBA layer for Amazon RDS and Aurora, Azure SQL and Azure Database for PostgreSQL and MySQL, and Google Cloud SQL." },
      { question: "How often do you test database restores?", answer: "Restore tests are scheduled for every in-scope production database, typically monthly or quarterly depending on criticality. Each test restores to an isolated environment, checks data consistency and records how long recovery took, so you have evidence of your real recovery point and recovery time." },
      { question: "Can you work alongside our developers?", answer: "Yes. We review schema changes and migrations, advise on indexing and query design, and share slow-query analysis with your development team so performance problems are fixed at source rather than worked around." },
    ],
    finalCta: {
      heading: "Keep Your Production Databases Fast and Recoverable",
      description: "Start with a database health check covering performance, backups, high availability and security for your production databases. Or book a 30-minute call with a DBA.",
      primaryLabel: "Get a Database Health Check",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a DBA",
      secondaryHref: "/request-consultation",
    },
  },
  {
    id: "backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    title: "Managed Backup Services",
    category: "infrastructure",
    badge: "RTO < 1 Hour SLA",
    iconName: "ShieldCheck",
    shortDescription:
      "Immutable cloud backups, automated replication, ransomware protection, and disaster recovery as a service with verified recovery time SLAs.",
    seoTitle: "Managed Backup Services UK | Devopstrio",
    seoDescription:
      "Enterprise backup and disaster recovery services UK. Immutable ransomware-safe vaults, RPO under 15 minutes, automated failover drills, and 24/7 support.",
    heroHeadline: "Managed Backup Services",
    heroSubheadline:
      "Ensure your critical business operations can survive hardware failures, cyber attacks, or natural disasters with automated immutable backups and sub-hour failover.",
    heroCtas: {
      primary: { label: "Get a Backup Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Backup Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 1 Hour", label: "Recovery Time (RTO)", classification: "contractual", disclaimer: "Restore time target for agreed core systems from local backup copies, as defined per system in the service schedule.", approved: true },
      { value: "100%", label: "Ransomware Immunity", classification: "operational", disclaimer: "Refers to backup copies held in immutable, WORM-locked or air-gapped repositories, which cannot be altered or deleted before their retention period ends.", approved: true },
      { value: "365 Days", label: "Automated Retention", classification: "operational", disclaimer: "Standard retention period for daily and monthly backup points; longer archival retention can be configured to meet regulatory requirements.", approved: true },
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Contractual response time for Priority 1 backup failures and restore requests on in-scope systems.", approved: true },
    ],
    overviewParagraphs: [
      "Backups are often the last line of defence, and they are also one of the first things attackers go after. Ransomware groups routinely look for backup consoles and repositories to delete or encrypt before they strike. Add backup jobs that fail silently, Microsoft 365 data that is assumed to be protected but is not, and restores that have never been tested, and many organisations are less recoverable than they believe.",
      "Devopstrio's managed backup service designs, runs and proves your backups across servers, virtual machines, cloud workloads and Microsoft 365. We follow the 3-2-1-1-0 rule, with at least one immutable or air-gapped copy and zero unverified backups, monitor every job daily, fix failures, run automated boot and restore tests, and manage retention to meet your regulatory obligations.",
    ],
    challenges: [
      "Backup repositories reachable from the production network and administrator accounts, leaving them exposed to ransomware.",
      "Failed or partial backup jobs that go unnoticed for days or weeks.",
      "Microsoft 365 mailboxes, SharePoint sites and Teams data with no independent backup beyond native retention.",
      "No evidence that backups can actually be restored within the time the business needs.",
    ],
    solutionHeading: "Backups You Can Prove Will Restore",
    solutionDescription:
      "We build a backup design with separate, immutable copies that production credentials cannot reach, then operate it every day: checking job results, fixing failures, running automated restore verification and reporting on coverage. Restores are tested and timed, so recovery is a known quantity rather than a hope.",
    differentiatorBullets: [
      "3-2-1-1-0 design with immutable or air-gapped copies isolated from production credentials",
      "Every backup job checked daily, with failures investigated and re-run",
      "Automated boot and restore verification of backup images",
      "Independent Microsoft 365 backup covering Exchange Online, SharePoint, OneDrive and Teams",
    ],
    capabilities: [
      {
        number: "01",
        title: "Immutable Backup Design",
        description: "Designing backup storage with object lock, WORM repositories or hardened Linux repositories, separate credentials and multi-factor authentication so backups cannot be deleted or encrypted by an attacker.",
        deliverables: ["3-2-1-1-0 backup architecture document", "Immutable repository and object lock configuration", "Backup admin access and MFA review"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Server and Cloud Workload Backup",
        description: "Protecting physical servers, VMware and Hyper-V virtual machines, file shares, databases and cloud workloads in Azure and AWS with application-consistent backup policies.",
        deliverables: ["Backup policy and schedule per workload", "Daily job monitoring and failure remediation", "Backup coverage report against asset inventory"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Microsoft 365 Backup",
        description: "Independent daily backup of Exchange Online, SharePoint, OneDrive and Teams, with granular restore of individual emails, files, sites and conversations.",
        deliverables: ["Microsoft 365 backup scope and retention settings", "Granular restore procedures", "Monthly Microsoft 365 backup coverage report"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Restore Testing and Retention",
        description: "Automated boot verification of backup images, scheduled file and system restore tests with measured restore times, and retention policies aligned to legal and regulatory requirements.",
        deliverables: ["Automated restore verification results", "Timed restore test reports", "Retention schedule mapped to compliance obligations"],
        iconType: "default",
      },
      { number: "05", title: "Backup Security Monitoring", description: "Watching for signs that backups are under attack, including mass deletion attempts, retention changes and unusual change rates, and scanning restore points for malware before they are used.", deliverables: ["Alerts on backup deletion and retention changes", "Malware and anomaly scanning of restore points", "Quarterly backup console access review"], iconType: "default" },
      { number: "06", title: "SaaS and Endpoint Backup", description: "Extending protection beyond Microsoft 365 to Google Workspace, Salesforce and laptops that hold local data, with central policies and self-service or engineer-led restores.", deliverables: ["SaaS application backup scope and retention", "Laptop backup policy and coverage report", "Restore procedures for SaaS records and user files"], iconType: "default" },
    ],
    inclusions: [
      { title: "Protect", description: "Getting the right data backed up.", items: ["Server, virtual machine and file share backup", "Cloud workload backup in Azure and AWS", "Microsoft 365 backup", "Database-aware, application-consistent backups"] },
      { title: "Secure", description: "Keeping backups out of attackers' reach.", items: ["Immutable and air-gapped copies", "Encryption in transit and at rest", "Separate backup credentials with MFA", "Off-site copies in UK regions"] },
      { title: "Prove", description: "Showing backups will restore.", items: ["Daily job checks and failure fixes", "Automated boot and restore verification", "Scheduled timed restore tests", "Monthly coverage and compliance reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Backup Assessment", description: "Reviewing what is backed up, where copies are held, how they are secured and when restores were last tested.", outcome: "A clear view of coverage gaps and ransomware exposure." },
      { step: "02", title: "Design and Deployment", description: "Implementing the 3-2-1-1-0 design, immutable repositories, Microsoft 365 backup and retention policies.", outcome: "Complete, secured backup coverage." },
      { step: "03", title: "Daily Operations", description: "Monitoring every job, fixing failures, handling restore requests and running automated verification.", outcome: "Backups that are current, complete and verified." },
      { step: "04", title: "Testing and Reporting", description: "Running scheduled restore tests, measuring restore times and reporting coverage and compliance each month.", outcome: "Evidence that systems can be restored within agreed targets." },
      { step: "05", title: "Quarterly Coverage Review", description: "Comparing backup coverage against the latest asset inventory, checking retention against current legal obligations and reviewing storage growth and costs.", outcome: "No new system left unprotected and retention kept compliant." },
      { step: "06", title: "Annual Backup Strategy Review", description: "Reviewing restore test results, ransomware resilience and platform roadmaps for the year, and agreeing changes to backup tooling, storage tiers and immutability settings.", outcome: "A backup design that keeps pace with the estate and the threat." },
    ],
    techGroups: [
      { groupName: "Backup Platforms", technologies: ["Veeam Backup and Replication", "Acronis Cyber Protect", "Datto", "Veeam Backup for Microsoft 365"] },
      { groupName: "Cloud Backup Services", technologies: ["AWS Backup", "Azure Backup", "Azure Site Recovery (ASR)"] },
      { groupName: "Immutable Storage", technologies: ["Wasabi Cloud", "Amazon S3 Object Lock", "Azure Blob immutable storage", "Veeam Hardened Repository"] },
      { groupName: "SaaS and Endpoint Backup", technologies: ["Druva", "Keepit", "Datto SaaS Protection", "Veeam Agent for Microsoft Windows"] },
    ],
    benefits: [
      { metric: "< 1 Hour", label: "Recovery Time (RTO)", description: "Agreed core systems restored from local backup copies within the hour.", classification: "contractual" },
      { metric: "100%", label: "Immutable Copies", description: "At least one backup copy for every protected system held in immutable or air-gapped storage.", classification: "operational" },
      { metric: "Tested", label: "Restore Readiness", description: "Automated verification and timed restore tests prove backups will work when needed.", classification: "operational" },
      { metric: "Daily", label: "Job Monitoring", description: "Every backup job checked each day, with failures fixed and rerun rather than left until a restore is needed.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Immutable backups, documented retention and tested restores that support operational resilience requirements and long-term record-keeping obligations.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Protecting patient records and research data with encrypted, immutable copies held in UK regions and restore tests that evidence recoverability.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Backing up production databases, cloud workloads and Microsoft 365 with immutable copies, giving customers and auditors evidence of data protection controls.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Construction & Real Estate",
      clientProfile: "Representative scenario: a UK construction firm with 350 staff, site offices and project data held on file servers and in SharePoint.",
      challenge: "Backups were written to a NAS on the same domain as the servers, so ransomware could have encrypted them along with production data. Several backup jobs had been failing silently for weeks, and the firm assumed Microsoft 365 retained deleted project files indefinitely.",
      solution: "Devopstrio implemented a 3-2-1-1-0 design with a hardened Linux repository and an immutable cloud copy using object lock, separated backup credentials and enforced MFA. Independent Microsoft 365 backup was added for SharePoint, OneDrive and Teams, and automated restore verification and monthly timed restore tests were introduced.",
      outcomes: [
        { stat: "100%", label: "Protected systems with at least one immutable backup copy" },
        { stat: "Daily", label: "Backup job checks with failures fixed and rerun" },
        { stat: "Tested", label: "Restores proven by automated verification and timed test restores" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Doesn't Microsoft 365 already back up all our emails and files?", answer: "No. Microsoft operates under a shared responsibility model. They guarantee service availability, but if an employee accidentally deletes files or ransomware attacks your OneDrive, Microsoft does not provide independent point-in-time recovery. Our M365 backup protects you completely." },
      { question: "What is the 3-2-1-1-0 backup rule?", answer: "Keep at least three copies of your data, on two different types of storage, with one copy off-site, one copy immutable or air-gapped, and zero errors after backup verification. It is designed so that no single failure, mistake or attack can remove every usable copy." },
      { question: "How do immutable backups protect against ransomware?", answer: "Immutable backups are written to storage that uses object lock or write-once-read-many settings, so nobody, including an attacker with stolen administrator credentials, can change or delete them until the retention period expires. We also separate backup credentials from your production directory and protect the backup console with MFA." },
      { question: "How is managed backup different from disaster recovery as a service?", answer: "Managed backup protects your data and lets you restore files, databases and systems to a known point in time. Disaster recovery as a service adds continuous replication and the ability to run whole systems in a secondary site during a major outage. Many clients use both; DRaaS is covered on its own service page." },
    ],
    finalCta: {
      heading: "Make Sure Your Backups Will Actually Restore",
      description: "Start with a backup assessment covering coverage, immutability, Microsoft 365 protection and restore testing. Or book a 30-minute call with a backup engineer.",
      primaryLabel: "Get a Backup Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Backup Engineer",
      secondaryHref: "/request-consultation",
    },
    relatedServices: ["disaster-recovery-as-a-service"],
  },
  {
    id: "disaster-recovery-as-a-service",
    slug: "disaster-recovery-as-a-service",
    title: "Disaster Recovery as a Service (DRaaS)",
    category: "infrastructure",
    badge: "Replication, Failover, Failback",
    iconName: "LifeBuoy",
    shortDescription:
      "Managed replication and failover of critical systems to Azure, AWS or Google Cloud, with defined RPO and RTO, documented recovery plans and regular tested failovers.",
    slaTier: "DRaaS - Tested Recovery Plans",
    seoTitle: "Disaster Recovery as a Service (DRaaS) UK | Devopstrio",
    seoDescription:
      "Managed DRaaS to Azure, AWS and Google Cloud. Replication, orchestrated failover and failback, RPO/RTO design, DR testing and ransomware recovery.",
    heroHeadline: "Disaster Recovery as a Service for Azure, AWS and Google Cloud",
    heroSubheadline:
      "Keep the business running when a site, region or cyber attack takes systems down. We replicate your critical workloads to the cloud, build the recovery plans, test them, and run the failover when it matters.",
    heroCtas: {
      primary: { label: "Get a DR Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a DR Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "RTO < 1 Hour", label: "Representative Recovery Target", classification: "representative", disclaimer: "Representative target for tier 1 workloads using continuous replication. Achievable RTO depends on workload, replication technology and recovery plan; agreed per system in your DR design.", approved: true },
      { value: "24/7/365", label: "Failover Support", classification: "operational", disclaimer: "Engineers available around the clock to invoke and run recovery plans.", approved: true },
      { value: "< 15 min", label: "P1 Incident Response", classification: "contractual", disclaimer: "Contractual initial response for priority 1 incidents, including DR invocation requests.", approved: true },
      { value: "Tested", label: "Recovery Plans", classification: "operational", disclaimer: "Recovery plans exercised through scheduled, non-disruptive test failovers with written reports.", approved: true },
    ],
    overviewParagraphs: [
      "Backups protect your data; disaster recovery protects your operations. Restoring dozens of servers from backup after a data centre outage or ransomware attack can take days. Disaster recovery as a service keeps up-to-date replicas of critical systems in the cloud, ready to start in a defined order, on a pre-built network, within an agreed recovery time.",
      "Devopstrio designs and runs that capability for you. We agree RPO and RTO per system with the business, set up replication to Azure, AWS or Google Cloud using native services or Zerto and Veeam, build orchestrated recovery plans, and prove them through regular test failovers. Day-to-day backup, retention and restore remain with our Managed Backup Services.",
    ],
    challenges: [
      "Recovery time and data loss tolerances never agreed with the business, so nobody knows what good looks like.",
      "DR plans that exist on paper but have not been tested end to end in years.",
      "Ransomware attacks that also target replicas and backups, leaving no clean recovery point.",
      "A secondary data centre that is costly to run and still not ready for a real failover.",
    ],
    solutionHeading: "Recovery You Have Already Rehearsed",
    solutionDescription:
      "We combine continuous replication, orchestrated recovery plans and scheduled test failovers, so when an incident happens your team follows a plan that has already worked, run by engineers who have done it before.",
    differentiatorBullets: [
      "RPO and RTO agreed per application tier, then technology chosen to meet them, not the other way round",
      "Orchestrated recovery plans with boot order, network mapping, DNS changes and application checks",
      "Non-disruptive test failovers into isolated networks, with written results and remediation actions",
      "Ransomware recovery using clean, point-in-time replicas and an isolated recovery environment",
    ],
    capabilities: [
      {
        number: "01",
        title: "DR Design and RPO/RTO Definition",
        description: "Running a business impact analysis, tiering applications, mapping dependencies and agreeing recovery point and recovery time objectives that the design must meet.",
        deliverables: ["Business impact analysis and application tiers", "RPO and RTO per system", "DR architecture and target cloud landing zone"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Replication and Failover to Cloud",
        description: "Implementing replication with Azure Site Recovery, AWS Elastic Disaster Recovery, Google Cloud Backup and DR, Zerto or Veeam, for on-premises VMware, Hyper-V and physical servers or between cloud regions.",
        deliverables: ["Replication configured and monitored", "Pre-staged recovery network and security", "Replication health and lag reporting"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Recovery Plans and DR Testing",
        description: "Building orchestrated recovery plans with ordered boot groups and automation scripts, and running scheduled test failovers that do not affect production.",
        deliverables: ["Orchestrated recovery plans and runbooks", "Scheduled test failovers with reports", "Remediation tracking for test findings"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Ransomware Recovery and Failback",
        description: "Selecting clean recovery points, recovering into an isolated environment for validation, and returning workloads to the primary site or region with controlled failback.",
        deliverables: ["Ransomware recovery runbook", "Isolated recovery environment design", "Failback procedures and reverse replication"],
        iconType: "default",
      },
      { number: "05", title: "DR Invocation and Crisis Support", description: "Agreeing who can declare a disaster and how, then running the recovery on your behalf, with engineers executing recovery plans, reporting progress against RTO and coordinating with your crisis team.", deliverables: ["Invocation procedure and authorised contacts", "Recovery progress updates during invocation", "Post-invocation review with lessons learned"], iconType: "default" },
      { number: "06", title: "Operational Resilience Evidence", description: "Producing the records regulators, auditors and boards ask for, including test results against impact tolerances, recovery plan versions and remediation status, aligned to frameworks such as ISO 22301 and FCA operational resilience rules.", deliverables: ["DR test evidence pack per test", "Recovery results mapped to impact tolerances", "Board-level DR readiness summary"], iconType: "default" },
    ],
    inclusions: [
      { title: "Design", description: "Agreeing what must recover, and how fast.", items: ["Business impact analysis", "Application tiering and dependency mapping", "RPO and RTO targets", "DR architecture on the chosen cloud"] },
      { title: "Protect", description: "Keeping replicas current.", items: ["Continuous or scheduled replication", "Replication health monitoring", "Recovery network, identity and DNS pre-staged", "Change management as systems are added"] },
      { title: "Recover", description: "Proving and running failover.", items: ["Orchestrated recovery plans", "Scheduled test failovers with reports", "24/7 DR invocation support", "Failback to primary site or region"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Impact Analysis and Targets", description: "Identifying critical services, their dependencies and the downtime and data loss the business can tolerate.", outcome: "Agreed RPO and RTO for each application tier." },
      { step: "02", title: "DR Build", description: "Preparing the recovery landing zone, configuring replication and building orchestrated recovery plans.", outcome: "Replicated workloads ready to fail over." },
      { step: "03", title: "Test Failover", description: "Running a non-disruptive test into an isolated network and checking applications against the recovery targets.", outcome: "Measured recovery times and a remediation list." },
      { step: "04", title: "Ongoing Protection", description: "Monitoring replication, updating plans as systems change, running scheduled tests and standing ready to invoke.", outcome: "A DR capability that stays current and tested." },
      { step: "05", title: "Quarterly Readiness Review", description: "Reviewing replication health, plan changes, open test findings and new systems that need protection, and confirming invocation contacts are current.", outcome: "Recovery plans that match the current estate and team." },
      { step: "06", title: "Annual Resilience Review", description: "Revisiting business impact and recovery targets with leadership, running a full-scale recovery exercise and agreeing the DR improvement plan for the year ahead.", outcome: "Recovery targets reconfirmed and a board-ready resilience plan." },
    ],
    techGroups: [
      { groupName: "Cloud-Native DR", technologies: ["Azure Site Recovery", "AWS Elastic Disaster Recovery", "Google Cloud Backup and DR Service", "Azure Traffic Manager", "Amazon Route 53", "Cloud DNS"] },
      { groupName: "Cross-Platform Replication", technologies: ["Zerto", "Veeam Backup & Replication", "Veeam Recovery Orchestrator", "VMware vSphere", "Microsoft Hyper-V"] },
      { groupName: "Automation and Recovery Tooling", technologies: ["Terraform", "Azure Automation", "AWS Systems Manager", "PowerShell and Bash runbooks", "Immutable backup storage"] },
      { groupName: "Crisis Communication and Continuity", technologies: ["Everbridge", "PagerDuty", "Atlassian Statuspage", "Microsoft Teams", "ServiceNow"] },
    ],
    benefits: [
      { metric: "RTO < 1 Hour", label: "Representative Recovery Target", description: "Representative target for tier 1 workloads; actual RTO is agreed per system in your DR design.", classification: "representative" },
      { metric: "24/7/365", label: "Invocation Support", description: "Engineers ready to run your recovery plans at any hour.", classification: "operational" },
      { metric: "Tested", label: "Recovery Plans", description: "Regular non-disruptive test failovers with written results.", classification: "operational" },
      { metric: "Board-ready", label: "Resilience Evidence", description: "Test results, plan versions and remediation status packaged for boards, auditors and regulators.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Tested recovery of important business services within impact tolerances, with evidence to support operational resilience self-assessments.", complianceTags: ["FCA", "PRA", "DORA (EU)"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Failover for clinical and research systems with patient data replicated only to approved UK regions and recovery tested without disrupting care.", complianceTags: ["NHS DSPT", "UK GDPR", "DCB0129"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Cross-region failover for customer-facing platforms, with recovery targets you can state confidently in customer contracts and security questionnaires.", complianceTags: ["SOC 2 Type II", "ISO 22301", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Banking & Financial Services",
      clientProfile: "Representative scenario: a UK specialist lender with 250 staff running its loan servicing platform on VMware in a single data centre.",
      challenge: "The lender's only recovery option was restoring servers from backup to new hardware, which would have taken days, well beyond the impact tolerances it had set for its important business services. It had no tested recovery plan and could not show its board evidence of recovery capability.",
      solution: "Devopstrio ran a business impact analysis, tiered applications and set RPO and RTO for each, then replicated critical VMware workloads to Azure with Azure Site Recovery onto a pre-built recovery network. Orchestrated recovery plans were proven through non-disruptive test failovers, with results mapped to impact tolerances for the board.",
      outcomes: [
        { stat: "Tested", label: "Recovery plans proven through non-disruptive test failovers" },
        { stat: "24/7/365", label: "Engineers ready to invoke recovery at any hour" },
        { stat: "Board-ready", label: "Evidence of recovery capability mapped to impact tolerances" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is the difference between DRaaS and backup?", answer: "Backup keeps copies of data for restore, often over long retention periods. DRaaS keeps running replicas of whole systems in the cloud so they can be started quickly in a planned order, giving much shorter recovery times. Most organisations need both: our Managed Backup Services covers backup, retention and restore, and DRaaS covers failover." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We use Azure Site Recovery for Azure, AWS Elastic Disaster Recovery for AWS and Google Cloud Backup and DR for Google Cloud, or Zerto and Veeam where you need cross-platform replication or more granular recovery points. We recommend the target cloud based on your existing estate, skills and recovery requirements." },
      { question: "How often do you test failover?", answer: "We agree a schedule with you, typically at least twice a year for tier 1 systems and annually for others. Tests run in isolated networks so production is not affected, and each produces a report with measured recovery times and actions." },
      { question: "Can DRaaS help us recover from ransomware?", answer: "Yes, if it is designed for it. Replicas can be encrypted along with production, so we keep multiple point-in-time recovery points, protect management access, and recover into an isolated environment to validate systems are clean before reconnecting them." },
      { question: "What happens after a failover?", answer: "Once the primary site or region is available again, we set up reverse replication, schedule a controlled failback in an agreed window, and return workloads with minimal further disruption." },
    ],
    finalCta: {
      heading: "Make Sure Your Recovery Plan Actually Works",
      description: "Tell us which systems the business cannot run without and we will show you how to recover them in the cloud within agreed targets. Start with a DR readiness assessment or a 30-minute call.",
      primaryLabel: "Get a DR Readiness Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a DR Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "No agreed RPO and RTO for critical systems.",
      "Untested disaster recovery plans.",
      "Ransomware targeting replicas and backups.",
      "Costly secondary data centres.",
    ],
    devopstrioSolution:
      "Managed disaster recovery as a service to Azure, AWS and Google Cloud: RPO and RTO design, replication with native services, Zerto or Veeam, orchestrated recovery plans, scheduled DR testing, ransomware recovery and failback.",
    scopeOfServices: [
      { title: "DR Design", description: "Business impact analysis, application tiering and RPO/RTO targets." },
      { title: "Replication", description: "Replication to the cloud with native services, Zerto or Veeam." },
      { title: "Recovery Plans", description: "Orchestrated boot order, network mapping and DNS changes." },
      { title: "DR Testing", description: "Scheduled, non-disruptive test failovers with reports." },
      { title: "Ransomware Recovery", description: "Clean recovery points and isolated recovery environments." },
      { title: "Failback", description: "Reverse replication and controlled return to primary." },
    ],
    keyCapabilities: ["RPO and RTO Design", "Replication and Failover to Cloud", "Scheduled DR Testing", "Ransomware Recovery and Failback"],
    technologies: ["Azure Site Recovery", "AWS Elastic Disaster Recovery", "Google Cloud Backup and DR", "Zerto", "Veeam"],
    businessBenefits: [
      { metric: "RTO < 1 Hour", label: "Representative Recovery Target", description: "Representative target for tier 1 workloads; agreed per system." },
      { metric: "24/7/365", label: "Invocation Support", description: "Engineers ready to run recovery at any hour." },
      { metric: "Tested", label: "Recovery Plans", description: "Regular test failovers with written results." },
    ],
    relatedServices: ["backup-disaster-recovery", "cloud-infrastructure-management", "managed-cybersecurity"],
  },
  {
    id: "sre-observability",
    slug: "sre-observability",
    title: "Site Reliability Engineering (SRE) Services",
    category: "devops",
    badge: "99.99% Availability",
    iconName: "Activity",
    shortDescription:
      "Site Reliability Engineering (SRE), full-stack observability with Datadog/Prometheus/Grafana, SLO tracking, and 24/7 on-call incident triage.",
    seoTitle: "SRE Services UK | 24/7 Site Reliability | Devopstrio",
    seoDescription:
      "Enterprise Site Reliability Engineering and observability. OpenTelemetry, Datadog, Prometheus monitoring, automated runbooks, and under 15-min SLA.",
    heroHeadline: "Managed Site Reliability Engineering (SRE)",
    heroSubheadline:
      "Keep digital services fast, reliable, and available around the clock. Devopstrio embeds disciplined SRE practices and full-stack telemetry into your technology operations.",
    heroCtas: {
      primary: { label: "Get a Reliability Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an SRE Lead", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Target availability for in-scope production services operated under a Devopstrio SRE agreement, measured monthly against agreed SLIs and excluding planned maintenance and upstream provider outages.", approved: true },
      { value: "< 15 min", label: "P1 Incident Response", classification: "contractual", disclaimer: "Time from a P1 page or SLO breach alert to a senior SRE engineer acknowledging and engaging, as defined in the service agreement.", approved: true },
      { value: "24/7/365", label: "On-Call Coverage", classification: "operational", disclaimer: "Follow-the-sun on-call rotation staffed by Devopstrio SRE engineers for in-scope services.", approved: true },
      { value: "Blameless", label: "Postmortem After Every P1", classification: "operational", disclaimer: "A written blameless postmortem with tracked corrective actions is produced for every P1 incident.", approved: true },
    ],
    overviewParagraphs: [
      "Reliability problems rarely come from a single failure. They build up from undefined service targets, alerts that fire on symptoms nobody cares about, on-call rotas that rely on one or two people, runbooks that live in someone's head, and incidents that are fixed in the moment but never properly understood. The result is the same outage happening twice and a constant argument between shipping features and keeping the lights on.",
      "Devopstrio's SRE service applies proven Site Reliability Engineering practice to your production services. We agree Service Level Indicators and Objectives with your product owners, run error budget policies that decide when to release and when to stabilise, staff a 24/7 follow-the-sun on-call rotation, lead incident response, and turn every major incident into a blameless postmortem with corrective engineering. Telemetry platform design and instrumentation sit with our Cloud Observability service.",
    ],
    challenges: [
      "No agreed Service Level Objectives, so nobody can say whether a service is reliable enough or whether a release should go ahead.",
      "Alert fatigue from paging on CPU and memory thresholds rather than on user-facing symptoms, wearing out a small on-call rota.",
      "The same incidents recurring because fixes stop at service restoration and root causes are never addressed.",
      "Engineers losing days each sprint to manual toil: restarts, certificate renewals, scaling changes and repetitive deployment steps.",
    ],
    solutionHeading: "Reliability Run as an Engineering Discipline",
    solutionDescription:
      "We treat reliability as a measurable product feature. SLOs define what good looks like, error budgets decide the pace of change, on-call engineers respond to symptoms that matter to users, and every significant incident produces engineering work that makes the next one less likely.",
    differentiatorBullets: [
      "SLOs agreed with product owners and tied to user journeys, not infrastructure metrics",
      "Written error budget policies that set clear rules for release freezes and reliability work",
      "Senior SRE engineers on call 24/7 with documented escalation into your development teams",
      "Toil measured and reduced through automated runbooks, so reliability improves over time rather than plateauing",
    ],
    capabilities: [
      {
        number: "01",
        title: "SLO, SLI and Error Budget Governance",
        description: "Identifying critical user journeys, defining Service Level Indicators for availability, latency and correctness, setting realistic Service Level Objectives, and running error budget policies that balance release velocity with stability.",
        deliverables: ["SLI and SLO catalogue per critical service", "Written error budget policy agreed with product owners", "Monthly SLO and error budget burn report"],
        iconType: "default",
      },
      {
        number: "02",
        title: "24/7 On-Call Incident Response",
        description: "A follow-the-sun rotation of senior SRE engineers paged on SLO burn-rate alerts, leading incident command, coordinating communications and escalating into your engineering teams when code changes are needed.",
        deliverables: ["Severity matrix and escalation policy", "Burn-rate alerting tuned to user-facing symptoms", "Incident command and stakeholder status updates"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Blameless Postmortems and Remediation",
        description: "Structured root cause analysis after every major incident, focused on systems and processes rather than individuals, with corrective actions tracked through to completion in your backlog.",
        deliverables: ["Written postmortem for every P1 incident", "Corrective action backlog with owners and due dates", "Quarterly incident trend and repeat-cause review"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Toil Reduction and Release Safety",
        description: "Measuring operational toil, automating repetitive runbook tasks, and introducing safer release patterns such as progressive delivery, automated rollback and controlled resilience testing.",
        deliverables: ["Toil inventory and automation roadmap", "Automated runbooks for common failure modes", "Progressive delivery and rollback guardrails"],
        iconType: "default",
      },
      { number: "05", title: "Capacity Planning and Load Testing", description: "Modelling demand from product and seasonal forecasts, load testing critical user journeys against SLO targets and identifying the components that will saturate first.", deliverables: ["Capacity model for critical services", "Load test scripts and results against SLOs", "Scaling and bottleneck remediation plan"], iconType: "default" },
      { number: "06", title: "Production Readiness Reviews", description: "Checking new services and major changes before launch for defined SLOs, alerting, runbooks, dependency failure handling, rollback plans and on-call ownership.", deliverables: ["Production readiness checklist", "Launch review with sign-off conditions", "Gap remediation tracked before go-live"], iconType: "default" },
    ],
    inclusions: [
      { title: "Define", description: "Agreeing what reliable means.", items: ["Critical user journey mapping", "SLI and SLO definitions per service", "Error budget policy and release rules", "Severity matrix and escalation paths"] },
      { title: "Operate", description: "Running production around the clock.", items: ["24/7 follow-the-sun on-call rotation", "SLO burn-rate alerting and triage", "Incident command and communications", "Automated runbook execution"] },
      { title: "Improve", description: "Making each incident less likely.", items: ["Blameless postmortems for every P1", "Corrective action tracking to completion", "Toil measurement and automation", "Monthly reliability review with your teams"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Reliability Assessment", description: "Reviewing incident history, current alerting, on-call arrangements, release process and existing service targets for in-scope services.", outcome: "Reliability baseline and prioritised improvement plan." },
      { step: "02", title: "SLO and Policy Design", description: "Mapping critical user journeys and agreeing SLIs, SLOs and an error budget policy with product and engineering owners.", outcome: "Signed-off SLO catalogue and error budget policy." },
      { step: "03", title: "On-Call Onboarding", description: "Building runbooks, tuning burn-rate alerts, agreeing escalation into your teams and running shadow on-call before taking primary responsibility.", outcome: "Devopstrio SRE engineers live on the 24/7 rotation." },
      { step: "04", title: "Continuous Improvement", description: "Running postmortems, tracking corrective actions, automating toil and reviewing SLO performance with stakeholders each month.", outcome: "Fewer repeat incidents and a measurable reduction in toil." },
      { step: "05", title: "Quarterly Reliability Review", description: "Reviewing SLO attainment, error budget decisions, incident trends and toil levels with product and engineering leads, and adjusting targets where user expectations have changed.", outcome: "SLOs and error budget policy kept aligned with the business." },
      { step: "06", title: "Annual Reliability Roadmap", description: "Prioritising architectural reliability work, resilience testing goals and on-call model changes for the year ahead based on the year's incidents and capacity forecasts.", outcome: "An agreed reliability roadmap funded alongside feature work." },
    ],
    techGroups: [
      { groupName: "SLO and Reliability Signals", technologies: ["Prometheus", "Grafana", "Datadog", "Sloth", "OpenSLO", "Nobl9"] },
      { groupName: "Incident Response and On-Call", technologies: ["PagerDuty", "incident.io", "Jira Service Management", "Statuspage", "Slack", "Microsoft Teams"] },
      { groupName: "Release Safety and Resilience Testing", technologies: ["Argo Rollouts", "Flagger", "LaunchDarkly", "AWS Fault Injection Service", "Azure Chaos Studio", "Chaos Mesh"] },
      { groupName: "Load and Performance Testing", technologies: ["Grafana k6", "Apache JMeter", "Gatling", "Locust"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Contractual availability target for in-scope production services, measured against agreed SLIs.", classification: "contractual" },
      { metric: "< 15 min", label: "P1 Response", description: "Senior SRE engineer engaged on critical incidents within 15 minutes, day or night.", classification: "contractual" },
      { metric: "24/7/365", label: "On-Call Coverage", description: "Follow-the-sun rotation so your own engineers are not woken for every page.", classification: "operational" },
      { metric: "Monthly", label: "SLO Reporting", description: "Clear monthly reporting on SLO attainment and error budget burn for each critical service.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "SLOs mapped to important business services and impact tolerances, with incident records and postmortems that support operational resilience reporting.", complianceTags: ["FCA", "PRA SS1/21", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "24/7 incident response for clinical and patient-facing platforms, with defined escalation paths and documented postmortems for governance review.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Error budgets that let product teams ship quickly while protecting customer SLAs, with on-call cover that scales with the platform rather than the headcount.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Media, Entertainment & Creative",
      clientProfile: "Representative scenario: a UK digital media publisher with 200 staff running a streaming and subscription platform.",
      challenge: "The platform failed under traffic peaks during major live events, and on-call depended on two senior engineers who were paged for every alert. Incidents were fixed in the moment but never analysed, so the same outages recurred.",
      solution: "Devopstrio agreed SLIs and SLOs for playback and sign-in journeys, replaced noisy alerts with SLO burn-rate alerting and took over a 24/7 follow-the-sun on-call rotation. Load tests ahead of scheduled events exposed bottlenecks early, and every major incident produced a blameless postmortem with tracked corrective actions.",
      outcomes: [
        { stat: "24/7/365", label: "Follow-the-sun on-call so internal engineers are no longer paged for every alert" },
        { stat: "< 15 min", label: "Senior SRE engagement on critical incidents" },
        { stat: "Tested", label: "Load tests run against SLO targets ahead of major live events" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "How does Devopstrio collaborate with our internal software engineering team?", answer: "We embed directly with your team via shared Slack/Teams channels, joint sprint reviews, and shared Jira/PagerDuty escalation queues." },
      { question: "What is an error budget and how is it used?", answer: "An error budget is the amount of unreliability an SLO allows over a period. A 99.9% monthly availability SLO, for example, allows roughly 43 minutes of downtime. While budget remains, teams release as normal; when it is spent, the agreed policy shifts effort to reliability work until the service is back within target." },
      { question: "How do you decide what our SLO targets should be?", answer: "We start from critical user journeys and historical performance, then agree targets with product owners that reflect what users actually need. Targets are set slightly tighter than any external SLA and reviewed quarterly as the service and its usage change." },
      { question: "Do you replace our own on-call engineers?", answer: "It depends on the model you choose. We can run the primary rotation 24/7 with escalation into your developers for code changes, share the rotation with your team, or cover nights, weekends and holidays only. Escalation paths are documented during onboarding." },
      { question: "What happens after a major incident?", answer: "Every P1 receives a blameless postmortem covering timeline, impact, contributing factors and corrective actions. Actions are added to the relevant backlog with owners and due dates, and we track them to completion and review recurring causes each quarter." },
    ],
    finalCta: {
      heading: "Make Reliability Measurable",
      description: "Tell us about your production services and recent incidents, and we will assess your current reliability practice and show where SLOs, on-call and postmortems would make the biggest difference.",
      primaryLabel: "Get a Reliability Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an SRE Lead",
      secondaryHref: "/request-consultation",
    },
    relatedServices: ["cloud-observability"],
  },
  {
    id: "cloud-observability",
    slug: "cloud-observability",
    title: "Cloud Observability",
    category: "devops",
    badge: "Metrics, Logs, Traces",
    iconName: "Activity",
    shortDescription:
      "OpenTelemetry instrumentation, correlated metrics, logs and traces, and well-designed dashboards and alerts across Azure, AWS and Google Cloud, with telemetry costs kept under control.",
    slaTier: "Observability Operations - 24/7 Alerting",
    seoTitle: "Cloud Observability Services UK | Devopstrio",
    seoDescription:
      "Cloud observability for Azure, AWS and Google Cloud. OpenTelemetry, correlated metrics, logs and traces, dashboards, alert design and telemetry cost control.",
    heroHeadline: "Cloud Observability Across Azure, AWS and Google Cloud",
    heroSubheadline:
      "See what your systems are doing and why. We instrument your applications with OpenTelemetry, connect metrics, logs and traces, and design dashboards and alerts your engineers can act on.",
    heroCtas: {
      primary: { label: "Get an Observability Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an Observability Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "24/7/365", label: "Alert Monitoring", classification: "operational", disclaimer: "Alerts from the observability platform routed to engineers around the clock.", approved: true },
      { value: "< 15 min", label: "P1 Incident Response", classification: "contractual", disclaimer: "Contractual initial response for priority 1 alerts on managed services.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Instrumentation built on OpenTelemetry so telemetry can be sent to any supported back end.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Telemetry, dashboards and observability accounts remain owned by the client.", approved: true },
    ],
    overviewParagraphs: [
      "Cloud applications are spread across managed services, containers, serverless functions and third-party APIs. When something slows down or fails, basic infrastructure monitoring shows that a CPU is busy, not which request, release or dependency caused the problem. Teams end up searching through separate tools for metrics, logs and traces while customers wait.",
      "Devopstrio builds observability that answers those questions. We instrument services with OpenTelemetry, correlate metrics, logs and traces using shared context, and design dashboards and alerts around user-facing symptoms, using Azure Monitor, Amazon CloudWatch and Google Cloud Observability or platforms such as Grafana, Datadog, Dynatrace and New Relic. SRE practice, SLO ownership and incident response sit with our Site Reliability Engineering (SRE) Services, which build on this telemetry.",
    ],
    challenges: [
      "Metrics, logs and traces held in separate tools with no way to jump from an alert to the request that caused it.",
      "Alert fatigue from hundreds of threshold alerts on infrastructure, while real customer-facing issues go unnoticed.",
      "Applications with little or no instrumentation, so distributed requests cannot be followed across services.",
      "Telemetry bills growing faster than the infrastructure being monitored, driven by verbose logs and high-cardinality metrics.",
    ],
    solutionHeading: "Telemetry Designed to Answer Questions",
    solutionDescription:
      "We decide what you need to know first, then collect the telemetry to answer it. Standard OpenTelemetry instrumentation, consistent resource attributes and a single collection pipeline mean every signal can be correlated, routed and controlled for cost.",
    differentiatorBullets: [
      "OpenTelemetry instrumentation and Collector pipelines, so you can change back end without re-instrumenting",
      "Trace, log and metric correlation using shared trace IDs and resource attributes",
      "Alerts designed around user-facing symptoms and routed to the right owner, with runbook links",
      "Telemetry cost controls built in: sampling, filtering, log tiers and retention policies",
    ],
    capabilities: [
      {
        number: "01",
        title: "OpenTelemetry Instrumentation",
        description: "Adding automatic and manual OpenTelemetry instrumentation to applications, deploying Collectors on VMs and Kubernetes, and standardising semantic conventions and resource attributes.",
        deliverables: ["Instrumentation for priority services", "OpenTelemetry Collector pipelines", "Telemetry naming and attribute standards"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Metrics, Logs and Traces Correlation",
        description: "Connecting signals so engineers can move from a metric spike to the related traces and logs, using Azure Monitor and Application Insights, CloudWatch and X-Ray, Google Cloud Observability or a third-party platform.",
        deliverables: ["Correlated telemetry back end configured", "Service maps and dependency views", "Structured logging guidelines"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Dashboards and Alert Design",
        description: "Building dashboards for each audience, from service owners to operations, and replacing noisy threshold alerts with symptom-based alerts tied to clear ownership and runbooks.",
        deliverables: ["Service and platform dashboards", "Alert catalogue with owners and runbooks", "Alert noise reduction report"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Telemetry Cost Control",
        description: "Reducing observability spend through trace sampling, log filtering at the Collector, lower-cost log tiers, metric cardinality limits and retention policies matched to real use.",
        deliverables: ["Telemetry volume and cost baseline", "Sampling, filtering and retention policies", "Ongoing telemetry cost reporting"],
        iconType: "default",
      },
      { number: "05", title: "Synthetic and Real User Monitoring", description: "Scripted checks that exercise key user journeys and APIs from several regions, combined with browser and mobile real user monitoring, so problems are seen from the customer's side before support calls arrive.", deliverables: ["Synthetic checks for critical journeys and endpoints", "Real user monitoring for web and mobile front ends", "Front-end performance and error dashboards"], iconType: "default" },
      { number: "06", title: "Telemetry Pipeline Governance and Data Masking", description: "Managing OpenTelemetry Collector pipelines as code, redacting personal and sensitive fields before telemetry leaves your environment, and controlling who can query logs and traces in each back end.", deliverables: ["Collector configuration under version control", "Sensitive data redaction and masking rules", "Role-based access to telemetry back ends"], iconType: "default" },
    ],
    inclusions: [
      { title: "Instrument", description: "Collecting the right signals.", items: ["OpenTelemetry SDKs and auto-instrumentation", "Collector deployment and pipelines", "Cloud platform and Kubernetes telemetry", "Synthetic and real user monitoring where needed"] },
      { title: "Visualise", description: "Making telemetry useful.", items: ["Correlated metrics, logs and traces", "Service maps and dependency views", "Role-based dashboards", "Symptom-based alerts with runbook links"] },
      { title: "Operate", description: "Keeping it healthy and affordable.", items: ["24/7 alert routing to engineers", "Instrumentation for new services", "Telemetry cost and volume reporting", "Quarterly alert and dashboard review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Observability Assessment", description: "Reviewing current tools, coverage, alert quality and telemetry cost across your clouds and applications.", outcome: "Coverage gaps, noisy alerts and cost drivers identified." },
      { step: "02", title: "Design", description: "Choosing back ends, defining telemetry standards and agreeing which questions dashboards and alerts must answer.", outcome: "Observability architecture and standards." },
      { step: "03", title: "Instrument and Build", description: "Rolling out OpenTelemetry instrumentation and Collectors, configuring back ends, and building dashboards and alerts for priority services.", outcome: "Correlated telemetry for critical services." },
      { step: "04", title: "Operate and Optimise", description: "Running alerting 24/7, extending coverage to new services, and tuning alerts and telemetry costs.", outcome: "Reliable, affordable observability that keeps pace with change." },
      { step: "05", title: "Quarterly Observability Review", description: "Reviewing alert volumes, unused dashboards, instrumentation coverage and telemetry spend with service owners each quarter, and retiring signals nobody uses.", outcome: "Leaner alerts and dashboards matched to how teams actually work." },
      { step: "06", title: "Observability Roadmap", description: "Planning instrumentation for upcoming services, back-end changes and new telemetry types such as profiling, aligned to your release and platform plans.", outcome: "An agreed roadmap that keeps coverage ahead of change." },
    ],
    techGroups: [
      { groupName: "Cloud-Native Observability", technologies: ["Azure Monitor", "Application Insights", "Amazon CloudWatch", "AWS X-Ray", "Google Cloud Monitoring", "Google Cloud Logging and Trace"] },
      { groupName: "Open Source and Instrumentation", technologies: ["OpenTelemetry", "Prometheus", "Grafana", "Grafana Loki", "Grafana Tempo", "Fluent Bit"] },
      { groupName: "Observability Platforms and Alerting", technologies: ["Datadog", "Dynatrace", "New Relic", "Grafana Cloud", "PagerDuty", "Opsgenie"] },
      { groupName: "Synthetic and Real User Monitoring", technologies: ["Grafana k6", "Checkly", "Amazon CloudWatch Synthetics", "Datadog Synthetic Monitoring", "Sentry"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Alert Monitoring", description: "Alerts routed to engineers around the clock, not left in an inbox.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "OpenTelemetry instrumentation that works with any supported back end.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Your telemetry, dashboards and accounts stay under your control.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Incident Response", description: "Priority 1 alerts on managed services picked up by an engineer within the contractual P1 response time.", classification: "contractual" },
    ],
    industries: [
      { name: "Financial Services", description: "End-to-end tracing of payment and trading journeys, with log retention and access controls that support audit and operational resilience reporting.", complianceTags: ["FCA", "PCI DSS", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Observability for clinical and research systems with sensitive data filtered or masked in the telemetry pipeline before it leaves your environment.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Per-tenant and per-feature visibility into latency and errors, with telemetry costs that scale sensibly as customer numbers grow.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    caseStudy: {
      type: "representative",
      industry: "Retail & E-Commerce",
      clientProfile: "Representative scenario: a UK online retailer running its storefront and checkout on containers and managed services across Azure and AWS.",
      challenge: "Checkout slowdowns during promotions were spotted by customers before engineers, because metrics, logs and traces sat in separate tools with no shared context. Hundreds of infrastructure threshold alerts fired every week, and log ingestion costs were rising faster than traffic.",
      solution: "Devopstrio instrumented the storefront, basket and payment services with OpenTelemetry, routed all signals through a single Collector pipeline and correlated them by trace ID in one back end. Noisy threshold alerts were replaced with symptom-based alerts on checkout latency and errors, synthetic checks covered the purchase journey, and low-value logs were filtered and sampled at the Collector.",
      outcomes: [
        { stat: "24/7/365", label: "Alerting on checkout latency and errors, routed to named owners with runbooks" },
        { stat: "Zero", label: "Re-instrumentation needed if the telemetry back end changes, thanks to OpenTelemetry" },
        { stat: "100%", label: "Of telemetry, dashboards and accounts owned by the retailer" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "How is cloud observability different from your SRE services?", answer: "Cloud observability builds the telemetry: instrumentation, correlated metrics, logs and traces, dashboards and alerts. Our Site Reliability Engineering (SRE) Services use that telemetry to define and own SLOs, manage error budgets, respond to incidents and run postmortems. You can use observability on its own or as the foundation for SRE." },
      { question: "Do you support Azure, AWS and Google Cloud?", answer: "Yes. We work with Azure Monitor and Application Insights, Amazon CloudWatch and X-Ray, and Google Cloud Observability, and because instrumentation is based on OpenTelemetry, telemetry from all three can also be sent to a single platform such as Grafana, Datadog, Dynatrace or New Relic." },
      { question: "Should we use native cloud tools or a third-party platform?", answer: "It depends on your estate. Native tools are well integrated and often cheaper for single-cloud estates. A third-party platform can give one view across several clouds and on-premises systems. We assess coverage, skills and cost, and OpenTelemetry keeps the decision reversible." },
      { question: "How do you keep observability costs under control?", answer: "We measure telemetry volume by source, then apply trace sampling, filter low-value logs at the OpenTelemetry Collector, use lower-cost log tiers and storage classes where queries are infrequent, limit high-cardinality metrics and set retention to match real use." },
      { question: "Do we need to change our application code?", answer: "Often only a little. Auto-instrumentation covers many common languages and frameworks without code changes. We add manual instrumentation where business context is needed, such as custom spans or attributes for key transactions." },
    ],
    finalCta: {
      heading: "See Inside Your Cloud Applications",
      description: "Tell us which tools you use today and where incidents take longest to diagnose, and we will show you how to close the gaps. Start with an observability assessment or a 30-minute call.",
      primaryLabel: "Get an Observability Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an Observability Engineer",
      secondaryHref: "/request-consultation",
    },
    businessChallenges: [
      "Siloed metrics, logs and traces.",
      "Alert fatigue from noisy threshold alerts.",
      "Uninstrumented distributed applications.",
      "Rising telemetry costs.",
    ],
    devopstrioSolution:
      "Cloud observability across Azure, AWS and Google Cloud: OpenTelemetry instrumentation, correlated metrics, logs and traces, dashboards and symptom-based alerts, and telemetry cost control on native or third-party platforms.",
    scopeOfServices: [
      { title: "OpenTelemetry Instrumentation", description: "SDKs, auto-instrumentation and Collector pipelines." },
      { title: "Signal Correlation", description: "Metrics, logs and traces linked through shared context." },
      { title: "Dashboards", description: "Role-based views for service owners and operations." },
      { title: "Alert Design", description: "Symptom-based alerts with owners and runbooks." },
      { title: "Telemetry Cost Control", description: "Sampling, filtering, log tiers and retention." },
      { title: "24/7 Alert Operations", description: "Alerts routed to engineers around the clock." },
    ],
    keyCapabilities: ["OpenTelemetry Instrumentation", "Metrics, Logs & Traces Correlation", "Dashboards & Alert Design", "Telemetry Cost Control"],
    technologies: ["OpenTelemetry", "Azure Monitor", "Amazon CloudWatch", "Google Cloud Observability", "Grafana", "Datadog", "Dynatrace", "New Relic"],
    businessBenefits: [
      { metric: "24/7/365", label: "Alert Monitoring", description: "Alerts routed to engineers around the clock." },
      { metric: "Zero", label: "Vendor Lock-in", description: "OpenTelemetry-based instrumentation." },
      { metric: "100%", label: "Data Ownership", description: "Telemetry and dashboards stay under your control." },
    ],
    relatedServices: ["sre-observability", "managed-devops", "kubernetes-management"],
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
    slaTier: "Device SLA - Next Business Day Dispatch",

    // SEO and Hero
    seoTitle: "Device Lifecycle Management UK | Laptop & MDM Services | Devopstrio",
    seoDescription:
      "End-to-end device lifecycle management. Hardware procurement, zero-touch Intune and Jamf provisioning, asset tracking, and certified secure disposal.",
    heroHeadline: "Complete Workplace Device Lifecycle Management",
    heroSubheadline:
      "Streamline laptop provisioning for remote and hybrid teams. Deliver pre-configured, encrypted, and compliant laptops straight to employee doorsteps worldwide.",
    heroCtas: {
      primary: { label: "Manage Your Devices", href: "/request-it-assessment" },
      secondary: { label: "Schedule Fleet Discovery", href: "/request-consultation" },
    },
    claims: [
      {
        value: "Zero-Touch",
        label: "Automated Device Enrollment",
        classification: "contractual",
        disclaimer: "Laptops ship direct from distributor and auto-configure on first employee login.",
        approved: true,
      },
      {
        value: "100%",
        label: "Mandatory Full-Disk Encryption",
        classification: "contractual",
        disclaimer: "BitLocker and FileVault cryptographic keys escrowed securely in cloud MDM.",
        approved: true,
      },
      {
        value: "Certified",
        label: "WEEE & NIST 800-88 Disposal",
        classification: "operational",
        disclaimer: "Serialized data sanitization certificates provided for all retired storage media.",
        approved: true,
      },
      {
        value: "Real-Time",
        label: "Asset Inventory Telemetry",
        classification: "operational",
        disclaimer: "Continuous automated hardware health, warranty, and configuration tracking.",
        approved: true,
      },
    ],

    // Overview
    overviewParagraphs: [
      "In modern hybrid organizations, deploying and retrieving physical laptops is one of the most time-consuming and error-prone operational bottlenecks. Internal IT technicians spend hours manually downloading software, setting up user profiles, and taping shipping boxes, only to discover weeks later that departing employees never returned company hardware.",
      "Devopstrio transforms device logistics into an automated, zero-touch workflow. Leveraging Windows Autopilot, Apple Business Manager, and cloud Mobile Device Management (Intune & Jamf), factory-sealed laptops ship directly to employee doorsteps anywhere in the world and automatically configure with corporate security policies upon first power-on.",
    ],
    challenges: [
      "Hours of manual technician time spent installing applications, imaging drives, and setting up individual laptops.",
      "Lengthy onboarding delays where remote new hires wait up to a week for functioning corporate hardware.",
      "Loss of tracking and inventory visibility over remote equipment when staff leave or relocate across different cities.",
      "Failure to securely erase retired hard drives, creating catastrophic GDPR data leak liabilities and regulatory fines.",
    ],
    solutionHeading: "End-to-End Automated Device Logistics",
    solutionDescription:
      "Devopstrio automates the entire device journey from factory procurement to certified decommissioning. Using Windows Autopilot and Apple Business Manager, enterprise hardware is pre-enrolled and delivered straight to employee doorsteps, configuring automatically in minutes.",
    differentiatorBullets: [
      "True zero-touch provisioning: factory-sealed boxes ship directly to employee doorsteps",
      "Unified multi-platform MDM policy enforcement across Windows, macOS, iOS, and Android",
      "Proactive automated hardware refresh cycles eliminating out-of-warranty technical failures",
      "Certified WEEE and NIST 800-88 data sanitization with serialized destruction certificates",
    ],

    // Capabilities (6 Technical Workstreams)
    capabilities: [
      {
        number: "01",
        title: "Zero-Touch Provisioning (Autopilot & ABM)",
        description:
          "Pre-registration of hardware serial numbers into Windows Autopilot and Apple Business Manager so machines self-configure upon unboxing and Wi-Fi connection.",
        deliverables: [
          "Direct distributor-to-doorstep international delivery",
          "Automated corporate identity and Wi-Fi profile enrollment",
          "Silent installation of enterprise application stacks",
        ],
        iconType: "lifecycle",
      },
      {
        number: "02",
        title: "Unified Mobile Device Management (MDM)",
        description:
          "Centralized policy enforcement across Windows and macOS fleets using Microsoft Intune and Jamf Pro. Standardized configurations and continuous compliance auditing.",
        deliverables: [
          "Mandatory BitLocker and FileVault full-disk encryption",
          "Conditional Access restrictions for non-compliant endpoints",
          "Silent operating system and application update rings",
        ],
        iconType: "endpoint",
      },
      {
        number: "03",
        title: "Hardware Procurement & Staged Warehousing",
        description:
          "Tier-1 vendor procurement with bulk purchasing discounts, pre-configuration asset tagging, and secure buffer stock warehousing for emergency next-day dispatch.",
        deliverables: [
          "Standardized enterprise hardware catalogs (Dell, Lenovo, Apple)",
          "Pre-etched corporate asset tags and barcode integration",
          "Emergency loaner pool storage and rapid swap-out dispatch",
        ],
        iconType: "helpdesk",
      },
      {
        number: "04",
        title: "Continuous Endpoint Telemetry & Asset Tracking",
        description:
          "Automated live inventory tracking documenting serial numbers, assigned users, physical locations, warranty expiry dates, and battery health metrics.",
        deliverables: [
          "Real-time asset registry synchronized with Active Directory",
          "Proactive warranty expiration and hardware refresh alerts",
          "Software license entitlement and shadow IT detection",
        ],
        iconType: "identity",
      },
      {
        number: "05",
        title: "Secure Remote Cryptographic Wipe & Locking",
        description:
          "Emergency response capabilities to instantly isolate, remotely lock, or cryptographically wipe compromised, lost, or stolen mobile devices anywhere on earth.",
        deliverables: [
          "Instant remote cryptographic sanitize commands via MDM",
          "Automated device quarantine upon failed login thresholds",
          "Audit logs confirming cryptographic erasure compliance",
        ],
        iconType: "security",
      },
      {
        number: "06",
        title: "Certified WEEE & NIST 800-88 Decommissioning",
        description:
          "Environmentally responsible, WEEE-compliant equipment collection, secure multi-pass disk erasure, and certified recycling with legal destruction documentation.",
        deliverables: [
          "Insured prepaid courier collection boxes for remote offboarders",
          "NIST 800-88 compliant multi-pass data sanitization",
          "Serialized certificates of destruction for regulatory audits",
        ],
        iconType: "patching",
      },
    ],

    // Inclusions
    inclusions: [
      {
        title: "Procurement & Zero-Touch Deployment",
        description: "Frictionless hardware logistics from factory to employee.",
        items: [
          "Standardized device catalog curation (Apple, Dell, Lenovo, HP)",
          "Direct distributor enrollment into Windows Autopilot and Apple Business Manager",
          "Insured domestic and international courier delivery direct to employee doorsteps",
          "Zero-touch employee self-setup completed in under 30 minutes on first boot",
          "Asset tagging, serial recording, and automated directory assignment",
        ],
      },
      {
        title: "Fleet Management & Security Compliance",
        description: "Continuous operational stewardship throughout the hardware lifespan.",
        items: [
          "Unified Endpoint Management via Microsoft Intune and Jamf Pro",
          "Mandatory full-disk encryption enforcement (BitLocker & FileVault)",
          "Automated out-of-hours security patching and application updates",
          "Live hardware health telemetry, battery diagnostics, and warranty tracking",
          "Remote emergency cryptographic locking and wiping for lost or stolen laptops",
        ],
      },
      {
        title: "Offboarding, Refresh & Certified Disposal",
        description: "Safe equipment recovery and environmentally compliant retirement.",
        items: [
          "Automated prepaid courier collection boxes dispatched to departing employees",
          "Complete hardware testing, cosmetic grading, and secure storage in loaner pool",
          "3-year rolling hardware refresh roadmaps to prevent technical obsolescence",
          "NIST 800-88 multi-pass data sanitization and physical shredding",
          "Serialized WEEE recycling documentation and GDPR destruction certificates",
        ],
      },
    ],

    // Lifecycle
    lifecycleSteps: [
      {
        step: "01",
        title: "Standardization & Catalog Curation",
        description:
          "Definition of approved role-based laptop models, peripherals, and base software configurations across your entire workforce.",
        outcome: "Approved Enterprise Hardware Catalog",
      },
      {
        step: "02",
        title: "MDM Profile Engineering",
        description:
          "Configuration of cloud management policies in Microsoft Intune and Apple Business Manager, ensuring Zero-Trust security compliance.",
        outcome: "Automated Cloud Enrollment Blueprint",
      },
      {
        step: "03",
        title: "Distributor Staging & Pre-Enrollment",
        description:
          "Hardware serial numbers are registered into your corporate tenant before leaving the factory warehouse with zero technician touch.",
        outcome: "Pre-Configured Global Hardware Pipeline",
      },
      {
        step: "04",
        title: "Direct Doorstep Courier Delivery",
        description:
          "Factory-sealed laptops ship directly to employee doorsteps. Upon first login with corporate credentials, corporate profiles install automatically.",
        outcome: "Day-One Productive Remote Employees",
      },
      {
        step: "05",
        title: "Active Asset Telemetry & Support",
        description:
          "Continuous tracking of device health, warranty status, disk encryption, and automated patch rollouts throughout the hardware lifecycle.",
        outcome: "100% Compliant Active Device Fleet",
      },
      {
        step: "06",
        title: "Secure Recovery & Certified Sanitization",
        description:
          "Prepaid insured return logistics collect hardware upon offboarding. Retired drives undergo NIST 800-88 sanitization with serialized destruction certificates.",
        outcome: "GDPR Compliant Asset Decommissioning",
      },
    ],

    // Technology
    techGroups: [
      {
        groupName: "Zero-Touch Provisioning",
        technologies: ["Windows Autopilot", "Apple Business Manager", "Dell ProDeploy", "Lenovo AutoPilot"],
      },
      {
        groupName: "Unified Endpoint MDM",
        technologies: ["Microsoft Intune", "Jamf Pro", "Microsoft Entra ID", "VMware Workspace ONE"],
      },
      {
        groupName: "Security & Encryption",
        technologies: ["BitLocker Drive Encryption", "Apple FileVault", "SentinelOne EDR", "TPM 2.0 Attestation"],
      },
      {
        groupName: "Asset Tracking & Disposal",
        technologies: ["NinjaOne Asset Intelligence", "Blancco Certified Erasure", "WEEE Recycling", "Snipe-IT"],
      },
    ],

    // Benefits
    benefits: [
      {
        metric: "Zero-Touch",
        label: "Rapid Onboarding Setup",
        description:
          "Contractual deployment workflow auto-configuring laptops on first login without internal IT touch.",
        classification: "contractual",
      },
      {
        metric: "100%",
        label: "Mandatory Encryption",
        description:
          "Enforced BitLocker and FileVault encryption with keys escrowed in cloud directories.",
        classification: "contractual",
      },
      {
        metric: "Real-Time",
        label: "Automated Asset Tracking",
        description:
          "Continuous visibility over all remote hardware, warranty dates, and assigned employee profiles.",
        classification: "operational",
      },
      {
        metric: "Certified",
        label: "WEEE & NIST Disposal",
        description:
          "Serialized proof of data sanitization eliminating GDPR regulatory data leakage penalties.",
        classification: "operational",
      },
    ],

    // Industries
    industries: [
      {
        name: "Financial Services & FinTech",
        slug: "financial-services",
        description:
          "Mandatory disk encryption, tamper-resistant TPM chips, and strict asset tracking for regulatory compliance.",
        complianceTags: ["FCA Compliant", "BitLocker Enforced", "Audit Trail"],
        iconType: "finance",
      },
      {
        name: "Healthcare & Life Sciences",
        slug: "healthcare",
        description:
          "Secure remote wiping and certified disk sanitization protecting clinical patient confidentiality.",
        complianceTags: ["UK GDPR / NHS DSPT", "Cryptographic Wipe", "WEEE Certified"],
        iconType: "healthcare",
      },
      {
        name: "Legal & Professional Services",
        slug: "professional-services",
        description:
          "Guaranteed loaner pools and next-business-day swap-outs keeping fee-earners productive anywhere.",
        complianceTags: ["Next-Day Swap", "Zero-Touch", "Confidentiality"],
        iconType: "legal",
      },
      {
        name: "High-Growth Tech & SaaS",
        slug: "technology-software",
        description:
          "Global laptop courier delivery for international remote developers without office staging delays.",
        complianceTags: ["Global Delivery", "Mac & PC MDM", "Fast Scaling"],
        iconType: "tech",
      },
    ],

    // Case study (P0 Content Governance compliant: representative operational blueprint)
    caseStudy: {
      type: "representative",
      industry: "International SaaS Organization",
      clientProfile: "Representative Operational Blueprint (350 Laptops across UK, EU, and US)",
      challenge:
        "The company was hiring 15-20 remote engineers per month across 6 countries. The London office had become a shipping room with technicians manually unboxing laptops, imaging drives for 4 hours each, and incurring high courier delays that left new hires idle on their first week.",
      solution:
        "Devopstrio deployed Windows Autopilot and Apple Business Manager integrated with Microsoft Intune. Factory-sealed laptops now ship directly from regional distributors to employee doorsteps, configuring in under 30 minutes with corporate security baselines.",
      outcomes: [
        {
          stat: "25 Min",
          label: "Average employee self-onboarding time achieved from unboxing to full productive setup",
        },
        {
          stat: "100%",
          label: "Remote workstation fleet compliance with full-disk encryption and automated security baselines",
        },
        {
          stat: "Zero",
          label: "Technician hours spent unboxing, manual imaging, or handling physical courier boxes in-house",
        },
      ],
      authorizationVerified: false,
    },

    // FAQs
    faqs: [
      {
        question: "How does zero-touch provisioning work in practice?",
        answer:
          "When you order hardware through Devopstrio, the manufacturer or distributor registers the hardware serial numbers into your Windows Autopilot or Apple Business Manager account before shipping. The sealed box delivers directly to the employee. When they power it on and connect to Wi-Fi, it recognizes your company, requires their corporate login, and automatically downloads approved applications and security policies.",
      },
      {
        question: "Can we support both Windows PCs and Apple Macs?",
        answer:
          "Yes. We operate unified multi-platform MDM using Microsoft Intune for Windows and Jamf Pro for macOS. This ensures identical Zero-Trust security baselines, disk encryption, and compliance monitoring across your entire heterogeneous fleet.",
      },
      {
        question: "How do you handle hardware returns when remote employees leave?",
        answer:
          "We manage the entire offboarding return process. We dispatch an insured, custom-padded return box with prepaid courier labels directly to the departing employee's residence. Upon collection, hardware returns to our secure facility for diagnostics, cosmetic grading, and data sanitization.",
      },
      {
        question: "What happens if an employee loses a laptop or it gets stolen?",
        answer:
          "Because all managed devices have BitLocker or FileVault full-disk encryption enforced with keys stored in cloud MDM, the physical storage is unreadable without authorization. Our team can immediately issue an emergency remote cryptographic wipe or lock command the moment the loss is reported.",
      },
      {
        question: "Do you provide proof of data destruction for retired hardware?",
        answer:
          "Yes. All decommissioned storage drives undergo NIST 800-88 compliant multi-pass software sanitization or physical degaussing and shredding. We issue serialized destruction certificates for every individual drive to satisfy GDPR, ISO 27001, and external auditor requirements.",
      },
      {
        question: "Can we purchase hardware through Devopstrio or use our existing vendors?",
        answer:
          "You can do both. You can leverage Devopstrio's bulk tier-1 distributor agreements with Dell, Lenovo, HP, and Apple for discounted pricing, or we can integrate zero-touch enrollment directly into your existing hardware purchasing channels.",
      },
    ],

    // Conversion
    finalCta: {
      heading: "Ready to Streamline Your Hardware Operations with Device Lifecycle Management?",
      description:
        "Schedule an obligation-free 30-minute architecture review with our London-based principal engineers or request a workplace fleet audit.",
      primaryLabel: "Manage Your Devices",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Schedule Fleet Discovery",
      secondaryHref: "/request-consultation",
    },

    // Base catalogue fields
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
    technologies: ["Microsoft Intune", "Apple Business Manager", "Jamf Pro", "Dell ProDeploy", "Lenovo AutoPilot"],
    businessBenefits: [
      { metric: "Zero-Touch", label: "Automated Onboarding", description: "Employees enter email on unboxing and laptop automatically configures itself." },
      { metric: "100%", label: "GDPR Compliance", description: "Serialized destruction certificates provided for all decommissioned storage." },
      { metric: "Real-Time", label: "Asset Visibility", description: "Continuous tracking of remote device health, warranty, and location." },
    ],
  },
  {
    id: "co-managed-it-services",
    slug: "co-managed-it-services",
    title: "Co-Managed IT Services",
    category: "it-management",
    badge: "Partner With Your IT Team",
    iconName: "Users",
    shortDescription:
      "Extend your in-house IT team with Devopstrio engineers, tooling, and out-of-hours cover. You keep control; we fill the gaps in skills, capacity, and coverage.",
    slaTier: "Co-Managed SLA - Shared Service Desk",
    seoTitle: "Co-Managed IT Services UK | Support for In-House IT Teams | Devopstrio",
    seoDescription:
      "Co-managed IT support for UK businesses with an internal IT team. Shared service desk, out-of-hours cover, RMM and security tooling, and senior escalation engineers.",
    heroHeadline: "Co-Managed IT That Works Alongside Your In-House Team",
    heroSubheadline:
      "Keep your internal IT staff focused on strategic projects while Devopstrio handles first-line tickets, out-of-hours monitoring, patching, and specialist escalations.",
    heroCtas: {
      primary: { label: "Discuss Co-Managed IT", href: "/request-consultation" },
      secondary: { label: "Request an IT Assessment", href: "/request-it-assessment" },
    },
    claims: [
      { value: "24/7/365", label: "Out-of-Hours Cover", classification: "operational", disclaimer: "Monitoring and incident response outside your team's working hours for in-scope systems, as agreed in the responsibility matrix.", approved: true },
      { value: "< 15 min", label: "P1 Response", classification: "contractual", disclaimer: "Time from a P1 ticket or critical alert to engineer engagement, as defined in the co-managed service agreement.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Microsoft 365 tenants, Entra ID, licences and administrative ownership remain with the client; Devopstrio works through delegated, auditable access.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Documentation, scripts and configuration are shared with your team, and the service can be scaled back or ended without losing operational knowledge.", approved: true },
    ],
    overviewParagraphs: [
      "Many organisations have a capable internal IT team that is simply too small for everything asked of it. The same two or three people handle password resets, new starters, patching, security alerts, supplier calls and the projects the business actually wants delivered. Holidays and sickness leave gaps, nobody watches systems overnight, and specialist skills in security, cloud and Microsoft 365 are hard to keep current.",
      "Devopstrio's co-managed IT service adds capacity, tooling and expertise without taking control away from your team. We agree a responsibility matrix with your IT lead, work in a shared ticket queue, provide our monitoring, patching and endpoint security platforms, and supply first-line, out-of-hours and senior escalation engineers. Your team keeps ownership of decisions and relationships with the business; we take on the work that stops them making progress.",
    ],
    challenges: [
      "Internal IT staff spending most of the week on routine tickets, leaving strategic projects permanently behind schedule.",
      "Single points of failure where one person holds the knowledge for a critical system and there is no cover when they are away.",
      "Security alerts, failed backups and patch failures going unnoticed overnight and at weekends.",
      "Difficulty justifying enterprise RMM, PSA and EDR licences and the skills to run them for a small team.",
    ],
    solutionHeading: "Extra Capacity Without Losing Control",
    solutionDescription:
      "We fit around your team rather than replacing it. Responsibilities are written down, tickets flow through one queue, escalations follow agreed paths, and your IT lead sees every action we take through shared reporting.",
    differentiatorBullets: [
      "A written RACI matrix agreed with your IT lead and reviewed every quarter",
      "One shared ticket queue, in your service desk tool or ours, with clear hand-offs",
      "Enterprise RMM, patching and endpoint security tooling included rather than licensed separately",
      "Senior cloud, security and Microsoft 365 engineers available for escalation and projects",
    ],
    capabilities: [
      {
        number: "01",
        title: "Shared Service Desk and Ticket Overflow",
        description: "First-line user support for password resets, access requests, software issues and how-to questions, plus overflow handling during busy periods, with defined hand-offs to your internal team.",
        deliverables: ["Shared ticket queue with agreed categories and priorities", "First-line resolution and documented hand-offs", "Monthly ticket volume and resolution report"],
        iconType: "helpdesk",
      },
      {
        number: "02",
        title: "Out-of-Hours and Holiday Cover",
        description: "Evening, weekend and bank holiday monitoring of servers, backups and security alerts, with incident response and escalation to your on-call contact only when a decision is needed.",
        deliverables: ["Out-of-hours alert triage and incident response", "Holiday and absence cover rota", "Morning hand-over summary of overnight events"],
        iconType: "default",
      },
      {
        number: "03",
        title: "Monitoring, Patching and Endpoint Security Tooling",
        description: "Access to our RMM, patch management and Microsoft Defender for Endpoint operations, configured for your estate and shared with your team so both sides see the same data.",
        deliverables: ["RMM agent deployment and alert thresholds", "Patch rings and monthly compliance report", "Endpoint threat alert triage and containment"],
        iconType: "patching",
      },
      {
        number: "04",
        title: "Specialist Escalation and Project Support",
        description: "Senior engineers for complex Microsoft 365, Entra ID, Intune, Azure and security issues, and extra hands for projects such as migrations, tenant hardening and device refreshes.",
        deliverables: ["Named escalation engineers by specialism", "Project scoping and delivery support", "Knowledge transfer and runbooks for your team"],
        iconType: "security",
      },
      { number: "05", title: "Joiners, Movers and Leavers Administration", description: "Processing new starters, role changes and leavers against an agreed checklist, covering Entra ID accounts, Microsoft 365 licences, group membership, device enrolment and access removal, with your team approving exceptions.", deliverables: ["Agreed joiner, mover and leaver checklists", "Account, licence and access changes logged per request", "Monthly licence and stale account report"], iconType: "default" },
      { number: "06", title: "Shared Documentation and Runbooks", description: "Building and maintaining one shared record of systems, configurations, suppliers and procedures, so knowledge no longer sits with one person and either team can pick up any task.", deliverables: ["Shared documentation platform with agreed structure", "Runbooks for recurring and critical tasks", "Quarterly documentation accuracy review"], iconType: "default" },
    ],
    inclusions: [
      { title: "Agree", description: "Setting clear responsibilities.", items: ["RACI responsibility matrix", "Escalation paths and contacts", "Ticket categories and priorities", "Delegated, auditable admin access"] },
      { title: "Support", description: "Sharing the daily workload.", items: ["First-line service desk and overflow", "Out-of-hours and holiday cover", "RMM monitoring and patching", "Endpoint security alert triage"] },
      { title: "Strengthen", description: "Building your team's capability.", items: ["Senior specialist escalation", "Project delivery support", "Shared documentation and runbooks", "Quarterly service review with your IT lead"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery and Gap Analysis", description: "Reviewing your team's workload, systems, tooling, coverage gaps and skills with your IT lead.", outcome: "Clear picture of where co-managed support adds most value." },
      { step: "02", title: "Responsibility Matrix", description: "Agreeing who owns each task, how tickets are routed and how escalations work in and out of hours.", outcome: "Signed-off RACI matrix and escalation policy." },
      { step: "03", title: "Onboarding and Tooling", description: "Connecting to your service desk, deploying RMM and security agents, documenting key systems and running a supervised hand-over period.", outcome: "Shared queue and tooling live with both teams trained." },
      { step: "04", title: "Review and Adjust", description: "Monthly reporting and quarterly reviews to rebalance responsibilities as your team and business change.", outcome: "A partnership that evolves with your IT priorities." },
      { step: "05", title: "Annual Service Planning", description: "Reviewing a year of ticket trends, coverage and project demand with your IT lead and planning tooling, skills and capacity for the year ahead.", outcome: "An agreed annual plan for how the partnership supports your IT priorities." },
      { step: "06", title: "Scale or Hand Back", description: "Taking on more work during recruitment gaps or growth, or returning tasks to your team as it expands, with documentation and a supervised hand-back for anything that moves.", outcome: "Responsibilities change without losing knowledge or service quality." },
    ],
    techGroups: [
      { groupName: "Service Desk and RMM", technologies: ["ConnectWise", "NinjaOne", "Jira Service Management", "Freshservice"] },
      { groupName: "Microsoft 365 and Identity", technologies: ["Microsoft 365", "Entra ID", "Microsoft Intune", "Exchange Online", "SharePoint Online"] },
      { groupName: "Security and Backup", technologies: ["Microsoft Defender for Endpoint", "Microsoft Defender for Office 365", "Microsoft Sentinel", "Veeam", "Datto"] },
      { groupName: "Documentation and Remote Access", technologies: ["IT Glue", "Hudu", "Confluence", "ConnectWise ScreenConnect", "TeamViewer"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Cover Without New Hires", description: "Out-of-hours, weekend and holiday cover without recruiting additional staff.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Response", description: "Critical issues picked up by an engineer within 15 minutes.", classification: "contractual" },
      { metric: "100%", label: "Tenant Sovereignty", description: "Your tenants, licences and admin ownership stay with your organisation.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Documentation, scripts and configuration are shared, so the service can be scaled back without losing knowledge.", classification: "operational" },
    ],
    industries: [
      { name: "Legal & Professional Services", description: "Supporting small internal IT teams through busy periods and out of hours, with document management, practice systems and client confidentiality kept under your firm's control.", complianceTags: ["SRA", "Cyber Essentials", "UK GDPR"], iconType: "legal" },
      { name: "Financial Services", description: "Adding out-of-hours cover and security expertise to in-house teams, with documented responsibilities and audit trails that support operational resilience and supplier oversight.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Extra service desk capacity and specialist escalation for healthcare IT teams, with access controls and data handling aligned to NHS and research requirements.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
    ],
    businessChallenges: [
      "Small internal IT teams stretched between daily tickets and strategic projects.",
      "No out-of-hours, holiday, or sickness cover for business-critical systems.",
      "Skills gaps in cybersecurity, cloud, and Microsoft 365 administration.",
      "Expensive enterprise tooling (RMM, PSA, EDR) that is hard to justify for a small team.",
    ],
    devopstrioSolution:
      "Devopstrio agrees a clear responsibility matrix with your IT lead, then plugs into your existing processes. We share a single ticketing queue, provide our RMM, patching, and security tooling, and supply first-line, out-of-hours, and senior escalation engineers, so your team keeps ownership without carrying every task alone.",
    scopeOfServices: [
      { title: "Shared Service Desk & Ticket Overflow", description: "First-line user support and ticket overflow handled by our team, with clear hand-offs to your staff." },
      { title: "Out-of-Hours & Holiday Cover", description: "Evening, weekend, and holiday monitoring and incident response so your team can switch off." },
      { title: "Tooling Access (RMM, Patching, EDR)", description: "Use our enterprise monitoring, patch management, and endpoint security platforms without buying licences." },
      { title: "Specialist Escalation & Project Support", description: "Senior cloud, security, and Microsoft 365 engineers available for complex issues and projects." },
    ],
    keyCapabilities: [
      "Agreed RACI Responsibility Matrix",
      "Shared Ticketing & Reporting",
      "Out-of-Hours & Holiday Cover",
      "Senior Cloud & Security Escalation",
    ],
    technologies: ["ConnectWise", "NinjaOne", "Microsoft Intune", "Microsoft Defender for Endpoint", "Microsoft 365", "Entra ID"],
    businessBenefits: [
      { metric: "24/7", label: "Coverage Without New Hires", description: "Out-of-hours and holiday cover without recruiting additional staff." },
      { metric: "Shared", label: "Enterprise Tooling", description: "Access to RMM, patching, and security platforms included in the service." },
      { metric: "More Time", label: "For Strategic Work", description: "Your IT team spends less time on routine tickets and more on business projects." },
    ],
    caseStudy: {
      type: "representative",
      industry: "Education & Academia",
      clientProfile: "Representative scenario: a UK multi-academy trust with a small central IT team supporting several schools.",
      challenge: "The central IT team spent most of each week on password resets, device issues and new starter requests, leaving a Microsoft 365 and Intune rollout permanently behind schedule. Nobody monitored servers, backups or security alerts in the evenings or during school holidays, and key system knowledge sat with one engineer.",
      solution: "Devopstrio agreed a responsibility matrix with the trust's IT lead, joined its existing ticket queue for first-line support and overflow, and deployed RMM, patching and Microsoft Defender for Endpoint tooling shared with the internal team. Out-of-hours and holiday cover was added for in-scope systems, senior engineers supported the Intune rollout, and core systems were documented in a shared runbook library.",
      outcomes: [
        { stat: "24/7/365", label: "Out-of-hours and holiday cover for in-scope servers, backups and security alerts" },
        { stat: "< 15 min", label: "P1 response target under the co-managed service agreement" },
        { stat: "100%", label: "Tenant and admin ownership retained by the trust, with delegated, auditable access" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What is the difference between co-managed and fully outsourced IT?", answer: "With co-managed IT your internal team stays in place and keeps ownership. We support them with extra capacity, tooling, and specialist skills. Fully outsourced IT means Devopstrio runs your entire IT function." },
      { question: "Who decides which tasks you handle?", answer: "We agree a responsibility matrix with your IT lead during onboarding and review it regularly, so everyone knows who owns each task." },
      { question: "Can we use our existing ticketing system?", answer: "Yes. We can work inside your existing service desk tool or provide ours, depending on what suits your team." },
      { question: "How do you access our systems?", answer: "Through named, delegated admin accounts with multi-factor authentication and least-privilege roles, such as Microsoft 365 granular delegated admin privileges. All actions are logged, and your IT lead can review or revoke access at any time." },
      { question: "Can we change the scope as our team grows or shrinks?", answer: "Yes. The responsibility matrix is reviewed quarterly, and we can take on more work during recruitment gaps or hand tasks back as your team expands, with documentation provided for anything we return." },
    ],
    finalCta: {
      heading: "Give Your IT Team Room to Breathe",
      description: "Tell us where your team is stretched and we will map out a co-managed arrangement that covers the gaps while you stay in control. Start with an IT assessment or a short call.",
      primaryLabel: "Request an IT Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Discuss Co-Managed IT",
      secondaryHref: "/request-consultation",
    },
    relatedServices: ["outsourced-it-support", "it-support-services", "remote-monitoring-management"],
  },
  {
    id: "remote-monitoring-management",
    slug: "remote-monitoring-management",
    title: "Remote Monitoring & Management (RMM)",
    category: "it-management",
    badge: "Proactive 24/7 Monitoring",
    iconName: "Activity",
    shortDescription:
      "24/7 monitoring of servers, laptops, and network devices with automated alerting, patching, and self-healing scripts that fix problems before users notice.",
    slaTier: "RMM SLA - 24/7 Alerting",
    seoTitle: "Remote Monitoring & Management (RMM) Services UK | Devopstrio",
    seoDescription:
      "Managed RMM for UK businesses. 24/7 device and server monitoring, automated patch management, alert triage, and self-healing remediation scripts.",
    heroHeadline: "Remote Monitoring & Management That Prevents Downtime",
    heroSubheadline:
      "We watch every server, laptop, and network device around the clock, patch them automatically, and resolve common faults before they become outages.",
    heroCtas: {
      primary: { label: "Start Proactive Monitoring", href: "/request-it-assessment" },
      secondary: { label: "Talk to an Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "24/7/365", label: "Device and Server Monitoring", classification: "operational", disclaimer: "Continuous automated monitoring of enrolled devices with engineer alert triage around the clock.", approved: true },
      { value: "< 15 min", label: "P1 Alert Response", classification: "contractual", disclaimer: "Time from a P1 alert on an in-scope server or critical device to engineer engagement, as defined in the service agreement.", approved: true },
      { value: "Monthly", label: "Health and Patch Reports", classification: "operational", disclaimer: "Device health, patch compliance and recurring issue reports issued every month.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Devices, Intune and Entra ID tenants and asset data remain owned by the client; inventory and reports can be exported at any time.", approved: true },
    ],
    overviewParagraphs: [
      "Most IT outages give warning signs long before users notice: a disk slowly filling, a service that keeps restarting, a backup that has failed three nights running, a server fan reporting a fault, or a laptop that has missed months of security updates. Without monitoring, these signals go unseen until something breaks and someone raises a ticket.",
      "Devopstrio's RMM service puts a lightweight agent on every server, desktop and laptop and watches them around the clock. We tune thresholds to your environment so alerts mean something, triage them 24/7, patch operating systems and third-party applications on an agreed schedule, and run self-healing scripts for common faults. You get a live asset inventory and a monthly report showing device health, patch compliance and recurring problems.",
    ],
    challenges: [
      "Faults discovered only when users call, turning small, fixable warnings into avoidable downtime.",
      "Patching done manually and inconsistently, leaving devices months behind on operating system and browser updates.",
      "No reliable inventory of hardware, warranties, installed software or device health across the estate.",
      "Monitoring tools generating so many untuned alerts that real problems are lost in the noise.",
    ],
    solutionHeading: "Problems Found and Fixed Before Users Notice",
    solutionDescription:
      "We combine automated monitoring with engineers who act on it. Thresholds are tuned to your estate, common faults are fixed by script, patches follow tested rings, and anything that needs a person is triaged around the clock.",
    differentiatorBullets: [
      "Monitoring thresholds tuned to each device role so alerts are actionable rather than noisy",
      "Patch approval rings that test updates on a pilot group before wider rollout",
      "Self-healing scripts for common faults such as stopped services, full temp folders and stuck print spoolers",
      "Engineers triaging alerts 24/7, routed to our team, yours or both",
    ],
    capabilities: [
      {
        number: "01",
        title: "24/7 Device and Server Monitoring",
        description: "Agent-based health checks for CPU, memory, disk, services, event logs and hardware sensors across Windows, macOS and Linux, plus SNMP monitoring of supported network devices.",
        deliverables: ["Agent deployment across servers and endpoints", "Role-based monitoring policies and thresholds", "Backup job and critical service checks"],
        iconType: "endpoint",
      },
      {
        number: "02",
        title: "Automated Patch Management",
        description: "Scheduled operating system and third-party application patching with pilot and production rings, maintenance windows, reboot control and reporting on failures.",
        deliverables: ["Patch policy with pilot and production rings", "Third-party application update catalogue", "Monthly patch compliance report"],
        iconType: "patching",
      },
      {
        number: "03",
        title: "Alert Triage and Self-Healing Automation",
        description: "Engineers triage alerts around the clock while PowerShell and shell scripts automatically resolve common faults, raising a ticket only when human action is required.",
        deliverables: ["24/7 alert triage and ticket creation", "Self-healing script library for common faults", "Alert tuning reviews to reduce noise"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Asset Inventory and Health Reporting",
        description: "A live inventory of hardware, warranty status, installed software and configuration, with monthly reports on device health, patch status and recurring issues.",
        deliverables: ["Live hardware and software inventory", "Warranty and end-of-life tracking", "Monthly device health and trend report"],
        iconType: "lifecycle",
      },
      { number: "05", title: "Software Deployment and Configuration Baselines", description: "Pushing approved applications and configuration to devices through the RMM platform and Intune, and checking each device against a standard baseline so drift is detected and corrected automatically.", deliverables: ["Approved software catalogue and deployment packages", "Configuration baseline per device role", "Drift detection and automatic correction"], iconType: "default" },
      { number: "06", title: "Secure Remote Access and Scheduled Maintenance", description: "Logged, multi-factor remote sessions for engineers to fix issues without a site visit, plus scheduled maintenance tasks such as disk clean-up, log rotation and service restarts run outside working hours.", deliverables: ["MFA-protected remote access with session logging", "Scheduled maintenance task library", "Maintenance run results in the monthly report"], iconType: "default" },
    ],
    inclusions: [
      { title: "Monitor", description: "Watching every device.", items: ["Server, desktop and laptop agents", "Disk, CPU, memory and service checks", "Hardware sensor and event log alerts", "Backup job status monitoring"] },
      { title: "Maintain", description: "Keeping devices current.", items: ["Operating system patching", "Third-party application updates", "Pilot and production patch rings", "Maintenance windows and reboot control"] },
      { title: "Resolve", description: "Fixing problems quickly.", items: ["24/7 engineer alert triage", "Self-healing remediation scripts", "Live asset inventory", "Monthly health and compliance report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery and Agent Rollout", description: "Identifying servers, endpoints and network devices, then deploying RMM agents through Intune, group policy or scripted install.", outcome: "Every in-scope device reporting into the RMM platform." },
      { step: "02", title: "Policy and Threshold Tuning", description: "Applying role-based monitoring policies and adjusting thresholds over the first weeks to remove noisy alerts.", outcome: "Actionable alerts with agreed routing and priorities." },
      { step: "03", title: "Patch Ring Setup", description: "Agreeing maintenance windows, pilot groups and approval rules for operating system and third-party patches.", outcome: "Automated, scheduled patch cycles with reporting." },
      { step: "04", title: "Ongoing Operations and Reporting", description: "24/7 alert triage, self-healing automation and monthly reviews of device health, patch compliance and recurring issues.", outcome: "Fewer user-reported faults and a steadily healthier estate." },
      { step: "05", title: "Quarterly Health and Lifecycle Review", description: "Reviewing device health trends, warranty expiry and end-of-life operating systems each quarter and recommending which devices to repair, upgrade or replace.", outcome: "A forward hardware replacement plan based on real device data." },
      { step: "06", title: "Automation Expansion", description: "Analysing recurring alerts and tickets and turning the most common fixes into new self-healing scripts and maintenance tasks.", outcome: "A growing share of faults resolved automatically without user impact." },
    ],
    techGroups: [
      { groupName: "RMM Platforms", technologies: ["NinjaOne", "ConnectWise Automate", "Datto RMM", "N-able N-central"] },
      { groupName: "Microsoft Endpoint and Server", technologies: ["Microsoft Intune", "Windows Server", "Windows Autopatch", "Group Policy", "Microsoft Defender for Endpoint"] },
      { groupName: "Automation and Scripting", technologies: ["PowerShell", "Bash", "Python", "SNMP", "Microsoft Graph API"] },
      { groupName: "Remote Access and Software Deployment", technologies: ["ConnectWise ScreenConnect", "TeamViewer", "Splashtop", "Chocolatey", "Windows Package Manager"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Proactive Monitoring", description: "Faults detected and triaged around the clock, not when users complain.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Alert Response", description: "Critical server and device alerts picked up by an engineer within 15 minutes.", classification: "contractual" },
      { metric: "Monthly", label: "Compliance Reporting", description: "Clear evidence of patch status and device health for audits and insurers.", classification: "operational" },
      { metric: "100%", label: "Tenant Sovereignty", description: "Your devices, tenants and asset data stay yours, with inventory and reports exportable at any time.", classification: "operational" },
    ],
    industries: [
      { name: "Legal & Professional Services", description: "Keeping fee-earner laptops and practice management servers patched and healthy, with patch compliance reports that support Cyber Essentials and client security questionnaires.", complianceTags: ["Cyber Essentials Plus", "SRA", "UK GDPR"], iconType: "legal" },
      { name: "Financial Services", description: "Continuous monitoring and documented patch cycles across servers and endpoints, giving evidence for operational resilience and vulnerability management controls.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Proactive monitoring of clinical workstations and servers, with patching scheduled around clinic hours and reporting aligned to NHS security standards.", complianceTags: ["NHS DSPT", "Cyber Essentials"], iconType: "healthcare" },
    ],
    businessChallenges: [
      "IT problems only discovered when users report them, leading to avoidable downtime.",
      "Inconsistent patching leaving devices exposed to known vulnerabilities.",
      "No visibility of disk space, hardware health, or backup status across devices.",
      "Too many noisy alerts and no one available to triage them out of hours.",
    ],
    devopstrioSolution:
      "Devopstrio deploys a lightweight RMM agent to every endpoint and server, then tunes monitoring thresholds to your environment. Our engineers triage alerts 24/7, apply approved patches on a schedule, and run automated remediation scripts for common faults, with monthly health reports for your team.",
    scopeOfServices: [
      { title: "24/7 Device & Server Monitoring", description: "CPU, memory, disk, service, and hardware health checks across Windows, macOS, and Linux." },
      { title: "Automated Patch Management", description: "Scheduled OS and third-party application patching with approval rings and reporting." },
      { title: "Alert Triage & Self-Healing Automation", description: "Engineers triage alerts around the clock, and scripts fix common issues automatically." },
      { title: "Asset Inventory & Health Reporting", description: "Live hardware and software inventory with monthly health and patch compliance reports." },
    ],
    keyCapabilities: [
      "Windows, macOS & Linux Agents",
      "Automated OS & Third-Party Patching",
      "24/7 Engineer Alert Triage",
      "Monthly Health & Compliance Reports",
    ],
    technologies: ["NinjaOne", "ConnectWise Automate", "Datto RMM", "Microsoft Intune", "PowerShell", "Windows Server"],
    businessBenefits: [
      { metric: "24/7", label: "Proactive Monitoring", description: "Issues detected and triaged around the clock, not when users complain." },
      { metric: "Automated", label: "Patch Cycles", description: "Regular, scheduled patching reduces exposure to known vulnerabilities." },
      { metric: "Monthly", label: "Health Reports", description: "Clear visibility of device health, patch status, and recurring issues." },
    ],
    caseStudy: {
      type: "representative",
      industry: "Construction & Real Estate",
      clientProfile: "Representative scenario: a UK construction contractor with head office servers and laptops used across many temporary site offices.",
      challenge: "Site laptops rarely connected to the office network, so they fell months behind on Windows and browser updates and nobody knew which devices were out of date. Faults such as full disks and failed backups on head office servers were only discovered when users raised tickets.",
      solution: "Devopstrio deployed RMM agents to every server and laptop through Intune so devices reported in over any internet connection, applied role-based monitoring policies and tuned thresholds to remove noise. Operating system and third-party patches moved through pilot and production rings, self-healing scripts handled common faults, and a live inventory tracked warranty and end-of-life status.",
      outcomes: [
        { stat: "24/7/365", label: "Monitoring and engineer alert triage for servers and site laptops" },
        { stat: "Monthly", label: "Patch compliance and device health reports for the board and insurers" },
        { stat: "100%", label: "Of in-scope devices visible in a live hardware and software inventory" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "What does RMM monitor?", answer: "Servers, laptops, desktops, and supported network devices, including CPU, memory, disk space, services, hardware health, and patch status." },
      { question: "Will the RMM agent slow down our devices?", answer: "No. The agent is lightweight and runs checks in the background with minimal impact on performance." },
      { question: "Can RMM be used alongside our in-house IT team?", answer: "Yes. Many clients use our RMM as part of a co-managed IT arrangement, with alerts routed to their own team, ours, or both." },
      { question: "How do you stop patches from breaking things?", answer: "Updates go to a pilot group first and move to the wider estate only after a soak period with no reported issues. Maintenance windows and reboot rules are agreed with you, and problematic updates can be paused or rolled back across all devices from the RMM console." },
      { question: "Do you patch third-party applications as well as Windows?", answer: "Yes. Alongside Windows, macOS and Linux updates we patch common third-party applications such as browsers, PDF readers, Java runtimes and collaboration tools, which are frequent targets for attackers." },
    ],
    finalCta: {
      heading: "Stop Finding Out About Problems From Your Users",
      description: "Let us baseline the health and patch status of your servers and devices, then show you how 24/7 monitoring and automated maintenance would catch issues before they cause downtime.",
      primaryLabel: "Start Proactive Monitoring",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an Engineer",
      secondaryHref: "/request-consultation",
    },
    relatedServices: ["co-managed-it-services", "managed-it-services", "it-support-services"],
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
    seoTitle: "Managed AI Operations (AIOps) Services UK | Devopstrio",
    seoDescription:
      "Deploy and operate enterprise AI workflows with production AIOps. LLM inference infrastructure, prompt caching, vector DBs, and 24/7 SLA telemetry.",
    heroHeadline: "Enterprise Managed AI Operations & Infrastructure",
    heroSubheadline:
      "Take enterprise AI from proof-of-concept into reliable 24/7 production. Devopstrio operates your GPU clusters, vector databases, LLM gateways, and model observability.",
    heroCtas: {
      primary: { label: "Get an AI Operations Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to an AI Platform Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "24/7/365", label: "Production AI Operations", classification: "operational", disclaimer: "Round-the-clock monitoring and incident response for in-scope inference, retrieval and gateway services.", approved: true },
      { value: "< 15 min", label: "P1 Incident Response", classification: "contractual", disclaimer: "Time from a P1 alert on an in-scope production AI service to engineer engagement, as defined in the service agreement.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Cloud accounts, model endpoints, vector stores, prompts and data remain in the client's own subscriptions and tenancy.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Platforms are built on open-source serving and gateway components and documented Infrastructure as Code that the client owns.", approved: true },
    ],
    overviewParagraphs: [
      "Generative AI pilots are usually built to prove an idea, not to run a business process. Once they reach production, the gaps show quickly: GPU capacity paid for around the clock but used for a few hours a day, latency that varies with load and provider rate limits, retrieval quality that degrades as document stores grow, token spend that nobody can attribute, and uncertainty about what data reaches which model.",
      "Devopstrio's Managed AI Operations service runs the infrastructure behind your AI applications. We operate GPU inference clusters and model serving, manage vector databases for retrieval-augmented generation, run LLM gateways with routing, caching and fallback, and monitor latency, cost, quality and guardrail events in real time. Whether you use hosted models through Azure OpenAI, Amazon Bedrock or Vertex AI, or self-hosted open-weight models, everything stays inside your own cloud accounts.",
    ],
    challenges: [
      "GPU nodes running at full cost overnight and at weekends while inference demand sits near zero.",
      "Unpredictable response times and failed requests when a model provider hits rate limits or has an outage.",
      "Retrieval quality and answer accuracy drifting as vector indexes grow and source documents change.",
      "No clear view of which prompts and data reach which models, creating data protection and leakage concerns.",
    ],
    solutionHeading: "AI Workloads Run Like Production Systems",
    solutionDescription:
      "We apply the same operational discipline to AI that mature teams apply to any critical service: capacity that scales with demand, routing that survives provider failures, telemetry for latency, cost and quality, and guardrails that keep sensitive data where it belongs.",
    differentiatorBullets: [
      "GPU autoscaling and scheduling tuned to real demand rather than peak estimates",
      "LLM gateway with model routing, semantic caching and automatic fallback between providers",
      "Per-application telemetry for latency, token cost, retrieval quality and guardrail events",
      "Self-hosted and hosted models run entirely inside your own cloud accounts and network boundary",
    ],
    capabilities: [
      {
        number: "01",
        title: "GPU Cluster and Inference Scaling",
        description: "Operating NVIDIA GPU node pools on AWS, Azure and Google Cloud with demand-based autoscaling, spot capacity where suitable, and high-throughput serving engines such as vLLM for open-weight models.",
        deliverables: ["GPU node pool autoscaling and scheduling policy", "Model serving deployment with vLLM or Triton", "Capacity and utilisation report per model"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Vector Database Operations",
        description: "Running Pinecone, Qdrant, Milvus or pgvector for retrieval-augmented generation, including index design, sharding, replication, backup and re-indexing as source content changes.",
        deliverables: ["Index and sharding design for RAG workloads", "High-availability and backup configuration", "Re-indexing and embedding refresh pipelines"],
        iconType: "default",
      },
      {
        number: "03",
        title: "LLM Gateway and Model Routing",
        description: "Deploying a central gateway that handles authentication, rate limiting, prompt caching, model routing and automatic fallback between providers, so applications keep working when a single model or region fails.",
        deliverables: ["Gateway with per-application keys and quotas", "Fallback routing between hosted and self-hosted models", "Prompt and semantic caching configuration"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Model Telemetry and Guardrail Monitoring",
        description: "Tracing every request for latency, token usage and cost, evaluating retrieval and answer quality over time, and monitoring guardrail events such as PII detection, prompt injection attempts and content filter blocks.",
        deliverables: ["Latency, token and cost dashboards per application", "Quality evaluation and drift alerts", "Guardrail event monitoring and response runbooks"],
        iconType: "default",
      },
      { number: "05", title: "Model Version and Release Management", description: "Rolling out new model versions, prompt templates and embedding models through staged releases with evaluation gates, canary traffic and fast rollback, and tracking provider deprecation dates so nothing breaks unexpectedly.", deliverables: ["Model and endpoint inventory with version history", "Evaluation gates and canary release process", "Provider deprecation and retirement tracking"], iconType: "default" },
      { number: "06", title: "AI Platform Access and Network Security", description: "Securing the AI platform with private endpoints, workload identity, managed secrets and least-privilege access to models, vector stores and logs, with every administrative and inference request recorded for audit.", deliverables: ["Private networking and endpoint configuration", "Identity, secrets and access policy for AI services", "Audit logging for administrative and inference activity"], iconType: "default" },
    ],
    inclusions: [
      { title: "Infrastructure", description: "Running the compute and data layer.", items: ["GPU node pools and autoscaling", "Model serving for open-weight models", "Vector database clusters", "Infrastructure as Code in your accounts"] },
      { title: "Platform", description: "Making models reliable to consume.", items: ["LLM gateway and per-application quotas", "Model routing and provider fallback", "Prompt and semantic caching", "Secrets and private networking"] },
      { title: "Operations", description: "Keeping AI services healthy.", items: ["24/7 monitoring and incident response", "Latency, cost and quality telemetry", "Guardrail and data leakage monitoring", "Monthly AI operations review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "AI Workload Assessment", description: "Reviewing current models, providers, GPU usage, retrieval pipelines, data flows and costs for in-scope AI applications.", outcome: "Baseline of reliability, cost and data exposure risks." },
      { step: "02", title: "Platform Design", description: "Designing serving, gateway, vector storage, networking and telemetry architecture inside your cloud accounts.", outcome: "Approved target architecture and operating model." },
      { step: "03", title: "Build and Migration", description: "Deploying the platform through Infrastructure as Code and moving applications onto the gateway and managed retrieval stack.", outcome: "Production AI services running on a managed platform." },
      { step: "04", title: "Operate and Optimise", description: "24/7 monitoring, incident response, capacity tuning, cost reviews and quality evaluation as usage grows.", outcome: "Reliable AI services with controlled, attributable spend." },
      { step: "05", title: "Quarterly Model and Provider Review", description: "Reviewing model quality, latency, cost and provider changes each quarter, and testing newer or smaller models against your evaluation sets before recommending a switch.", outcome: "Evidence-based decisions on which models each application should use." },
      { step: "06", title: "Platform Roadmap", description: "Planning capacity, new AI applications, regional expansion and regulatory changes into an agreed roadmap for the platform.", outcome: "An AI platform that is ready for the next wave of use cases." },
    ],
    techGroups: [
      { groupName: "Model Serving and GPU Compute", technologies: ["NVIDIA CUDA", "vLLM", "NVIDIA Triton Inference Server", "KServe", "Kubernetes", "Ollama"] },
      { groupName: "Models and Retrieval", technologies: ["Azure OpenAI", "AWS Bedrock", "Google Vertex AI", "Pinecone", "Qdrant", "Milvus", "pgvector"] },
      { groupName: "Gateway, Telemetry and Guardrails", technologies: ["LiteLLM", "Langfuse", "OpenTelemetry", "Azure AI Content Safety", "Amazon Bedrock Guardrails", "NVIDIA NeMo Guardrails"] },
      { groupName: "Infrastructure and Delivery", technologies: ["Terraform", "Helm", "Argo CD", "Karpenter", "HashiCorp Vault"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Production Coverage", description: "AI services monitored and supported around the clock, not just during office hours.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Models, prompts, vector stores and data stay in your own cloud accounts.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open-source serving and gateway components, with Infrastructure as Code you own.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Incident Response", description: "Priority 1 alerts on production AI services picked up by an engineer within the contractual P1 response time.", classification: "contractual" },
    ],
    industries: [
      { name: "Financial Services", description: "Running AI assistants and document intelligence inside private cloud boundaries, with request logging, guardrails and model inventories that support model risk and data protection oversight.", complianceTags: ["FCA", "ISO 27001", "EU AI Act"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Operating clinical documentation and research AI workloads with patient data kept in approved UK regions and PII detection on every request.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Scaling AI features for customers with predictable latency, per-tenant cost attribution and provider fallback that protects product SLAs.", complianceTags: ["SOC 2 Type II", "ISO 42001"], iconType: "tech" },
    ],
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
    caseStudy: {
      type: "representative",
      industry: "Legal & Professional Services",
      clientProfile: "Representative scenario: a UK law firm running a document review assistant and internal knowledge search built on retrieval-augmented generation.",
      challenge: "The pilot assistant called a hosted model directly from the application, so provider rate limits caused failed requests during busy periods and there was no record of which client documents reached which model. Search quality was slipping as the vector index grew, and GPU nodes for an open-weight model ran at full cost overnight.",
      solution: "Devopstrio placed an LLM gateway in front of all model calls with per-application quotas, prompt caching and fallback to a self-hosted model, accessed through private endpoints inside the firm's own cloud account. Guardrails redacted personal data and logged every request, the vector database was re-sharded with scheduled re-indexing, and GPU node pools scaled down outside working hours.",
      outcomes: [
        { stat: "24/7/365", label: "Monitoring and incident response for the gateway, retrieval and inference services" },
        { stat: "100%", label: "Of prompts, documents and vector stores kept in the firm's own cloud account" },
        { stat: "Logged", label: "Every inference request and guardrail event recorded for audit" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Can you help us run open-source models privately inside our own cloud?", answer: "Yes. We deploy and manage self-hosted open models (Llama 3, Mistral, DeepSeek) inside your private Azure or AWS VPC with zero data leaving your perimeter." },
      { question: "Do you build our AI applications as well as running them?", answer: "Our focus is the operational platform: GPU compute, model serving, vector databases, gateways, telemetry and guardrails. We work alongside your developers or application partner, who own prompts, application logic and user experience." },
      { question: "How do you keep GPU costs under control?", answer: "We scale GPU node pools with demand, scale to zero where latency allows, use spot capacity for batch and evaluation jobs, right-size models to the task, and cache repeated prompts at the gateway. Token and GPU spend are attributed per application so owners can see what they are paying for." },
      { question: "What happens if a model provider has an outage or rate-limits us?", answer: "The LLM gateway routes requests to an agreed fallback, such as another region, another hosted model or a self-hosted open-weight model, based on rules we set with you. Failovers are logged and alerted so the team knows when it happens." },
      { question: "How do you stop sensitive data reaching models it should not?", answer: "Requests pass through guardrails that detect and redact personal data, block prompt injection patterns and enforce content policies before reaching a model. Hosted models are accessed through private endpoints in your own accounts, and all requests are logged for audit." },
    ],
    finalCta: {
      heading: "Run Your AI Workloads With Production Discipline",
      description: "Share how your AI applications are built and hosted today and we will assess reliability, cost and data exposure, then show what a managed AI operations platform would look like in your cloud.",
      primaryLabel: "Get an AI Operations Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to an AI Platform Engineer",
      secondaryHref: "/request-consultation",
    },
  },
  {
    id: "managed-hosting",
    slug: "managed-hosting",
    title: "Managed Hosting Services",
    category: "infrastructure",
    badge: "UK Tier III+ Data Centres",
    iconName: "Server",
    shortDescription:
      "Enterprise managed hosting services, dedicated physical bare metal, private cloud clusters, and high-availability colocation in certified UK data centres with 99.999% uptime.",
    seoTitle: "Managed Hosting Services UK | Dedicated & Private Cloud | Devopstrio",
    seoDescription:
      "Managed hosting in UK Tier III+ data centres. Dedicated bare-metal servers, private cloud clusters, colocation, and 24/7 UK-based engineering support.",
    heroHeadline: "Enterprise Managed Hosting Services in Certified UK Data Centres",
    heroSubheadline:
      "Ultra-low latency, 99.999% guaranteed power & network uptime, and 24/7/365 hands-on UK engineering. Dedicated bare metal, private cloud, and high-availability clustered hosting.",
    heroCtas: {
      primary: { label: "Get a Hosting Assessment", href: "/request-it-assessment" },
      secondary: { label: "Talk to a Hosting Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "99.999%", label: "Power and Network Uptime", classification: "contractual", disclaimer: "Power and network availability commitment for hosted infrastructure, as defined in the managed hosting service agreement; excludes client-side application faults and planned maintenance.", approved: true },
      { value: "< 15 min", label: "Critical Hardware Replacement", classification: "contractual", disclaimer: "Target for engaging on-site engineers and swapping a failed critical component from hot spares, as defined in the service agreement.", approved: true },
      { value: "24/7/365", label: "UK Network Operations", classification: "operational", disclaimer: "UK-based network operations and on-site remote hands available around the clock.", approved: true },
      { value: "Zero", label: "Variable Bandwidth Fees", classification: "operational", disclaimer: "Hosting is billed at a predictable flat monthly rate without per-gigabyte egress charges for committed bandwidth.", approved: true },
    ],
    overviewParagraphs: [
      "Not every workload belongs in the public cloud. Large databases, steady high-throughput applications, latency-sensitive trading and e-commerce platforms, and systems bound by UK data residency rules often run more predictably and more cheaply on dedicated hardware. The difficulty is running that hardware well: redundant power and networking, spare parts, firmware, hypervisors, storage and engineers who can attend a rack at three in the morning.",
      "Devopstrio's managed hosting service provides dedicated bare-metal servers, private cloud clusters and colocation in carrier-neutral Tier III+ data centres in London and Slough. Our engineers manage the full physical and virtual stack, from power, switching and storage arrays through to hypervisors and backup, with 24/7 monitoring, hot spare components on site and a flat monthly price without variable bandwidth charges.",
    ],
    challenges: [
      "Unpredictable public cloud bills driven by egress charges and storage I/O for data-heavy workloads.",
      "Performance variability from shared, multi-tenant infrastructure affecting databases and latency-sensitive applications.",
      "Ageing on-premise server rooms without redundant power, cooling, fire suppression or controlled physical access.",
      "Regulatory or contractual requirements to keep data on UK-hosted infrastructure with clear physical controls.",
    ],
    solutionHeading: "Dedicated Infrastructure Without the Hardware Burden",
    solutionDescription:
      "You get the performance, isolation and cost predictability of dedicated hardware, while we take care of the facilities, hardware lifecycle, networking, virtualisation and backup that make it reliable.",
    differentiatorBullets: [
      "Carrier-neutral Tier III+ facilities in London and Slough with redundant A+B power feeds",
      "Hot spare components held on site with UK engineers available 24/7 for hardware swaps",
      "Predictable flat-rate monthly pricing without per-gigabyte egress charges",
      "Hybrid connectivity to Azure and AWS so dedicated and public cloud workloads can work together",
    ],
    capabilities: [
      {
        number: "01",
        title: "Dedicated Bare Metal Server Management",
        description: "Specifying, racking and managing Dell PowerEdge and HPE ProLiant servers with hardware RAID, dual power supplies, firmware lifecycle and proactive replacement driven by hardware telemetry.",
        deliverables: ["Server build specification and capacity plan", "Firmware and BIOS lifecycle management", "Hardware health monitoring with hot spare replacement"],
        iconType: "default",
      },
      {
        number: "02",
        title: "Private Cloud and Virtual Data Centre",
        description: "Isolated VMware ESXi or Proxmox VE clusters on dedicated hosts with shared SAN storage, high availability, live migration and network micro-segmentation.",
        deliverables: ["Dedicated hypervisor cluster with HA configuration", "Pure Storage array provisioning and snapshots", "Network segmentation and firewall policy"],
        iconType: "default",
      },
      {
        number: "03",
        title: "High-Traffic and E-Commerce Hosting",
        description: "Load-balanced, PCI-DSS aligned hosting for Magento and other transactional platforms, protected by Cloudflare Magic Transit DDoS mitigation and tuned for peak trading periods.",
        deliverables: ["Load-balanced web and database architecture", "Cloudflare Magic Transit DDoS protection", "Peak trading capacity and performance testing"],
        iconType: "default",
      },
      {
        number: "04",
        title: "Colocation and 24/7 Remote Hands",
        description: "Rack space and secure caged areas for your own equipment, with on-site engineers available around the clock for cabling, reboots, hardware swaps and installation work.",
        deliverables: ["Rack, power and cross-connect provisioning", "24/7 remote hands with ticketed work records", "Physical access control and visitor management"],
        iconType: "default",
      },
      { number: "05", title: "Hybrid Connectivity to Public Cloud", description: "Private links between hosted infrastructure and Azure or AWS through ExpressRoute and Direct Connect partners or site-to-site VPN, with routing and firewall policy designed so dedicated databases and cloud applications work as one estate.", deliverables: ["Hybrid connectivity design and provisioning", "Routing and firewall policy between environments", "Link health monitoring and failover testing"], iconType: "default" },
      { number: "06", title: "Hosting Platform Hardening and Compliance Evidence", description: "Hardening hypervisors, management interfaces and out-of-band controllers, restricting administrative access, and supplying physical access logs and configuration records to support your audits.", deliverables: ["Hypervisor and management interface hardening", "Restricted, logged administrative access", "Physical access and configuration evidence pack"], iconType: "default" },
    ],
    inclusions: [
      { title: "Facilities", description: "Secure, resilient UK data centres.", items: ["Tier III+ London and Slough facilities", "Redundant A+B power feeds", "Biometric access and secure cages", "Multi-homed BGP network routes"] },
      { title: "Infrastructure", description: "Managed hardware and virtualisation.", items: ["Dedicated bare-metal servers", "VMware ESXi or Proxmox VE clusters", "Enterprise SAN storage", "Veeam backup and replication"] },
      { title: "Operations", description: "Engineering around the clock.", items: ["24/7 UK network operations", "Hot spare hardware replacement", "Firmware and hypervisor patching", "Monthly capacity and health reports"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Workload and Requirements Review", description: "Assessing performance, storage, connectivity, compliance and resilience requirements for the workloads to be hosted.", outcome: "Agreed hosting specification and service levels." },
      { step: "02", title: "Design and Build", description: "Specifying servers, storage and networking, then racking, cabling and configuring hardware and hypervisors in the data centre.", outcome: "Production-ready dedicated or private cloud environment." },
      { step: "03", title: "Migration", description: "Moving workloads from on-premise or public cloud using replication and planned cut-over windows with tested rollback.", outcome: "Workloads live in the managed hosting environment." },
      { step: "04", title: "Managed Operations", description: "24/7 monitoring, hardware replacement, patching, backup verification and monthly capacity reviews.", outcome: "Stable, predictable hosting with clear reporting." },
      { step: "05", title: "Quarterly Capacity and Hardware Review", description: "Reviewing compute, storage and bandwidth trends alongside hardware warranty and firmware status each quarter, and planning expansions before limits are reached.", outcome: "Capacity added ahead of demand rather than during an incident." },
      { step: "06", title: "Hardware Refresh Planning", description: "Planning the replacement of servers and storage approaching end of support, including staged migration onto new hardware within the same facility.", outcome: "A scheduled refresh roadmap with no unplanned hardware end-of-life." },
    ],
    techGroups: [
      { groupName: "Compute and Storage", technologies: ["Dell PowerEdge", "HPE ProLiant", "Pure Storage", "Hardware RAID"] },
      { groupName: "Virtualisation and Backup", technologies: ["VMware ESXi", "Proxmox VE", "Veeam Enterprise", "Linux KVM"] },
      { groupName: "Network and Protection", technologies: ["Cisco Nexus", "Cloudflare Magic Transit", "BGP", "LINX", "LONAP"] },
      { groupName: "Hybrid Connectivity and Management", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "Dell iDRAC", "HPE iLO", "Fortinet FortiGate"] },
    ],
    benefits: [
      { metric: "99.999%", label: "Power and Network Uptime", description: "Redundant A+B power feeds and multi-homed BGP network routes.", classification: "contractual" },
      { metric: "< 15 min", label: "Hardware Replacement", description: "On-site hot spare components swapped quickly after a telemetry alert.", classification: "contractual" },
      { metric: "35%+", label: "TCO Savings vs Public Cloud", description: "Representative saving for steady, data-heavy workloads from flat-rate pricing without variable bandwidth fees; results vary by workload.", classification: "representative" },
      { metric: "24/7/365", label: "UK Network Operations", description: "UK-based network operations and on-site remote hands available around the clock.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "UK-hosted dedicated infrastructure for trading, payments and core systems, with low-latency peering, physical access controls and PCI-DSS aligned environments.", complianceTags: ["FCA", "PCI DSS", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Dedicated, UK-resident hosting for clinical systems and research data, with isolated environments and backup that support data protection obligations.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Bare-metal and private cloud capacity for data-heavy SaaS platforms, cutting egress costs and noisy-neighbour contention while keeping hybrid links to public cloud.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    businessChallenges: [
      "Public cloud noisy neighbor contention, volatile I/O latency, and unpredictable monthly egress bills.",
      "Legacy on-premise server rooms vulnerable to power cuts, cooling failures, and unmonitored physical security.",
      "Strict data sovereignty, PCI-DSS, or government regulations demanding UK-hosted infrastructure.",
      "Lack of 24/7 physical hands-and-eyes engineering to resolve hardware faults during off-hours.",
    ],
    devopstrioSolution:
      "Devopstrio Managed Hosting delivers enterprise dedicated servers and private cloud clusters hosted in carrier-neutral Tier III+ UK data centres (London and Slough). Our senior engineers manage physical hardware, redundant network switches, hypervisors, and storage arrays with guaranteed 99.999% availability and proactive hardware replacement.",
    scopeOfServices: [
      { title: "Dedicated Bare Metal Server Management", description: "Custom-configured enterprise Dell PowerEdge and HPE ProLiant servers with hardware RAID and dual redundant power supplies." },
      { title: "Private Cloud & Virtual Data Centre (VDC)", description: "Isolated VMware ESXi and Proxmox VE private clusters with dedicated SAN storage and micro-segmentation." },
      { title: "E-Commerce & High-Traffic Magento Hosting", description: "PCI-DSS Level 1 compliant hosting with Cloudflare Magic Transit DDoS shielding, capable of absorbing massive traffic spikes." },
      { title: "UK Data Centre Colocation & 24/7 Remote Hands", description: "Physical rack space, secure biometric cages, and certified UK engineers on site 24/7 for hardware triage." },
    ],
    keyCapabilities: ["Tier III+ London & Slough Facilities", "99.999% Power & Network Availability SLA", "< 15 Min Critical Hardware Replacement", "PCI-DSS Level 1 & ISO 27001 Certified Facilities", "Direct LINX / LONAP 10Gbps Peering", "24/7/365 UK-Based Network Operations (NOC)"],
    technologies: ["Dell PowerEdge", "HPE ProLiant", "VMware ESXi", "Proxmox VE", "Cisco Nexus", "Pure Storage", "Cloudflare Magic Transit", "Veeam Enterprise"],
    businessBenefits: [
      { metric: "99.999%", label: "Power & Network Uptime", description: "Redundant A+B power feeds and multi-homed BGP network routes." },
      { metric: "< 15 min", label: "Hardware Replacement", description: "On-site hot spare components swapped immediately upon telemetry alert." },
      { metric: "35%+", label: "TCO Savings vs Public Cloud", description: "Zero variable bandwidth fees and predictable flat-rate monthly hosting." },
    ],
    slaTier: "Enterprise Hosting - 99.999% SLA",
    caseStudy: {
      type: "representative",
      industry: "Logistics & Supply Chain",
      clientProfile: "Representative scenario: a UK logistics operator running a large warehouse management database and tracking platform.",
      challenge: "The warehouse management database ran on ageing servers in a head office comms room without redundant power or cooling, and moving it to public cloud had produced high storage I/O and egress estimates. Hardware faults outside working hours waited until the next morning for an engineer.",
      solution: "Devopstrio moved the database onto dedicated bare-metal servers and the application tier onto a private VMware cluster in a Tier III+ UK facility, replicating data with Veeam and cutting over in a planned window with tested rollback. A private link to Azure connected the hosted database to the operator's cloud-based customer portal, and hot spares and on-site engineers covered hardware faults around the clock.",
      outcomes: [
        { stat: "24/7/365", label: "UK network operations and on-site remote hands for hosted infrastructure" },
        { stat: "< 15 min", label: "Target for engaging engineers on a failed critical hardware component" },
        { stat: "Zero", label: "Variable bandwidth fees under flat-rate monthly hosting" },
      ],
      authorizationVerified: false,
    },
    faqs: [
      { question: "Where are your data centres located?", answer: "Our primary facilities are carrier-neutral Tier III+ data centres located in London Docklands and Slough, offering ultra-low latency connections to the City of London and Europe." },
      { question: "Is your managed hosting compliant with PCI-DSS?", answer: "Yes. Our physical data centres, network infrastructure, and virtualization platforms comply with PCI-DSS Level 1, ISO 27001, and Cyber Essentials Plus." },
      { question: "How does managed hosting compare with AWS or Azure for high-throughput applications?", answer: "For predictable, data-heavy workloads and database clusters, dedicated bare-metal hosting eliminates virtual noisy-neighbor contention and cuts bandwidth egress costs by up to 50% compared to public hyperscalers." },
      { question: "Can managed hosting connect to our Azure or AWS environments?", answer: "Yes. We provide private connectivity to Azure and AWS through ExpressRoute and Direct Connect partners or site-to-site VPN, so dedicated databases and public cloud applications can operate as one hybrid estate." },
      { question: "How do you migrate workloads into the data centre?", answer: "We replicate servers and data using tools such as Veeam ahead of time, test the new environment, then cut over in an agreed maintenance window with a documented rollback plan, keeping downtime to a minimum." },
    ],
    finalCta: {
      heading: "Host Critical Workloads on Dedicated UK Infrastructure",
      description: "Tell us about the workloads you want to host and we will recommend a dedicated, private cloud or colocation design with predictable monthly pricing and UK engineering support.",
      primaryLabel: "Get a Hosting Assessment",
      primaryHref: "/request-it-assessment",
      secondaryLabel: "Talk to a Hosting Engineer",
      secondaryHref: "/request-consultation",
    },
  },

  {
    id: "azure-virtual-desktop",
    slug: "azure-virtual-desktop",
    title: "Azure Virtual Desktop (AVD) Managed Services",
    category: "cloud",
    badge: "Microsoft Solutions Partner | Cloud VDI",
    iconName: "Monitor",
    shortDescription:
      "Fully managed Azure Virtual Desktop (AVD) environments with Windows 11 multi-session, FSLogix user profile containers, GPU workloads, automated scaling, and 24/7 endpoint operations.",
    seoTitle: "Azure Virtual Desktop (AVD) Managed Services | Devopstrio",
    seoDescription:
      "Certified Azure Virtual Desktop (AVD) managed services UK. Multi-session Windows 11 host pool management, FSLogix profiles, auto-scaling, and secure VDI.",
    heroHeadline: "Enterprise Azure Virtual Desktop (AVD) Managed Services",
    heroSubheadline:
      "Deliver secure, ultra-responsive virtual Windows 11 desktops and remote apps to your global workforce anywhere, backed by certified Microsoft Azure specialists and 24/7 proactive endpoint management.",
    businessChallenges: [
      "Fragmented remote work infrastructure with sluggish legacy VPNs, unpatched laptops, and inconsistent user experience.",
      "Prohibitive compute costs from unoptimized session hosts running 24/7 during off-peak hours and weekends.",
      "User profile corruption, slow logon times, and Outlook indexing issues across shared virtual desktop pools.",
      "Complex compliance requirements around protecting corporate IP on remote and BYOD personal devices.",
    ],
    devopstrioSolution:
      "Devopstrio designs, deploys, and operates enterprise Azure Virtual Desktop (AVD) environments at scale. We implement Windows 11 Enterprise multi-session, FSLogix profile containers hosted on high-throughput Azure Files/NetApp, automated session host scaling policies to slash compute bills by up to 55%, and conditional access policies enforcing Zero-Trust security.",
    scopeOfServices: [
      { title: "Windows 11 Multi-Session Architecture & Host Pool Management", description: "Configuring pooled and personal host clusters with optimized golden images, automated patch pipelines, and resource monitoring." },
      { title: "FSLogix Profile Container & Azure Files Optimization", description: "Sub-second logon times using high-IOPS Azure Files Premium or Azure NetApp Files with cloud cache resiliency." },
      { title: "Automated Scaling & Cost Optimization Engine", description: "Dynamic scaling plans that automatically deallocate idle session hosts during off-peak hours and spin up capacity before the morning rush." },
      { title: "RemoteApp Streaming & Legacy Application Publishing", description: "Securely publishing line-of-business ERP, CRM, and accounting desktop applications without exposing underlying VM infrastructure." },
      { title: "Zero-Trust Security & Conditional Access", description: "Enforcing Microsoft Entra ID multifactor authentication (MFA), device compliance checks, screen capture protection, and watermarking." },
      { title: "24/7 Desktop Telemetry & User Experience Monitoring", description: "Real-time tracking of round-trip latency, frame rate drops, CPU contention, and proactive session resolution via Azure Monitor." },
    ],
    keyCapabilities: ["Windows 11 Multi-Session Pools", "FSLogix Cloud Cache Architecture", "Automated Auto-Scaling & Deallocation", "GPU Acceleration (NV-Series VMs)", "Azure Virtual Desktop Insights & Telemetry", "Zero-Trust Conditional Access & MFA"],
    technologies: ["Azure Virtual Desktop", "FSLogix", "Windows 11 Enterprise", "Azure Files Premium", "Microsoft Entra ID", "Azure Monitor Insights", "Terraform", "Intune"],
    businessBenefits: [
      { metric: "50-60%", label: "Host Compute Cost Reduction", description: "Automated off-peak deallocation and dynamic host scaling." },
      { metric: "< 15s", label: "Average Desktop Logon Time", description: "High-performance FSLogix profile container caching." },
      { metric: "99.99%", label: "AVD Gateway Availability", description: "Redundant Microsoft cloud control plane with multi-region failover." },
    ],
    slaTier: "Enterprise VDI - P1 < 15 min",
    faqs: [
      { question: "What is the difference between Azure Virtual Desktop and traditional RDS?", answer: "Azure Virtual Desktop provides native Windows 11 Enterprise multi-session capability (allowing multiple users to share a single VM while maintaining isolated user sessions), direct integration with Microsoft 365 Apps, and eliminates the need to manage gateway, broker, and web access servers." },
      { question: "How does AVD reduce cloud costs compared to Citrix or dedicated VMs?", answer: "Multi-session host pooling drastically increases user density per VM, and Devopstrio's intelligent auto-scaling automation spins down unused host VMs during nights and weekends, reducing compute expenditure by 40-60%." },
      { question: "Can users access graphic-intensive 3D CAD or BIM applications on AVD?", answer: "Yes. We configure dedicated Azure NV-series GPU-accelerated VMs with NVIDIA Quadro virtual workstations, delivering 60 FPS performance for engineering, CAD, and creative applications." },
    ],
  },
  {
    id: "azure-cloud-migration",
    slug: "azure-cloud-migration",
    title: "Azure Cloud Migration & Modernisation Services",
    category: "cloud",
    badge: "Microsoft Solutions Partner | Migration",
    iconName: "ArrowRightCircle",
    shortDescription:
      "End-to-end cloud migration from legacy VMware, Hyper-V, AWS, or co-lo data centres into Microsoft Azure with zero data loss, phased wave planning, and application modernisation.",
    seoTitle: "Azure Cloud Migration Services UK | Migration | Devopstrio",
    seoDescription:
      "Certified Azure cloud migration partner UK. Migrate VMware, physical servers, and databases to Azure with zero data loss and Cloud Adoption Framework.",
    heroHeadline: "Seamless, Zero-Downtime Microsoft Azure Cloud Migration",
    heroSubheadline:
      "De-risk your digital transformation. Migrate VMware clusters, physical servers, and enterprise databases to Microsoft Azure with proven migration factory runbooks, zero business disruption, and instant modernisation.",
    businessChallenges: [
      "Aging on-premise hardware facing warranty expiration and crippling renewal costs.",
      "Fear of prolonged downtime, corrupted database cutovers, and disrupted customer transactions during cloud migration.",
      "Lack of visibility into undocumented application dependencies, network latencies, and legacy database schemas.",
      "Post-migration 'bill shock' from poorly architected lift-and-shift deployments without rightsizing.",
    ],
    devopstrioSolution:
      "Devopstrio executes structured, battle-tested migration programs following Microsoft's Cloud Adoption Framework (CAF). Leveraging Azure Migrate, database replication tools, and automated IaC landing zones, our certified engineers assess application dependency topologies, migrate in low-risk waves, execute zero-downtime database cutovers, and modernize legacy monoliths into cloud-native PaaS architectures.",
    scopeOfServices: [
      { title: "Automated Discovery & Dependency Mapping", description: "Comprehensive agentless discovery using Azure Migrate to identify physical/virtual servers, network flows, and database interdependencies." },
      { title: "Enterprise Landing Zone Foundation", description: "Deploying production-ready Azure Landing Zones following the Cloud Adoption Framework with pre-configured governance, hub-and-spoke networking, and policy guardrails." },
      { title: "VMware & Hyper-V Workload Migration", description: "Continuous block-level replication and test failovers allowing rapid server cutovers during off-peak windows with zero data loss." },
      { title: "Database Re-Platforming to Azure SQL & Cosmos DB", description: "Migrating legacy SQL Server, PostgreSQL, and MySQL to Azure SQL Managed Instance and PaaS databases with minimal cutover interruption." },
      { title: "Legacy Application Modernisation & Containerisation", description: "Refactoring legacy .NET and Java monolithic applications into Azure App Services and Azure Kubernetes Service (AKS) microservices." },
      { title: "Post-Migration Hypercare & Operational Stabilisation", description: "Dedicated 30-day 24/7 hypercare support, telemetry validation, performance profiling, and cost verification before operational handoff." },
    ],
    keyCapabilities: ["Agentless Dependency Mapping", "Azure Landing Zone IaC Deployment", "Zero-Loss Database Replication", "Automated Migration Wave Factory", "Application Modernisation to PaaS", "30-Day Post-Cutover Hypercare"],
    technologies: ["Azure Migrate", "Azure Database Migration Service (DMS)", "Azure Site Recovery", "Terraform", "Bicep", "Azure SQL Managed Instance", "Azure App Services"],
    businessBenefits: [
      { metric: "0 min", label: "Unplanned Business Downtime", description: "Phased migration waves with live replication and automated cutover runbooks." },
      { metric: "100%", label: "Data Integrity & Verification", description: "Pre-cutover data parity audits and rollback validation guarantees." },
      { metric: "35%+", label: "Target Infrastructure TCO Savings", description: "Right-sizing compute instances and transitioning to managed PaaS services." },
    ],
    slaTier: "Migration Assurance - Zero Data Loss SLA",
    faqs: [
      { question: "How do you ensure zero business disruption during migration?", answer: "We use continuous background replication (via Azure Migrate and Azure Site Recovery). Data is mirrored to Azure while your on-premise systems remain live. Final cutover happens in an agreed maintenance window, typically requiring only a few minutes of DNS redirect." },
      { question: "Do we need to rewrite all our applications to move to Azure?", answer: "No. We adopt a 7-R migration strategy: rehost (lift-and-shift) workloads that need immediate evacuation, re-platform databases to managed PaaS (like Azure SQL MI), and refactor critical applications in subsequent phases to maximize cloud agility." },
      { question: "Can you help fund our Azure migration through Microsoft programs?", answer: "Yes. As an accredited Microsoft Solutions Partner, Devopstrio can help qualified enterprise clients access Microsoft Azure Migrate and Modernize (AMMP) funding to offset assessment and migration consulting costs." },
    ],
  },
  {
    id: "azure-consulting-services",
    slug: "azure-consulting-services",
    title: "Microsoft Azure Consulting & Cloud Strategy Advisory",
    category: "cloud",
    badge: "Microsoft Solutions Partner | Advisory",
    iconName: "Compass",
    shortDescription:
      "Strategic Microsoft Azure consulting, Well-Architected Framework reviews, Cloud Adoption Framework (CAF) roadmap design, enterprise governance, and fractional vCTO cloud advisory.",
    seoTitle: "Azure Consulting Services UK | Cloud Strategy | Devopstrio",
    seoDescription:
      "Expert Microsoft Azure consulting and cloud advisory in the UK. Well-Architected reviews, Enterprise Landing Zones, CAF roadmaps, and vCTO cloud strategy.",
    heroHeadline: "Strategic Microsoft Azure Consulting & Enterprise Architecture",
    heroSubheadline:
      "Turn Microsoft Azure into an agile commercial growth engine. Certified Azure Solutions Architects delivering Well-Architected reviews, governance roadmaps, security hardening, and high-performance cloud strategy.",
    businessChallenges: [
      "Disorganized Azure subscriptions lacking landing zone hierarchy, resource tagging, and central cost governance.",
      "Security vulnerabilities and compliance gaps stemming from unmonitored public endpoints and permissive IAM role assignments.",
      "Technical debt from ad-hoc cloud adoption without formal architectural blueprints or infrastructure automation.",
      "Difficulty justifying cloud ROI to executive stakeholders due to lack of FinOps transparency and strategic roadmap alignment.",
    ],
    devopstrioSolution:
      "Devopstrio provides vendor-agnostic, board-level Azure consulting and enterprise architecture design. Our senior Microsoft-certified consultants assess your cloud maturity against the Microsoft Well-Architected Framework, implement secure CAF Enterprise Landing Zones, architect resilient multi-region topologies, and advise leadership on modernizing legacy systems into resilient, high-velocity cloud platforms.",
    scopeOfServices: [
      { title: "Microsoft Well-Architected Framework (WAF) Review", description: "Comprehensive audit across Reliability, Security, Cost Optimization, Operational Excellence, and Performance Efficiency pillars." },
      { title: "Cloud Adoption Framework (CAF) & Landing Zone Design", description: "Architecting modular, scalable hub-and-spoke management groups, subscription boundaries, virtual WANs, and enterprise policy baselines." },
      { title: "Hybrid & Multi-Cloud Architecture Strategy", description: "Designing secure hybrid connectivity via Azure ExpressRoute, Azure Arc multi-cloud governance, and disaster recovery orchestration." },
      { title: "Zero-Trust Security & Identity Architecture", description: "Architecting Entra ID Conditional Access, Privileged Identity Management (PIM), Microsoft Sentinel SIEM, and Azure Key Vault encryption." },
      { title: "DevOps & Cloud-Native Modernisation Advisory", description: "Blueprinting Infrastructure as Code (IaC) governance, GitOps container deployment pipelines, and microservices decoupling on AKS." },
      { title: "Fractional vCTO & Cloud Governance Retainer", description: "Executive-level cloud roadmap guidance, technology selection advisory, regulatory compliance strategy, and vendor contract negotiations." },
    ],
    keyCapabilities: ["Certified Azure Solutions Architects", "Well-Architected Framework Audits", "CAF Enterprise Landing Zones", "Azure Arc Hybrid Management", "Zero-Trust Identity Blueprints", "Fractional vCTO Cloud Leadership"],
    technologies: ["Microsoft Azure", "Azure Architecture Center", "Azure Policy", "Azure Blueprints", "Azure Arc", "Terraform", "Bicep", "Microsoft Sentinel"],
    businessBenefits: [
      { metric: "100%", label: "Architectural Compliance", description: "Full alignment with Microsoft Well-Architected Framework best practices." },
      { metric: "40%", label: "Faster Deployment Velocity", description: "Standardized Infrastructure as Code landing zone blueprints." },
      { metric: "Zero", label: "Single Points of Failure", description: "Multi-region resilience and high-availability architecture validation." },
    ],
    slaTier: "Advisory SLA - Dedicated Principal Architect",
    faqs: [
      { question: "What is included in a Microsoft Well-Architected Framework review?", answer: "Our certified Azure Principal Architects evaluate your architecture against the five WAF pillars (Reliability, Security, Cost, Operations, Performance), identify high-risk architectural flaws, and deliver a prioritized remediation roadmap with executive summaries and engineering runbooks." },
      { question: "What is an Azure Enterprise Landing Zone and why do we need one?", answer: "An Enterprise Landing Zone is a standardized multi-subscription environment with pre-configured networking, security perimeter, identity federation, and policy governance. It ensures new workloads can be deployed rapidly without compromising compliance or security." },
      { question: "Can your consultants work alongside our existing internal IT team?", answer: "Yes, frequently. We operate in co-managed consulting arrangements, transferring knowledge, training internal teams on Bicep/Terraform and Azure best practices, and augmenting your team during high-stakes digital transformations." },
    ],
  },
  {
    id: "azure-finops-optimization",
    slug: "azure-finops-optimization",
    title: "Azure FinOps & Cloud Cost Optimisation",
    category: "cloud",
    badge: "FinOps Foundation Certified Partner",
    iconName: "TrendingDown",
    shortDescription:
      "Systematic Azure cloud cost reduction and financial governance. Eliminate cloud waste, rightsize VM instances, optimize storage tiers, and leverage Azure Savings Plans and Reservations.",
    seoTitle: "Azure FinOps & Cloud Cost Optimization UK | Devopstrio",
    seoDescription:
      "Certified Azure FinOps consultancy UK. Eliminate cloud waste, automate idle compute shutdown, negotiate discounts, and slash Azure costs by 25-45%.",
    heroHeadline: "Eliminate Cloud Waste: Azure FinOps & Cost Optimisation",
    heroSubheadline:
      "Stop overpaying for Microsoft Azure. Our certified FinOps practitioners analyze your cloud telemetry to rightsize compute, eliminate zombie resources, and implement intelligent reservation strategies with guaranteed ROI.",
    businessChallenges: [
      "Spiraling monthly Azure bills with unpredictable cost surges and zero accountability across departments.",
      "Over-provisioned VMs and unattached premium SSD managed disks accumulating thousands in monthly waste.",
      "Fear of committing to 1-year or 3-year Azure Reservations or Savings Plans without workload stability analysis.",
      "Developers provisioning expensive testing environments that remain active 24/7 without automated shutdown.",
    ],
    devopstrioSolution:
      "Devopstrio implements continuous, FinOps Foundation-certified cloud cost engineering. We deploy automated telemetry dashboards, conduct line-by-line resource audits, rightsize oversized compute instances, eliminate orphan snapshots and disks, enforce tagging policies for chargeback/showback, and architect risk-managed Azure Savings Plans and Reserved Instances to reduce annual cloud spend typically by 20–40%. Based on Devopstrio FinOps assessments, 2025–2026. Savings vary by estate.",
    scopeOfServices: [
      { title: "Comprehensive Azure Cost & Waste Audit", description: "Algorithmic scanning of all subscriptions to uncover unattached disks, legacy snapshots, idle SQL databases, and over-provisioned VMs." },
      { title: "Automated Compute Rightsizing & Auto-Shutdown", description: "Downsizing underutilized compute instances and implementing automated scheduling runbooks to shut down dev/test workloads outside business hours." },
      { title: "Azure Reservations & Savings Plans Portfolio Management", description: "Mathematical modeling of baseline usage to safely commit to 1-year/3-year reservations, maximizing discounts while avoiding unused commit penalties." },
      { title: "Storage Lifecycle Management & Tier Optimization", description: "Automating data transitions from Hot to Cool, Cold, and Archive storage tiers, drastically reducing blob storage expenditure." },
      { title: "Cost Allocation, Tagging & Departmental Showback", description: "Enforcing mandatory resource tagging policies to give finance teams granular visibility into cost-per-service and departmental budgets." },
      { title: "Real-Time Anomaly Detection & Budget Alerts", description: "Deploying automated threshold triggers and anomaly detection models that alert engineers within minutes of unexpected spend surges." },
    ],
    keyCapabilities: ["FinOps Certified Practitioners", "Automated Zombie Resource Cleanup", "Azure Savings Plan Portfolio Modeling", "Dev/Test Automated Sleep Schedules", "Departmental Cost Allocation & Showback", "Real-Time Spend Anomaly Alerts"],
    technologies: ["Microsoft Cost Management", "Azure Advisor", "FinOps Foundation Framework", "Power BI Cost Dashboards", "Azure Automation Runbooks", "Terraform"],
    businessBenefits: [
      { metric: "25-45%", label: "Average Annual Cost Savings", description: "Achieved across compute, storage, database, and licensing optimization." },
      { metric: "100%", label: "Cost Allocation Transparency", description: "Complete tagging compliance for departmental chargeback." },
      { metric: "< 2 hrs", label: "Spend Anomaly Alert SLA", description: "Proactive alerting before runaway cloud processes impact monthly invoices." },
    ],
    slaTier: "FinOps Guarantee - Self-Funding Cost Reduction",
    faqs: [
      { question: "How quickly do we see savings after starting an Azure FinOps engagement?", answer: "Immediate quick-win savings (such as deleting unattached disks, downsizing idle test VMs, and removing obsolete snapshots) typically yield 15-20% cost reductions within the first 14 days of our audit." },
      { question: "Will rightsizing our compute impact application performance?", answer: "No. We analyze 30 to 90 days of granular CPU, memory, and disk IOPS telemetry to ensure recommendations maintain comfortable headroom for traffic spikes before applying changes during maintenance windows." },
      { question: "Can Devopstrio manage our Azure Reserved Instances and Savings Plans?", answer: "Yes. We actively monitor and model your baseline workloads, purchasing and rebalancing Reserved Instances and Savings Plans to ensure maximum discount coverage without risking under-utilization." },
    ],
  },
  {
    id: "azure-kubernetes-aks",
    slug: "azure-kubernetes-aks",
    title: "Azure Kubernetes Service (AKS) Managed Operations",
    category: "cloud",
    badge: "Microsoft Solutions Partner | Cloud-Native",
    iconName: "Cpu",
    shortDescription:
      "Production-grade Azure Kubernetes Service (AKS) management, automated cluster version upgrades, GitOps pipelines, KEDA auto-scaling, Azure CNI networking, and 24/7 pod telemetry.",
    seoTitle: "Azure Kubernetes Service (AKS) Operations | Devopstrio",
    seoDescription:
      "Enterprise Azure Kubernetes Service (AKS) managed operations in the UK. Hardened AKS clusters, automated zero-downtime upgrades, GitOps, and 24/7 SRE pods.",
    heroHeadline: "Production-Grade Azure Kubernetes Service (AKS) Management",
    heroSubheadline:
      "Accelerate application velocity without Kubernetes operational overhead. Enterprise AKS cluster provisioning, automated zero-downtime upgrades, hardened security, and 24/7 SRE operations.",
    businessChallenges: [
      "Kubernetes complexity overwhelming internal teams with cluster maintenance, ingress configuration, and CNI network design.",
      "Downtime risks and breaking API changes when attempting production Kubernetes version upgrades.",
      "Uncontrolled cloud spend caused by unoptimized pod requests/limits and poorly configured cluster autoscalers.",
      "Security vulnerabilities and container breakout risks due to non-compliant container images and loose RBAC controls.",
    ],
    devopstrioSolution:
      "Devopstrio delivers 24/7 fully managed Azure Kubernetes Service (AKS) operations. Our certified Kubernetes administrators (CKA) manage the complete container lifecycle: provisioning multi-zone resilient clusters via Terraform, enforcing GitOps deployment pipelines via ArgoCD/Flux, implementing KEDA event-driven autoscaling, hardening network policies with Azure CNI Overlay, and maintaining 99.99% container availability.",
    scopeOfServices: [
      { title: "Cluster Provisioning & Architecture Hardening", description: "Deploying multi-tenant, multi-zone AKS clusters following Microsoft CIS benchmarks with Azure Linux and hardened node pools." },
      { title: "Automated Zero-Downtime Cluster Version Upgrades", description: "Testing cluster upgrades in staging, cordoning and draining nodes gracefully, and updating production clusters with zero service interruption." },
      { title: "GitOps Continuous Deployment & Delivery", description: "Implementing declarative GitOps workflows using ArgoCD or Flux, ensuring cluster state matches audited Git repositories." },
      { title: "KEDA Event-Driven & Horizontal Pod Autoscaling (HPA)", description: "Configuring intelligent scaling based on CPU, memory, Azure Service Bus queue depth, or HTTP request rates to match demand dynamically." },
      { title: "Container Security, CSPM & Admission Control", description: "Integrating Azure Policy for Kubernetes, Gatekeeper OPA, Microsoft Defender for Containers, and vulnerability scanning in Azure Container Registry (ACR)." },
      { title: "24/7 SRE Telemetry & Ingress Mesh Management", description: "Full-stack observability with Azure Managed Prometheus, Grafana, and Azure Application Gateway Ingress Controller (AGIC) or Traefik." },
    ],
    keyCapabilities: ["Certified Kubernetes Administrators (CKA)", "Zero-Downtime Rolling Upgrades", "GitOps via ArgoCD & Flux", "KEDA Event-Driven Autoscaling", "Azure CNI Overlay & Network Policies", "24/7 SRE Pod Observability"],
    technologies: ["Azure Kubernetes Service (AKS)", "Azure Container Registry (ACR)", "Docker", "Helm", "ArgoCD", "Prometheus & Grafana", "Azure CNI", "KEDA"],
    businessBenefits: [
      { metric: "99.99%", label: "Target Cluster Availability", description: "Multi-zone node pools with automatic self-healing and pod redistribution." },
      { metric: "Zero", label: "Downtime Upgrades", description: "Graceful node draining and rolling upgrade automation." },
      { metric: "4x", label: "Faster Deployment Cycles", description: "Automated GitOps pipelines eliminating manual kubectl deployments." },
    ],
    slaTier: "Cloud-Native SRE - P1 < 15 min",
    faqs: [
      { question: "How do you handle breaking Kubernetes API version upgrades in production?", answer: "We maintain automated staging environments that mirror production. Upgrades are tested against your application manifests to verify deprecations and API changes before rolling blue/green or in-place canary upgrades in production." },
      { question: "Can we integrate AKS with our private on-premise network?", answer: "Yes. We configure private AKS clusters with Azure CNI Overlay or Calico networking, peered directly with your virtual networks and on-premise environments via ExpressRoute or VPN gateways." },
      { question: "How does Devopstrio monitor container health?", answer: "We deploy Azure Managed Prometheus and Azure Managed Grafana dashboards, coupled with Azure Monitor Container Insights. We track pod crash loops, memory saturation, ingress latency, and CPU throttle rates 24/7." },
    ],
  },
  {
    id: "azure-security-governance",
    slug: "azure-security-governance",
    title: "Azure Security, Microsoft Sentinel & Governance",
    category: "cloud",
    badge: "Microsoft Security Partner | 24/7 SOC",
    iconName: "Shield",
    shortDescription:
      "End-to-end Microsoft Azure cloud security, Microsoft Sentinel cloud SIEM integration, Defender for Cloud CSPM, Entra ID Zero-Trust access, and automated regulatory compliance.",
    seoTitle: "Azure Security & Sentinel Governance UK | Devopstrio",
    seoDescription:
      "Certified Azure security managed provider UK. Microsoft Sentinel SIEM, Defender for Cloud, Zero-Trust identity, and ISO 27001 compliance governance.",
    heroHeadline: "Enterprise Azure Security, Microsoft Sentinel & Cloud Governance",
    heroSubheadline:
      "Protect your Azure cloud footprint against sophisticated cyber threats. Certified Microsoft Security Operations Analysts delivering 24/7 Sentinel SIEM monitoring, Defender for Cloud posture management, and Zero-Trust identity protection.",
    businessChallenges: [
      "Misconfigured storage accounts, permissive network security groups, and unencrypted secrets exposing data to the public internet.",
      "Security alert fatigue caused by thousands of un-triaged cloud warnings across disparate consoles.",
      "Credential compromise and session hijacking targeting Azure administrative accounts without phishing-resistant MFA.",
      "Complex regulatory compliance frameworks (ISO 27001, Cyber Essentials, PCI-DSS) requiring continuous cloud evidence collection.",
    ],
    devopstrioSolution:
      "Devopstrio secures your Microsoft Azure estate with military-grade threat detection and automated governance. We deploy and tune Microsoft Sentinel as a 24/7 cloud-native SIEM/SOAR, enforce Cloud Security Posture Management (CSPM) via Microsoft Defender for Cloud, configure Entra ID Conditional Access with Privileged Identity Management (PIM), and implement automated Azure Policy guardrails that prevent unauthorized configurations.",
    scopeOfServices: [
      { title: "24/7 Microsoft Sentinel Cloud SIEM/SOAR Operations", description: "Continuous ingestion, AI-driven correlation of Azure Activity, Entra ID, firewall, and endpoint logs with automated threat response playbooks." },
      { title: "Microsoft Defender for Cloud (CSPM & CWPP)", description: "Continuous posture assessment, security score benchmarking, vulnerability management for VMs/containers, and automated remediation." },
      { title: "Microsoft Entra ID Zero-Trust & Identity Governance", description: "Conditional Access enforcement, phishing-resistant MFA, Privileged Identity Management (PIM) just-in-time access, and risk-based sign-in blocks." },
      { title: "Network Security & Web Application Firewall (WAF)", description: "Managing Azure Firewall Premium with IDPS/TLS inspection, Azure DDoS Protection, and Azure Front Door WAF bot mitigation rules." },
      { title: "Cryptographic Protection & Key Vault Management", description: "Hardware Security Module (HSM) key management, Customer-Managed Keys (CMK) for storage/databases, and automated TLS/SSL certificate rotation." },
      { title: "Regulatory Compliance & Audit Evidence Automation", description: "Enforcing Azure Policy initiatives for ISO 27001, Cyber Essentials Plus, SOC 2, and NHS DSP Toolkit with automated compliance dashboards." },
    ],
    keyCapabilities: ["Microsoft Certified Security Operations (SC-200)", "Microsoft Sentinel SIEM/SOAR 24/7 SOC", "Defender for Cloud CSPM & CWPP", "Entra ID Privileged Identity Management", "Azure Firewall Premium IDPS/TLS", "Automated Compliance Auditing"],
    technologies: ["Microsoft Sentinel", "Microsoft Defender for Cloud", "Microsoft Entra ID", "Azure Key Vault", "Azure Firewall", "Azure Front Door WAF", "Azure Policy"],
    businessBenefits: [
      { metric: "< 15 min", label: "Critical Threat Containment SLA", description: "Rapid triage and automated isolation of compromised credentials or hosts." },
      { metric: "90%+", label: "Target Microsoft Secure Score", description: "Continuous hardening of subscriptions and workload configurations." },
      { metric: "100%", label: "Audit-Ready Compliance", description: "Automated evidence generation for ISO 27001 and Cyber Essentials." },
    ],
    slaTier: "Enterprise Cyber SLA - P1 < 15 min 24/7/365",
    faqs: [
      { question: "How does Microsoft Sentinel integrate with our existing IT tools?", answer: "Microsoft Sentinel natively ingests telemetry from Azure, Microsoft 365, AWS, Google Cloud, on-premise firewalls, and third-party SaaS applications using over 200+ pre-built connectors and custom API webhooks." },
      { question: "What happens when Microsoft Sentinel detects an active cyber incident?", answer: "Sentinel triggers automated Logic App SOAR playbooks (e.g., revoking compromised user sessions, isolating VMs from the virtual network) while instantly alerting our 24/7 UK SOC team for human triage and forensics." },
      { question: "How do you help us maintain ISO 27001 or Cyber Essentials compliance in Azure?", answer: "We deploy Microsoft Defender for Cloud compliance regulatory dashboards. It maps every Azure resource against ISO 27001, Cyber Essentials Plus, or NIST controls, providing real-time pass/fail statuses and exportable auditor evidence." },
    ],
  },
];
