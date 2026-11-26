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
    ],
    techGroups: [
      { groupName: "Landing Zone Patterns", technologies: ["Azure Landing Zones (Cloud Adoption Framework)", "AWS Control Tower", "Landing Zone Accelerator on AWS", "Google Cloud Enterprise Foundations Blueprint"] },
      { groupName: "Infrastructure as Code", technologies: ["Terraform", "OpenTofu", "Bicep", "AWS CloudFormation", "GitHub Actions", "Azure DevOps Pipelines"] },
      { groupName: "Identity and Governance", technologies: ["Microsoft Entra ID", "AWS IAM Identity Center", "Google Cloud IAM", "Azure Policy", "AWS Organizations SCPs", "Google Cloud Organization Policy"] },
    ],
    benefits: [
      { metric: "Fixed-scope", label: "Predictable Delivery", description: "Clear deliverables and acceptance criteria agreed before work begins.", classification: "operational" },
      { metric: "100%", label: "Your Accounts, Your Code", description: "Everything we build lives in cloud accounts and repositories you own.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open, documented infrastructure as code that any competent team can maintain.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Landing zones with segregation, logging and guardrails designed to support FCA and PRA expectations on outsourcing and operational resilience.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Cloud foundations with UK data residency, controlled access to patient and research data and evidence for the NHS Data Security and Protection Toolkit.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Multi-account and multi-environment designs that let product teams ship quickly while keeping tenants isolated and costs attributable.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Adoption Frameworks", technologies: ["Microsoft Cloud Adoption Framework", "AWS Cloud Adoption Framework (AWS CAF)", "Google Cloud Adoption Framework", "FinOps Foundation Framework"] },
      { groupName: "Assessment and Planning Tools", technologies: ["Azure Migrate", "AWS Migration Evaluator", "Google Cloud Migration Center", "AWS Migration Hub"] },
      { groupName: "Regulatory and Risk References", technologies: ["FCA PS21/3 Operational Resilience", "PRA SS2/21 Outsourcing and Third-Party Risk", "UK Critical Third Parties Regime", "NCSC Cloud Security Principles"] },
    ],
    benefits: [
      { metric: "Board-ready", label: "Clear Decisions", description: "A documented strategy and business case your board can review and approve.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Provider-neutral advice, with exit planning built into the strategy.", classification: "operational" },
      { metric: "Audit-ready", label: "Regulatory Evidence", description: "Decisions recorded against the regulatory expectations that apply to you.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cloud strategies that address FCA and PRA operational resilience, impact tolerances for important business services, outsourcing notification and stressed-exit planning.", complianceTags: ["FCA PS21/3", "PRA SS2/21", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Strategies that balance clinical system resilience, UK data residency and research collaboration, aligned with NHS guidance on cloud use.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Provider and architecture decisions that support product growth, customer data residency requirements and healthy gross margins.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Frameworks", technologies: ["Azure Well-Architected Framework", "AWS Well-Architected Framework", "Google Cloud Well-Architected Framework", "AWS Well-Architected Lenses"] },
      { groupName: "Review Tooling", technologies: ["Azure Well-Architected Review", "AWS Well-Architected Tool", "Azure Advisor", "AWS Trusted Advisor", "Google Cloud Recommender"] },
      { groupName: "Security and Posture", technologies: ["Microsoft Defender for Cloud", "AWS Security Hub", "Security Command Center", "Prowler", "Checkov"] },
    ],
    benefits: [
      { metric: "Independent", label: "Objective View", description: "Reviewed by architects with no stake in the original design.", classification: "operational" },
      { metric: "Audit-ready", label: "Evidence for Stakeholders", description: "Documented findings to share with leadership, auditors or customers.", classification: "operational" },
      { metric: "100%", label: "Client Account Sovereignty", description: "Read-only access to your accounts, with all findings remaining yours.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Reviews that test resilience of important business services, using the AWS Financial Services Industry Lens and equivalent controls on Azure and Google Cloud, to support FCA and PRA expectations.", complianceTags: ["FCA", "PRA", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Architecture reviews focused on availability of clinical systems, protection of patient data and recoverability, with evidence for NHS DSPT submissions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Pre-launch and pre-due-diligence reviews using SaaS and serverless lenses, covering tenant isolation, scalability and unit cost.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Discovery and Utilisation", technologies: ["Azure Migrate", "AWS Migration Evaluator", "Google Cloud Migration Center", "RVTools", "VMware vCenter Performance Data"] },
      { groupName: "Pricing and Modelling", technologies: ["Azure Pricing Calculator", "AWS Pricing Calculator", "Google Cloud Pricing Calculator", "Azure Migrate Business Case", "Google Cloud Migration Center TCO Reports"] },
      { groupName: "Licensing Considerations", technologies: ["Azure Hybrid Benefit", "Microsoft Licence Mobility", "AWS License Manager", "Google Cloud Sole-Tenant Nodes (BYOL)", "Azure VMware Solution"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Transparent Model", description: "Every assumption and data source documented for finance to review.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Provider-neutral comparison with no cloud consumption to sell.", classification: "operational" },
      { metric: "100%", label: "Your Data", description: "The full model and supporting data are handed over to you.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "TCO models that include the cost of resilience, regulatory requirements and exit planning, so the comparison reflects what FCA and PRA expectations really require.", complianceTags: ["FCA", "PRA SS2/21"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Cost comparisons that account for data centre estates, legacy clinical systems, research computing peaks and UK data residency requirements.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "TCO analysis linking infrastructure options to growth forecasts and cost of goods sold, including colocation exit and repatriation scenarios.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Discovery and Assessment", technologies: ["Azure Migrate", "Google Cloud Migration Center", "AWS Application Discovery Service", "Dependency Analysis"] },
      { groupName: "Server and VMware Migration", technologies: ["Azure Migrate", "AWS Application Migration Service", "Google Migrate to Virtual Machines", "Azure VMware Solution", "Google Cloud VMware Engine"] },
      { groupName: "Database, Data and Landing Zones", technologies: ["Azure Database Migration Service", "AWS Database Migration Service", "Google Cloud Database Migration Service", "AWS DataSync", "Google Storage Transfer Service", "Terraform"] },
    ],
    benefits: [
      { metric: "Tested", label: "Cutover and Rollback", description: "Every wave goes live with a rehearsed runbook and a proven way back.", classification: "operational" },
      { metric: "< 15 min", label: "Hypercare P1 Response", description: "Priority incidents on newly migrated workloads picked up within the contractual response time.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native cloud tooling and Infrastructure as Code that stay with you after the migration.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Migration plans that include material outsourcing considerations, exit planning and operational resilience testing before regulated workloads move.", complianceTags: ["FCA", "PRA", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Wave planning around clinical systems and change freezes, with patient data kept in UK regions throughout replication and cutover.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Low-downtime migration of customer-facing platforms, using replication and staged cutover to protect availability commitments.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Containers and Serverless", technologies: ["Kubernetes (AKS, Amazon EKS, GKE)", "Azure Container Apps", "Amazon ECS and AWS Fargate", "Google Cloud Run", "Azure Functions", "AWS Lambda"] },
      { groupName: "Managed Data", technologies: ["Azure SQL Managed Instance", "Azure Cosmos DB", "Amazon Aurora", "Amazon DynamoDB", "Google Cloud SQL", "AlloyDB for PostgreSQL"] },
      { groupName: "APIs, Events and Delivery", technologies: ["Azure API Management", "Amazon API Gateway", "Apigee", "Azure Service Bus", "Amazon EventBridge", "Google Cloud Pub/Sub", "GitHub Actions"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Modernised services designed for multi-zone resilience and covered by managed support.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open container standards and code you own, portable across clouds where it matters.", classification: "operational" },
      { metric: "100%", label: "Code and Account Ownership", description: "Repositories, pipelines and cloud accounts stay in your name.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Incremental modernisation of core and customer-facing systems that keeps change control, audit trails and operational resilience intact.", complianceTags: ["FCA", "DORA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Exposing legacy clinical and research systems through secure APIs and modernising them without disrupting patient-facing services.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Breaking monoliths into independently deployable services so product teams can release faster and scale per tenant.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Posture and Workload Protection", technologies: ["Microsoft Defender for Cloud", "AWS Security Hub", "Amazon GuardDuty", "Amazon Inspector", "Google Security Command Center"] },
      { groupName: "Identity and Access", technologies: ["Microsoft Entra ID", "Microsoft Entra Privileged Identity Management", "AWS IAM Identity Center", "IAM Access Analyzer", "Google Cloud IAM Recommender"] },
      { groupName: "Encryption, Guardrails and Code Scanning", technologies: ["Azure Key Vault", "AWS KMS", "Google Cloud KMS", "Azure Policy", "AWS Service Control Policies", "Google Cloud Organization Policy", "Checkov"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Critical Finding Response", description: "Critical security findings on managed environments picked up within the contractual response time.", classification: "contractual" },
      { metric: "24/7/365", label: "High-Severity Alert Triage", description: "Posture and threat alerts from native cloud security services reviewed around the clock.", classification: "operational" },
      { metric: "Audit-ready", label: "Posture Reporting", description: "Monthly evidence of posture and compliance against CIS and regulatory standards.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cloud controls and evidence mapped to regulatory expectations, with customer-managed keys and strict privileged access for regulated workloads.", complianceTags: ["FCA", "DORA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Protecting patient and research data with encryption, least-privilege access and posture reporting that supports DSPT submissions.", complianceTags: ["NHS DSPT", "UK GDPR", "ISO 27001"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Secure-by-default guardrails and pipeline scanning that let engineering teams ship quickly without reopening the same security gaps.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Microsoft Azure", technologies: ["Azure Policy", "Management Groups", "Microsoft Defender for Cloud Regulatory Compliance", "Microsoft Entra ID Access Reviews"] },
      { groupName: "AWS", technologies: ["AWS Organizations and SCPs", "AWS Control Tower", "AWS Config", "AWS Security Hub", "AWS Audit Manager", "IAM Access Analyzer"] },
      { groupName: "Google Cloud", technologies: ["Organization Policy Service", "Resource Manager Folders", "Security Command Center", "Assured Workloads", "IAM Recommender"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Compliance Evidence", description: "Evidence collected from the platform itself, ready when auditors or customers ask.", classification: "operational" },
      { metric: "Monthly", label: "Governance Reporting", description: "Clear reporting on policy compliance, tag coverage, exceptions and access reviews.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native policy services and infrastructure as code that stay in your repositories.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Guardrails and evidence that support FCA and PRA operational resilience expectations and outsourcing oversight, with clear segregation of production environments.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Data residency, encryption and access controls enforced in policy to protect patient and research data, with evidence for DSPT submissions.", complianceTags: ["NHS DSPT", "UK GDPR", "ISO 27001"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Consistent account structure and controls that scale with new products and tenants, and evidence that shortens customer security questionnaires.", complianceTags: ["SOC 2 Type II", "ISO 27001", "CIS Benchmarks"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Compute and Patching", technologies: ["Azure Virtual Machine Scale Sets", "AWS Auto Scaling Groups", "Google Cloud Managed Instance Groups", "Azure Update Manager", "AWS Systems Manager Patch Manager", "Google Cloud VM Manager"] },
      { groupName: "Networking, DNS and Certificates", technologies: ["Azure Application Gateway", "Elastic Load Balancing", "Cloud Load Balancing", "Azure DNS", "Amazon Route 53", "Cloud DNS", "Azure Key Vault", "AWS Certificate Manager", "Google Certificate Manager"] },
      { groupName: "Storage, Code and Monitoring", technologies: ["Azure Blob Storage", "Amazon S3", "Google Cloud Storage", "Terraform", "Bicep", "Azure Monitor", "Amazon CloudWatch", "Google Cloud Monitoring"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Critical infrastructure incidents picked up by an engineer within the contractual SLA.", classification: "contractual" },
      { metric: "24/7/365", label: "Monitoring Cover", description: "Infrastructure watched and handled around the clock, not only in office hours.", classification: "operational" },
      { metric: "Monthly", label: "Capacity Reviews", description: "Regular rightsizing and storage reviews so resources match real demand.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Controlled change, documented maintenance windows and resilient multi-zone infrastructure that support operational resilience and audit requirements.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Reliable patching and certificate management for clinical and research systems, with maintenance planned around care and lab schedules.", complianceTags: ["NHS DSPT", "UK GDPR", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Autoscaling, image pipelines and load balancer operations that keep customer-facing platforms responsive as usage grows.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Warehouses and Lakehouses", technologies: ["Microsoft Fabric", "Azure Synapse Analytics", "Databricks", "Snowflake", "Google BigQuery", "Amazon Redshift"] },
      { groupName: "Pipelines and Orchestration", technologies: ["Azure Data Factory", "Fabric Data Pipelines", "AWS Glue", "Google Cloud Dataflow", "Apache Airflow", "dbt"] },
      { groupName: "Storage and Governance", technologies: ["Azure Data Lake Storage", "Amazon S3", "Google Cloud Storage", "Delta Lake and Apache Iceberg", "Microsoft Purview", "Google Dataplex", "AWS Lake Formation", "Unity Catalog"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Pipeline Monitoring", description: "Failures caught and handled before business users open their reports.", classification: "operational" },
      { metric: "Monthly", label: "Cost Reviews", description: "Consumption attributed to teams and workloads, with rightsizing actions agreed.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Configuration as code and open table formats that keep your options open.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Lineage, access controls and reliable pipelines for regulatory reporting, risk models and management information that must be accurate and on time.", complianceTags: ["FCA", "UK GDPR", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Governed analytics and research platforms with sensitive data classification, controlled access and auditable use of patient and trial data.", complianceTags: ["NHS DSPT", "UK GDPR", "GxP"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Product analytics and customer-facing data features on platforms whose consumption costs are tracked against usage and margin.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Microsoft Azure", technologies: ["Microsoft Cost Management", "Azure Advisor", "Azure Reservations", "Azure savings plan for compute", "Azure Hybrid Benefit", "Azure Spot VMs"] },
      { groupName: "AWS", technologies: ["AWS Cost Explorer", "AWS Cost Optimization Hub", "AWS Compute Optimizer", "Savings Plans", "EC2 Spot Instances", "S3 Intelligent-Tiering"] },
      { groupName: "Google Cloud and Cross-Cloud", technologies: ["Google Cloud Recommender", "Committed Use Discounts", "Spot VMs", "Cloud Storage Autoclass", "OpenCost / Kubecost", "Terraform"] },
    ],
    benefits: [
      { metric: "30-45%", label: "Typical Savings Identified", description: "Representative range from Devopstrio cost assessments, 2025–2026; actual savings vary by estate.", classification: "representative" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native cloud tooling and open-source cost tools you keep after the engagement.", classification: "operational" },
      { metric: "100%", label: "Account Sovereignty", description: "Every account, subscription and commitment stays in your name.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cost reduction delivered through controlled change, with every rightsizing and commitment decision documented for internal audit and operational resilience reviews.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Freeing budget from over-provisioned infrastructure and research storage, while keeping patient and research data in approved regions and tiers.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Lowering the cost to serve each customer through rightsizing, spot capacity for batch and CI workloads, and Kubernetes cost optimisation that protects gross margin.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Developer Portal and Delivery", technologies: ["Backstage", "Argo CD", "Flux", "GitHub Actions", "GitLab CI", "Azure Pipelines"] },
      { groupName: "Infrastructure and Self-Service", technologies: ["Terraform / OpenTofu", "Crossplane", "Azure Deployment Environments", "AWS Service Catalog", "Google Cloud Config Connector", "Helm"] },
      { groupName: "Runtime and Guardrails", technologies: ["AKS, EKS and GKE", "Open Policy Agent", "Kyverno", "External Secrets Operator", "OpenTelemetry", "OpenCost"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Platform Response", description: "Contractual response when a platform incident blocks your developers.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open-source platform components in your own repositories.", classification: "operational" },
      { metric: "Quarterly", label: "Developer Experience Review", description: "Adoption, DORA metrics and developer feedback reviewed with your leadership.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Golden paths that embed segregation of duties, approvals and audit evidence, so teams move quickly while meeting operational resilience and change control expectations.", complianceTags: ["FCA", "DORA (EU)", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Self-service environments with data residency, encryption and access controls built in, helping clinical and research teams deliver without bypassing governance.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Paved roads that let fast-growing engineering organisations add teams and services without multiplying infrastructure toil or onboarding time.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    seoTitle: "CI/CD Pipeline Management Services UK | Devopstrio",
    seoDescription:
      "Automate and secure software delivery with managed CI/CD pipeline services. GitHub Actions, GitLab CI, ArgoCD GitOps, build caching, and automated testing.",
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
    seoTitle: "Infrastructure as Code (IaC) Services UK | Devopstrio",
    seoDescription:
      "Enterprise Infrastructure as Code (IaC) management. Production Terraform, OpenTofu, Bicep, and CDK automation with automated drift detection and testing.",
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
    seoTitle: "Managed Cybersecurity Services UK | MSSP & 24/7 SOC | Devopstrio",
    seoDescription:
      "Managed cybersecurity for UK businesses. 24/7 SOC monitoring, managed detection and response, endpoint protection, and Cyber Essentials readiness.",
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
    seoTitle: "MDR Services London | 24/7 Managed Detection | Devopstrio",
    seoDescription:
      "Enterprise MDR services in London. 24/7 threat hunting, SentinelOne & CrowdStrike EDR telemetry, and under 15-minute incident containment by UK analysts.",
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
    seoTitle: "Cyber Essentials Certification UK | Devopstrio",
    seoDescription:
      "Guaranteed Cyber Essentials and Cyber Essentials Plus certification. Pre-audit gap analysis, automated endpoint hardening, and full remediation support.",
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
    seoTitle: "Vulnerability Management Services UK | Devopstrio",
    seoDescription:
      "Continuous vulnerability scanning, risk prioritization, and automated remediation. Tenable, Qualys, and Microsoft Defender management with monthly audits.",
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
    seoTitle: "Server Management Services UK | Linux & Windows | Devopstrio",
    seoDescription:
      "Proactive Linux and Windows server management. OS hardening, automated patching, capacity monitoring, backups, and 24/7 alerting for cloud and on-premise servers.",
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
    seoTitle: "Network Management Services UK | SD-WAN & Wi-Fi | Devopstrio",
    seoDescription:
      "Enterprise managed network services UK. SD-WAN deployment, Cisco and Meraki cloud Wi-Fi, firewall security policies, and 24/7 network monitoring SLA.",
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
    seoTitle: "Managed Database Services & DBA UK | Devopstrio",
    seoDescription:
      "24/7 managed database administration for PostgreSQL, MySQL, SQL Server, and cloud native DBs. Query optimization, automated backups, and 99.99% uptime.",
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
    ],
    techGroups: [
      { groupName: "Cloud-Native DR", technologies: ["Azure Site Recovery", "AWS Elastic Disaster Recovery", "Google Cloud Backup and DR Service", "Azure Traffic Manager", "Amazon Route 53", "Cloud DNS"] },
      { groupName: "Cross-Platform Replication", technologies: ["Zerto", "Veeam Backup & Replication", "Veeam Recovery Orchestrator", "VMware vSphere", "Microsoft Hyper-V"] },
      { groupName: "Automation and Recovery Tooling", technologies: ["Terraform", "Azure Automation", "AWS Systems Manager", "PowerShell and Bash runbooks", "Immutable backup storage"] },
    ],
    benefits: [
      { metric: "RTO < 1 Hour", label: "Representative Recovery Target", description: "Representative target for tier 1 workloads; actual RTO is agreed per system in your DR design.", classification: "representative" },
      { metric: "24/7/365", label: "Invocation Support", description: "Engineers ready to run your recovery plans at any hour.", classification: "operational" },
      { metric: "Tested", label: "Recovery Plans", description: "Regular non-disruptive test failovers with written results.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Tested recovery of important business services within impact tolerances, with evidence to support operational resilience self-assessments.", complianceTags: ["FCA", "PRA", "DORA (EU)"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Failover for clinical and research systems with patient data replicated only to approved UK regions and recovery tested without disrupting care.", complianceTags: ["NHS DSPT", "UK GDPR", "DCB0129"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Cross-region failover for customer-facing platforms, with recovery targets you can state confidently in customer contracts and security questionnaires.", complianceTags: ["SOC 2 Type II", "ISO 22301", "ISO 27001"], iconType: "tech" },
    ],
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
    ],
    techGroups: [
      { groupName: "Cloud-Native Observability", technologies: ["Azure Monitor", "Application Insights", "Amazon CloudWatch", "AWS X-Ray", "Google Cloud Monitoring", "Google Cloud Logging and Trace"] },
      { groupName: "Open Source and Instrumentation", technologies: ["OpenTelemetry", "Prometheus", "Grafana", "Grafana Loki", "Grafana Tempo", "Fluent Bit"] },
      { groupName: "Observability Platforms and Alerting", technologies: ["Datadog", "Dynatrace", "New Relic", "Grafana Cloud", "PagerDuty", "Opsgenie"] },
    ],
    benefits: [
      { metric: "24/7/365", label: "Alert Monitoring", description: "Alerts routed to engineers around the clock, not left in an inbox.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "OpenTelemetry instrumentation that works with any supported back end.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Your telemetry, dashboards and accounts stay under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "End-to-end tracing of payment and trading journeys, with log retention and access controls that support audit and operational resilience reporting.", complianceTags: ["FCA", "PCI DSS", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Observability for clinical and research systems with sensitive data filtered or masked in the telemetry pipeline before it leaves your environment.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Per-tenant and per-feature visibility into latency and errors, with telemetry costs that scale sensibly as customer numbers grow.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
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
    faqs: [
      { question: "What is the difference between co-managed and fully outsourced IT?", answer: "With co-managed IT your internal team stays in place and keeps ownership. We support them with extra capacity, tooling, and specialist skills. Fully outsourced IT means Devopstrio runs your entire IT function." },
      { question: "Who decides which tasks you handle?", answer: "We agree a responsibility matrix with your IT lead during onboarding and review it regularly, so everyone knows who owns each task." },
      { question: "Can we use our existing ticketing system?", answer: "Yes. We can work inside your existing service desk tool or provide ours, depending on what suits your team." },
    ],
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
    faqs: [
      { question: "What does RMM monitor?", answer: "Servers, laptops, desktops, and supported network devices, including CPU, memory, disk space, services, hardware health, and patch status." },
      { question: "Will the RMM agent slow down our devices?", answer: "No. The agent is lightweight and runs checks in the background with minimal impact on performance." },
      { question: "Can RMM be used alongside our in-house IT team?", answer: "Yes. Many clients use our RMM as part of a co-managed IT arrangement, with alerts routed to their own team, ours, or both." },
    ],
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
    faqs: [
      { question: "Where are your data centres located?", answer: "Our primary facilities are carrier-neutral Tier III+ data centres located in London Docklands and Slough, offering ultra-low latency connections to the City of London and Europe." },
      { question: "Is your managed hosting compliant with PCI-DSS?", answer: "Yes. Our physical data centres, network infrastructure, and virtualization platforms comply with PCI-DSS Level 1, ISO 27001, and Cyber Essentials Plus." },
      { question: "How does managed hosting compare with AWS or Azure for high-throughput applications?", answer: "For predictable, data-heavy workloads and database clusters, dedicated bare-metal hosting eliminates virtual noisy-neighbor contention and cuts bandwidth egress costs by up to 50% compared to public hyperscalers." },
    ],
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
