import Link from "next/link";
import type { ReactNode } from "react";
export interface LocationDetail {
  slug: string;
  name: string;
  area: string;
  postcode: string;
  tagline: string;
  heroTitle: string;
  heroSubheadline: string;
  metaTitle: string;
  metaDescription: string;
  responseTime: string;
  onsiteEta: string;
  keyIndustries: string[];
  localChallenges: ReactNode[];
  servicesOffered: {
    title: string;
    description: ReactNode;
    icon: string;
  }[];
  whyChooseUs: {
    metric: string;
    label: string;
    description: ReactNode;
  }[];
  faqs: {
    q: string;
    a: ReactNode;
  }[];
}

export const locationsData: LocationDetail[] = [
  {
    slug: "it-support-london",
    name: "London (Greater & Central)",
    area: "Greater London & City",
    postcode: "EC1V, EC, WC, W, SW, SE, E",
    tagline: "London's Premier 24/7 Managed IT Support & Cloud Partner",
    heroTitle: "IT Support London and Fully Managed IT Services",
    heroSubheadline:
      "Award-winning, proactive IT support, rapid 15-minute emergency SLA triage, and senior principal engineering for ambitious businesses across London.",
    metaTitle: "IT Support London | Managed IT Services | Devopstrio",
    metaDescription:
      "Trusted London IT support company providing 24/7 managed IT services, helpdesk support, cloud migrations, and Cyber Essentials for London businesses.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 45 mins",
    keyIndustries: ["Financial Services & FinTech", "Legal & Professional Services", "Media & Creative Agencies", "Healthcare & Life Sciences", "High-Growth Tech Startups"],
    localChallenges: [
      "Slow, unresponsive helpdesks costing hours of employee billable time across London offices.",
      <>{"Fragmented hybrid workplace setups causing "}<Link href="/network-managed-services" className="contextual-internal-link">{"VPN"}</Link>{" instability and collaboration friction."}</>,
      <>{"Mounting regulatory compliance demands (FCA, "}<Link href="/locations/cyber-essentials-london" className="contextual-internal-link">{"Cyber Essentials Plus"}</Link>{", ISO 27001, GDPR)."}</>,
      "Expensive in-house recruitment bottlenecks with surging London tech salary overheads."
    ],
    servicesOffered: [
      {
        title: "24/7 London IT Helpdesk Support",
        description: "Direct access to senior Tier 2/3 UK-based engineers via phone, email, and native Slack/Teams channels.",
        icon: "Headphones"
      },
      {
        title: "Fully Managed Workplace & M365",
        description: <>{"Zero-touch "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"laptop provisioning"}</Link>{", Microsoft "}<Link href="/locations/microsoft-365-support-london" className="contextual-internal-link">{"Intune"}</Link>{" MDM, "}<Link href="/hybrid-cloud-identity-managed-services" className="contextual-internal-link">{"Entra ID"}</Link>{" identity security, and fleet lifecycle management."}</>,
        icon: "Laptop"
      },
      {
        title: "Cybersecurity & 24/7 SOC Surveillance",
        description: <>{"UK government accredited Cyber Essentials certification, "}<Link href="/locations/managed-detection-response-london" className="contextual-internal-link">{"MDR"}</Link>{" threat hunting, and automated perimeter hardening."}</>,
        icon: "ShieldCheck"
      },
      {
        title: "Cloud Infrastructure & FinOps",
        description: <>{"Certified "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Microsoft Azure"}</Link>{", "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{", and "}<Link href="/gcp-managed-services" className="contextual-internal-link">{"GCP"}</Link>{" cloud architecture, multi-cloud governance, and typically 20–40% cost elimination."}</>,
        icon: "Cloud"
      }
    ],
    whyChooseUs: [
      { metric: "< 15 min", label: "P1 Incident Triage SLA", description: "Contractually backed emergency response time." },
      { metric: "99.99%", label: "Target Infrastructure Uptime", description: <><Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"Proactive monitoring"}</Link>{" preventing downtime."}</> },
      { metric: "45 min", label: "Central London Onsite SLA", description: "Emergency field engineers on call across London." },
      { metric: "100%", label: "Client Root Sovereignty", description: "You maintain complete ownership of all licenses & data." }
    ],
    faqs: [
      {
        q: "How quickly can your London engineers respond to an IT emergency?",
        a: <>{"Our contractual "}<Link href="/service-level-agreements" className="contextual-internal-link">{"Service Level Agreement"}</Link>{" guarantees an under 15-minute response for critical P1 emergencies by senior engineers. For on-site hardware failures, our field team dispatches within 45 minutes across Central London."}</>
      },
      {
        q: "Do you support hybrid London teams with remote staff outside London?",
        a: "Yes. We manage zero-touch hardware provisioning, sending pre-configured encrypted laptops directly to employees' homes anywhere across the UK and internationally."
      },
      {
        q: "Are your contracts flexible or locked into multi-year lock-ins?",
        a: "We offer transparent 30-day rolling contracts as well as discounted annual partnerships. We earn your business every month through exceptional uptime and engineering responsiveness."
      }
    ]
  },
  {
    slug: "it-support-city-of-london",
    name: "City of London",
    area: "The City & Square Mile",
    postcode: "EC1, EC2, EC3, EC4",
    tagline: "Mission-Critical IT Support for Financial & Professional Institutions",
    heroTitle: "IT Support City of London and The Square Mile",
    heroSubheadline:
      "Ultra-low latency infrastructure, strict FCA compliance, and 24/7 follow-the-sun support engineered for the City of London's financial and professional elite.",
    metaTitle: "IT Support City of London | EC1-EC4 MSP | Devopstrio",
    metaDescription:
      "Enterprise IT support in the City of London (EC1-EC4). 15-minute SLA, FCA compliance, cloud security, and dedicated Square Mile workplace IT management.",
    responseTime: "< 10 mins",
    onsiteEta: "Within 30 mins",
    keyIndustries: ["Investment Management & Banking", "FinTech & Algorithmic Trading", "Commercial Law Firms", "Lloyd's Insurance Syndicates"],
    localChallenges: [
      "Zero tolerance for trading desk or client portal downtime.",
      <>{"Strict FCA, SOC 2 Type II, and ISO 27001 regulatory compliance and "}<Link href="/compliance-and-audits-managed-services" className="contextual-internal-link">{"audit readiness"}</Link>{"."}</>,
      <>{"Complex "}<Link href="/hybrid-cloud-managed-services" className="contextual-internal-link">{"hybrid cloud"}</Link>{" architecture spanning private financial data centres and "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{"."}</>
    ],
    servicesOffered: [
      {
        title: "Trading Desk & High-Reliability IT",
        description: "Redundant network paths, multi-monitor trading station setups, and instant P1 triage for Square Mile offices.",
        icon: "TrendingUp"
      },
      {
        title: "FCA & Cyber Essentials Plus Audits",
        description: "Hardened perimeter firewalls, immutable audit trails, and automated compliance enforcement for financial firms.",
        icon: "ShieldAlert"
      },
      {
        title: "Secure Cloud & Hybrid Architecture",
        description: <>{"Azure "}<Link href="/industries/financial-services" className="contextual-internal-link">{"Financial Services"}</Link>{" Blueprint deployment, private cloud interconnects, and strict "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"zero-trust"}</Link>{" identity."}</>,
        icon: "Lock"
      }
    ],
    whyChooseUs: [
      { metric: "< 10 min", label: "City Emergency Triage", description: "Dedicated senior team for Square Mile operations." },
      { metric: "100%", label: "FCA Alignment", description: "Designed around institutional compliance & confidentiality." },
      { metric: "30 min", label: "Bank & Monument Dispatch", description: "Rapid on-site arrival from our central engineering hub." }
    ],
    faqs: [
      {
        q: "Can you help our City firm prepare for FCA regulatory audits?",
        a: <>{"Yes. We configure automated logging, role-based access control, data loss prevention (DLP), and immutable "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"cloud backups"}</Link>{" to ensure your systems pass FCA technology reviews with ease."}</>
      }
    ]
  },
  {
    slug: "it-support-mayfair",
    name: "Mayfair & St James's",
    area: "West End Luxury & Finance",
    postcode: "W1J, W1K, SW1A",
    tagline: "Discreet, White-Glove IT Support for Private Equity & Family Offices",
    heroTitle: "IT Support Mayfair and Boutique Private Equity",
    heroSubheadline:
      "Discreet, white-glove IT stewardship and military-grade encryption tailored for Mayfair hedge funds, family offices, and executive leadership teams.",
    metaTitle: "IT Support Mayfair | White-Glove IT Services | Devopstrio",
    metaDescription:
      "Bespoke, confidential IT support in Mayfair (W1). White-glove user support, private equity cybersecurity, and rapid on-site dispatch across West London.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 35 mins",
    keyIndustries: ["Private Equity & Venture Capital", "Hedge Funds & Asset Management", "Single & Multi-Family Offices", "Luxury Brands & Art Galleries"],
    localChallenges: [
      "High-profile executive spear-phishing and targeted social engineering attacks.",
      "Need for discreet, white-glove executive VIP support without technical jargon.",
      "Secure global mobile access for partners traveling between London, New York, and Geneva."
    ],
    servicesOffered: [
      {
        title: "White-Glove VIP Support",
        description: "Direct concierge channels for managing partners and executives with zero ticketing bureaucracy.",
        icon: "Headphones"
      },
      {
        title: "Executive Cybersecurity Hardening",
        description: "Encrypted communications, hardware security keys (YubiKey), and round-the-clock dark web executive monitoring.",
        icon: "Lock"
      },
      {
        title: "Confidential Cloud Data Rooms",
        description: <>{"Strictly partitioned "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"SharePoint"}</Link>{" & "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" environments with dynamic watermarking and "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"zero-trust"}</Link>{" permissions."}</>,
        icon: "Cloud"
      }
    ],
    whyChooseUs: [
      { metric: "100%", label: "Strict Confidentiality", description: "Rigorous NDAs and background-checked principal engineers." },
      { metric: "< 15 min", label: "Executive VIP SLA", description: "Instant support for partners and executive directors." },
      { metric: "35 min", label: "Berkeley Sq Onsite ETA", description: "Direct central London field response." }
    ],
    faqs: [
      {
        q: "How do you ensure confidentiality for Mayfair family offices?",
        a: "All Devopstrio engineers are vetted with clean security clearances. We enforce zero-standing privileges, meaning our engineers only access systems under explicit, time-bounded approval."
      }
    ]
  },
  {
    slug: "it-support-shoreditch",
    name: "Shoreditch & Old Street",
    area: "East London Tech City",
    postcode: "EC2A, N1, E1",
    tagline: "Agile, Cloud-Native IT Support for High-Growth Tech & Scale-ups",
    heroTitle: "IT Support Shoreditch and Silicon Roundabout",
    heroSubheadline:
      "Modern, Slack-first IT support, Mac fleet automation, and developer-friendly cloud engineering built for Shoreditch startups and Series A-D scale-ups.",
    metaTitle: "IT Support Shoreditch | Tech Startup IT | Devopstrio",
    metaDescription:
      "Fast-paced IT support in Shoreditch and Old Street. Mac MDM, Google Workspace and M365 management, DevOps alignment, and Slack-native 24/7 user helpdesk.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 25 mins",
    keyIndustries: ["SaaS & High-Growth Startups", "FinTech Scale-ups", "Creative Digital Studios", "Web3 & AI Ventures"],
    localChallenges: [
      "Rapid employee onboarding and offboarding cycles as teams scale.",
      "Predominantly Mac/Apple hardware fleets that traditional corporate MSPs struggle to manage.",
      "Need for frictionless collaboration across Google Workspace, Slack, and GitHub."
    ],
    servicesOffered: [
      {
        title: "Modern Mac & PC MDM (Jamf / Intune)",
        description: "Zero-touch Apple Business Manager and Jamf Pro setups tailored for design and engineering teams.",
        icon: "Laptop"
      },
      {
        title: "Slack-Native IT Support",
        description: "No archaic web forms. Your team simply types in their dedicated support channel and chats with our senior engineers.",
        icon: "Terminal"
      },
      {
        title: "SOC 2 & ISO 27001 Readiness for Startups",
        description: "Fast-track technical controls for your next funding round or enterprise sales closing.",
        icon: "ShieldCheck"
      }
    ],
    whyChooseUs: [
      { metric: "Slack-1st", label: "Chat-Based Support", description: "Zero ticketing friction for fast-moving developers." },
      { metric: "Mac + PC", label: "Native Fleet MDM", description: "Expertise across Apple Silicon & Windows fleets." },
      { metric: "25 min", label: "Old St Roundabout ETA", description: "Rapid on-site engineers walking distance from Silicon Roundabout." }
    ],
    faqs: [
      {
        q: "Can you help our tech startup achieve SOC 2 compliance?",
        a: <>{"Yes. We configure automated endpoint "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"MDM"}</Link>{", disk encryption, centralized identity (Okta/"}<Link href="/hybrid-cloud-identity-managed-services" className="contextual-internal-link">{"Entra ID"}</Link>{"), and "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability scanning"}</Link>{" required by Vanta, Drata, and SOC 2 auditors."}</>
      }
    ]
  },
  {
    slug: "it-support-soho",
    name: "Soho & Covent Garden",
    area: "West End Media & Creative",
    postcode: "W1D, W1F, WC2",
    tagline: "High-Bandwidth IT Support for Film, Advertising & Media Studios",
    heroTitle: "IT Support Soho and Media District",
    heroSubheadline:
      "High-speed NAS storage, 10GbE creative networking, and rapid workstation support designed for Soho's media, post-production, and advertising houses.",
    metaTitle: "IT Support Soho | Creative Agency IT MSP | Devopstrio",
    metaDescription:
      "Specialist IT support in Soho (W1). High-performance Mac infrastructure, cloud rendering pipelines, media collaboration workflows, and 24/7 user helpdesk.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 30 mins",
    keyIndustries: ["Film & Post-Production Studios", "Advertising & Branding Agencies", "Architectural Practices", "Publishing & Digital Media"],
    localChallenges: [
      "Massive file transfer bottlenecks when rendering 4K/8K media.",
      "Hardware-intensive Mac workstations requiring specialized GPU and storage tuning.",
      "Urgent deadline pressures with zero room for rendering or network downtime."
    ],
    servicesOffered: [
      {
        title: "High-Throughput Creative Storage (NAS/SAN)",
        description: "10GbE network tuning, Synology/QNAP enterprise setups, and low-latency cloud archive replication.",
        icon: "Server"
      },
      {
        title: "Apple Creative Fleet Optimization",
        description: "Specialized support for Adobe Creative Cloud, DaVinci Resolve, Cinema 4D, and macOS video drivers.",
        icon: "Laptop"
      },
      {
        title: "Gigabit Studio Networking & Wi-Fi 6E",
        description: "Ultra-fast, congestion-free wireless and wired infrastructure for high-density production suites.",
        icon: "Globe"
      }
    ],
    whyChooseUs: [
      { metric: "10Gbps+", label: "Creative Storage Tuning", description: "Eliminate buffering during multi-stream video edits." },
      { metric: "< 15 min", label: "Production SLA", description: "Rapid support so client delivery deadlines are never missed." },
      { metric: "30 min", label: "Dean Street Onsite ETA", description: "Dedicated central London technicians." }
    ],
    faqs: [
      {
        q: "Do you understand creative software and heavy video workflows?",
        a: <>{"Yes. Our engineers specialize in high-bandwidth NAS/SAN storage, color-calibrated display networks, Adobe Creative Suite, and "}<Link href="/hybrid-cloud-managed-services" className="contextual-internal-link">{"hybrid cloud"}</Link>{" archiving."}</>
      }
    ]
  },
  {
    slug: "it-support-farringdon",
    name: "Farringdon & Smithfield",
    area: "Design & Architectural Hub",
    postcode: "EC1M, EC1A",
    tagline: "Precision IT & BIM Infrastructure for Architects, Designers & Legal Firms",
    heroTitle: "IT Support Farringdon and Smithfield",
    heroSubheadline:
      "Robust CAD/BIM workstations, secure file synchronization, and responsive 24/7 IT management for Farringdon's design, legal, and tech practices.",
    metaTitle: "IT Support Farringdon | Architectural IT | Devopstrio",
    metaDescription:
      "Expert IT support in Farringdon (EC1M). Specialized CAD/BIM infrastructure, secure file collaboration, Elizabeth Line on-site dispatch, and 24/7 helpdesk.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 25 mins",
    keyIndustries: ["Architectural Practices & BIM", "Design & Engineering Consultancies", "Chambers & Legal Boutiques", "FinTech Innovators"],
    localChallenges: [
      "Revit, AutoCAD, and Rhino cloud collaboration latency.",
      "Strict data protection for intellectual property and design tenders.",
      "Hybrid working demands across studio and site locations."
    ],
    servicesOffered: [
      {
        title: "CAD & BIM Cloud Optimization",
        description: <><Link href="/azure-virtual-desktop-managed-services" className="contextual-internal-link">{"Azure Virtual Desktop"}</Link>{" (AVD) with dedicated GPU acceleration for heavy 3D architectural rendering anywhere."}</>,
        icon: "Cpu"
      },
      {
        title: "Enterprise Document & Legal Management",
        description: "Encrypted digital document vaults, matter management integration, and automated retention compliance.",
        icon: "Lock"
      },
      {
        title: "Studio Network Resilience",
        description: <>{"Dual-WAN failover internet and managed "}<Link href="/hybrid-cloud-sd-wan-managed-services" className="contextual-internal-link">{"SD-WAN"}</Link>{" connecting London studios with regional construction sites."}</>,
        icon: "Globe"
      }
    ],
    whyChooseUs: [
      { metric: "BIM-Ready", label: "GPU Cloud Rendering", description: "High-spec virtual workstations for architects." },
      { metric: "< 15 min", label: "SLA Response", description: "Keep your design and legal teams fully productive." },
      { metric: "25 min", label: "Farringdon Station ETA", description: "Rapid on-site presence via the Elizabeth Line corridor." }
    ],
    faqs: [
      {
        q: "Can our architects work on Revit models remotely without buying expensive £4,000 laptops?",
        a: "Yes. We deploy Azure Virtual Desktop with GPU acceleration, enabling architects to run Revit, Lumion, and Rhino seamlessly from any laptop."
      }
    ]
  },
  {
    slug: "it-support-clerkenwell",
    name: "Clerkenwell",
    area: "Design District & Creative Tech",
    postcode: "EC1R, EC1V",
    tagline: "Modern IT Management for Design Showrooms & Creative Studios",
    heroTitle: "IT Support Clerkenwell and EC1",
    heroSubheadline:
      "Reliable showroom Wi-Fi, creative studio workstation care, and cloud data protection right in our home neighborhood of EC1.",
    metaTitle: "IT Support Clerkenwell | Design & Tech MSP | Devopstrio",
    metaDescription:
      "Local IT support in Clerkenwell (EC1). Proactive network maintenance, Mac and PC support, cloud migrations, and fast on-site engineering dispatch.",
    responseTime: "< 10 mins",
    onsiteEta: "Within 15 mins",
    keyIndustries: ["Showroom & Commercial Interior Design", "Creative Software Houses", "Digital PR & Marketing", "Publishing & Media"],
    localChallenges: [
      "Showroom Wi-Fi drops and audio-visual streaming interruptions during client events.",
      "Data silos between on-premise studio servers and cloud collaborative drives."
    ],
    servicesOffered: [
      {
        title: "Showroom & Studio Wi-Fi Excellence",
        description: "Enterprise access points (UniFi / Cisco Meraki) providing guest isolation and uninterrupted presentations.",
        icon: "Globe"
      },
      {
        title: "Hybrid Studio Cloud Migration",
        description: <>{"Seamless migration of bulky design assets to Microsoft "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"SharePoint"}</Link>{", Teams, and "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" Files with zero downtime."}</>,
        icon: "Cloud"
      }
    ],
    whyChooseUs: [
      { metric: "15 min", label: "Neighborhood Onsite ETA", description: "We are physically based in the EC1 corridor." },
      { metric: "< 10 min", label: "Helpdesk Triage", description: "Instant support for Clerkenwell teams." }
    ],
    faqs: [
      {
        q: "Why choose Devopstrio for Clerkenwell IT support?",
        a: "Our UK headquarters is based right in the EC1V corridor. When you have a hardware issue, our engineers can be at your door in 15 minutes."
      }
    ]
  },
  {
    slug: "it-support-marylebone",
    name: "Marylebone & Harley Street",
    area: "Medical & Private Healthcare",
    postcode: "W1U, W1G",
    tagline: "CQC-Compliant Healthcare IT & Private Clinic Stewardship",
    heroTitle: "IT Support Marylebone and Harley Street Medical",
    heroSubheadline:
      "CQC-aligned data protection, secure electronic patient record management, and discreet on-site IT for Marylebone's premier medical clinics.",
    metaTitle: "IT Support Marylebone | Medical Clinic IT | Devopstrio",
    metaDescription:
      "Medical-grade IT support in Marylebone and Harley Street. CQC compliance, patient data security, encrypted email, and rapid clinic technical response.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 35 mins",
    keyIndustries: ["Private Medical Clinics & Harley St Practices", "Dental Specialists & Surgical Centres", "Boutique Consultancies", "Wealth Advisory"],
    localChallenges: [
      "Rigorous CQC and Caldicott guardian data privacy regulations.",
      "Unreliable appointment booking or digital front-door systems impacting patient care.",
      "Encrypted patient communications and secure medical record sharing."
    ],
    servicesOffered: [
      {
        title: "CQC & NHS DSPT Compliance Alignment",
        description: <>{"Complete technical compliance including "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"encrypted backups"}</Link>{", access control matrices, and audit logging."}</>,
        icon: "ShieldCheck"
      },
      {
        title: "Clinic Network & Hardware Resilience",
        description: "Medical practice reception workstations, digital imaging integrations, and zero-downtime clinic internet.",
        icon: "HeartPulse"
      }
    ],
    whyChooseUs: [
      { metric: "CQC-Ready", label: "Healthcare Data Standard", description: "Strict patient data privacy and audit compliance." },
      { metric: "< 15 min", label: "Clinic Urgent SLA", description: "Ensures reception and consultation rooms never freeze." }
    ],
    faqs: [
      {
        q: "Do you have experience supporting private clinics and healthcare practices?",
        a: "Yes. We configure encrypted email, secure patient management systems, and audit-ready data retention aligning with CQC and GDPR standards."
      }
    ]
  },
  {
    slug: "it-support-fitzrovia",
    name: "Fitzrovia",
    area: "Digital Agencies & Brand Studios",
    postcode: "W1W, W1T",
    tagline: "Agile, Creative-First IT Support for Fitzrovia Agencies",
    heroTitle: "IT Support Fitzrovia and Charlotte Street",
    heroSubheadline:
      "Creative studio Mac workflows, zero-friction remote onboarding, and fast cloud connectivity for Fitzrovia's marketing and digital pioneers.",
    metaTitle: "IT Support Fitzrovia | Creative Agency MSP | Devopstrio",
    metaDescription:
      "High-performance IT support in Fitzrovia (W1W). Apple Mac MDM, cloud collaboration, high-speed agency Wi-Fi, and 24/7 dedicated engineering support.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 30 mins",
    keyIndustries: ["Digital Marketing Agencies", "PR & Communications Firms", "Brand Consultancies", "Architecture & Interior Design"],
    localChallenges: [
      "Frequent new client pitch deadlines requiring instant tech reliability.",
      "Multi-tenant agency networks prone to Wi-Fi drops and bottlenecks."
    ],
    servicesOffered: [
      {
        title: "Agency Pitch & Presentation Readiness",
        description: "High-reliability conference room systems, Zoom/Teams room setups, and bulletproof boardroom Wi-Fi.",
        icon: "Laptop"
      },
      {
        title: "Cloud Creative Collaboration",
        description: <>{"Google Workspace & "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" hybrid integrations with Slack, Figma, and Dropbox Enterprise."}</>,
        icon: "Cloud"
      }
    ],
    whyChooseUs: [
      { metric: "Pitch-Ready", label: "Boardroom Audio/Visual", description: "Zero audio or screen sharing glitches during key pitches." },
      { metric: "< 15 min", label: "Rapid Helpdesk", description: "Direct communication with engineers." }
    ],
    faqs: [
      {
        q: "Can you manage our Google Workspace and Apple fleet?",
        a: "Yes. We manage mixed Apple and PC environments alongside Google Workspace, Microsoft 365, and modern creative agency SaaS tools."
      }
    ]
  },
  {
    slug: "it-support-london-bridge",
    name: "London Bridge & Southwark",
    area: "South Bank Commercial Corridor",
    postcode: "SE1, SE1P",
    tagline: "Enterprise-Grade IT Support for South Bank Corporates",
    heroTitle: "IT Support London Bridge and The Shard Corridor",
    heroSubheadline:
      "Ultra-reliable cloud services, cybersecurity, and 24/7 technical monitoring for London Bridge's corporate, healthcare, and logistics enterprises.",
    metaTitle: "IT Support London Bridge | SE1 Managed IT | Devopstrio",
    metaDescription:
      "Professional IT support in London Bridge and Southwark (SE1). Fast on-site arrival, enterprise cloud management, cybersecurity, and 15-minute response SLA.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 30 mins",
    keyIndustries: ["Commercial Law & Professional Services", "Maritime & Global Logistics", "Healthcare & Biomedical Research", "Financial Consultancies"],
    localChallenges: [
      "High volume of corporate data traffic across hybrid workforces.",
      <>{"24/7 operational requirements for international "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"supply chain"}</Link>{" and legal partners."}</>
    ],
    servicesOffered: [
      {
        title: "24/7 Global Follow-the-Sun IT",
        description: "Round-the-clock incident response across London, US, and Asia timezones for global operations.",
        icon: "Clock"
      },
      {
        title: "Disaster Recovery & Business Continuity",
        description: <>{"Immutable "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"cloud backups"}</Link>{" with RTO < 1 hour, ensuring business resilience against ransomware and outages."}</>,
        icon: "LifeBuoy"
      }
    ],
    whyChooseUs: [
      { metric: "24/7/365", label: "Active Operations", description: "Continuous monitoring day and night." },
      { metric: "< 15 min", label: "Emergency SLA", description: "Contractually committed response times." }
    ],
    faqs: [
      {
        q: "Do you support businesses with international offices outside London?",
        a: "Yes. Our follow-the-sun engineering footprint in London, the US, and India delivers uninterrupted 24/7 support across all timezones."
      }
    ]
  },
  {
    slug: "it-support-victoria",
    name: "Victoria & Westminster",
    area: "Government & Corporate Corridors",
    postcode: "SW1E, SW1V, SW1P",
    tagline: "High-Security IT Support for Policy, NGOs & Corporate HQs",
    heroTitle: "IT Support Victoria and Westminster",
    heroSubheadline:
      "Secure government-grade data protection, executive boardroom resilience, and reliable IT management across Victoria and Westminster.",
    metaTitle: "IT Support Victoria | Westminster IT MSP | Devopstrio",
    metaDescription:
      "High-security IT support in Victoria and Westminster (SW1). Cyber Essentials accreditation, encrypted government compliance, and 24/7 engineer helpdesk.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 30 mins",
    keyIndustries: ["Policy Consultancies & Public Affairs", "Charities & Global NGOs", "Corporate Headquarters", "Engineering Consultancies"],
    localChallenges: [
      "Heightened nation-state cyber threat risks and sensitive public interest data.",
      <>{"Demands for strict "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" and ISO 27001 regulatory frameworks."}</>
    ],
    servicesOffered: [
      {
        title: "Government & NGO Cybersecurity",
        description: <>{"Multi-layered defense, "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"zero-trust"}</Link>{" endpoint access, and advanced email anti-phishing protection."}</>,
        icon: "ShieldAlert"
      },
      {
        title: "Hybrid Boardroom Collaboration",
        description: <>{"Encrypted "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft Teams"}</Link>{" and Zoom Room integration for sensitive stakeholder briefings."}</>,
        icon: "Users"
      }
    ],
    whyChooseUs: [
      { metric: "Accredited", label: "Cyber Essentials", description: "UK government recognized security standards." },
      { metric: "< 15 min", label: "Westminster SLA", description: "Fast resolution for sensitive policy teams." }
    ],
    faqs: [
      {
        q: "Can you assist with public sector and NGO compliance frameworks?",
        a: "Yes. We guide organizations through Cyber Essentials, ISO 27001, and secure cloud tenant configurations."
      }
    ]
  },
  {
    slug: "it-support-hammersmith",
    name: "Hammersmith & Chiswick",
    area: "West London Enterprise Corridor",
    postcode: "W6, W4",
    tagline: "Scalable IT Support for Global HQs & Multinational Offices",
    heroTitle: "IT Support Hammersmith and West London",
    heroSubheadline:
      "Enterprise network management, multinational cloud scaling, and 24/7 technical support for Hammersmith's global headquarters.",
    metaTitle: "IT Support Hammersmith | West London MSP | Devopstrio",
    metaDescription:
      "Scalable IT support in Hammersmith and West London (W6). Enterprise server management, cloud migrations, fast on-site response, and 24/7 monitoring.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 40 mins",
    keyIndustries: ["Multinational Corporate HQs", "Biotechnology & Pharmaceuticals", "Media & Entertainment Broadcasters", "E-commerce Retailers"],
    localChallenges: [
      <>{"Large-scale multi-floor office networks requiring robust Wi-Fi roaming and "}<Link href="/hybrid-cloud-sd-wan-managed-services" className="contextual-internal-link">{"SD-WAN"}</Link>{"."}</>,
      "Coordination with overseas parent companies and international IT governance."
    ],
    servicesOffered: [
      {
        title: "Enterprise Multi-Floor SD-WAN",
        description: "Zero-packet-loss corporate networking, structured cabling audits, and redundant failover links.",
        icon: "Globe"
      },
      {
        title: "Co-Managed IT & Infrastructure Scaling",
        description: "Seamlessly augmenting internal enterprise IT teams with after-hours coverage and specialized cloud engineering.",
        icon: "Users"
      }
    ],
    whyChooseUs: [
      { metric: "Co-Managed", label: "Team Augmentation", description: "Support for internal IT departments." },
      { metric: "< 15 min", label: "P1 Incident Triage", description: "Guaranteed critical response times." }
    ],
    faqs: [
      {
        q: "Do you offer co-managed IT support to assist our existing in-house IT team?",
        a: <>{"Yes. We act as an extension of your internal team, taking on overnight 24/7 tier 1/2 "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{" tickets or handling specialized "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"cloud infrastructure"}</Link>{" projects."}</>
      }
    ]
  },
  {
    slug: "it-support-croydon",
    name: "Croydon & South London",
    area: "South London Tech & Commercial Hub",
    postcode: "CR0, CR9",
    tagline: "Cost-Effective, Enterprise-Grade IT Support for South London",
    heroTitle: "IT Support Croydon and South London Commercial Hub",
    heroSubheadline:
      "Affordable, fully managed IT support, server modernization, and rapid technical triage for Croydon's growing commercial and tech enterprises.",
    metaTitle: "IT Support Croydon | South London IT MSP | Devopstrio",
    metaDescription:
      "Affordable enterprise IT support in Croydon (CR0). Managed cloud services, fast helpdesk, server maintenance, and Cyber Essentials across South London.",
    responseTime: "< 15 mins",
    onsiteEta: "Within 45 mins",
    keyIndustries: ["Logistics & Distribution", "Commercial Construction & Real Estate", "Retail & Wholesale Trade", "Technology & Business Services"],
    localChallenges: [
      <>{"Aging on-premise "}<Link href="/server-managed-services" className="contextual-internal-link">{"physical servers"}</Link>{" slowing down daily warehouse and office operations."}</>,
      <>{"High IT costs from legacy suppliers without modern "}<Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"proactive monitoring"}</Link>{"."}</>
    ],
    servicesOffered: [
      {
        title: "Cloud Migration & Server Modernization",
        description: <>{"Retire expensive on-premise physical servers and migrate to "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" and "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" cloud with zero disruption."}</>,
        icon: "Cloud"
      },
      {
        title: "SME Fixed-Price IT Support",
        description: "Predictable, transparent per-user monthly billing with no hidden fees or surprise hourly charges.",
        icon: "Coins"
      }
    ],
    whyChooseUs: [
      { metric: "Fixed Cost", label: "Predictable Billing", description: "No surprise invoices or hidden charges." },
      { metric: "< 15 min", label: "Guaranteed SLA", description: "Fast support whenever your team needs help." }
    ],
    faqs: [
      {
        q: "How can Croydon businesses reduce IT support costs without sacrificing quality?",
        a: <>{"Our fixed-fee "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" model consolidates your "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"helpdesk"}</Link>{", antivirus, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{", and cloud licensing under one predictable monthly contract, typically saving clients 25-40% compared to fragmented vendors."}</>
      }
    ]
  }
];
