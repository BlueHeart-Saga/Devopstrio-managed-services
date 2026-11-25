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
    badge: "Azure, AWS & Google Cloud",
    iconName: "Cloud",
    shortDescription:
      "Day-to-day management of your cloud platform, whether you run on Microsoft Azure, AWS, or Google Cloud. Monitoring, patching, backups, security, and cost control handled by certified engineers.",
    slaTier: "Cloud Operations - 24/7 Monitoring",
    seoTitle: "Cloud Managed Services UK | Azure, AWS & GCP Support | Devopstrio",
    seoDescription:
      "Cloud managed services for UK businesses. 24/7 monitoring, patching, backups, security, and cost management for Microsoft Azure, AWS, and Google Cloud.",
    heroHeadline: "Cloud Managed Services for Azure, AWS & Google Cloud",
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
    ],
    relatedServices: ["managed-finops", "backup-disaster-recovery", "microsoft-365-management"],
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
    title: "Managed FinOps & Cloud Cost Optimization",
    category: "cloud",
    badge: "Save 30-45% Cloud Spend",
    iconName: "TrendingDown",
    shortDescription:
      "Continuous cloud cost optimization, waste elimination, automated rightsizing, and reservation governance across AWS, Azure, and Google Cloud.",
    seoTitle: "Managed FinOps & Cloud Cost Optimization | Devopstrio",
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
    seoTitle: "Managed DevOps & Platform Engineering UK | Devopstrio",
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
    title: "Backup & Disaster Recovery (DRaaS)",
    category: "infrastructure",
    badge: "RTO < 1 Hour SLA",
    iconName: "ShieldCheck",
    shortDescription:
      "Immutable cloud backups, automated replication, ransomware protection, and disaster recovery as a service with verified recovery time SLAs.",
    seoTitle: "Backup & Disaster Recovery Services UK | Devopstrio",
    seoDescription:
      "Enterprise backup and disaster recovery services UK. Immutable ransomware-safe vaults, RPO under 15 minutes, automated failover drills, and 24/7 support.",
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
    seoTitle: "SRE & Observability Services UK | 24/7 SRE | Devopstrio",
    seoDescription:
      "Enterprise Site Reliability Engineering and observability. OpenTelemetry, Datadog, Prometheus monitoring, automated runbooks, and under 15-min SLA.",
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
