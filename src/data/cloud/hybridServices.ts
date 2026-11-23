import { CloudServiceItem } from "./types";

export const hybridCloudServices: CloudServiceItem[] = [
  {
    id: "hybrid-managed-services",
    slug: "managed-services",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Managed Services & Unified Operations",
    category: "cloud",
    badge: "Hybrid Infrastructure",
    iconName: "Layers",
    shortDescription:
      "Unified 24/7 management across on-premises data centres, private clouds, VMware/Hyper-V, and public hyperscalers (Azure, AWS, GCP) under a single operational SLA.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "Hybrid Cloud Managed Services Provider UK | 24/7 Hybrid MSP | Devopstrio",
    seoDescription:
      "Enterprise Hybrid Cloud managed services UK. Unified 24/7 monitoring, patch management, networking, and governance across on-premise data centres and public clouds.",
    heroHeadline: "Enterprise Hybrid Cloud Managed Services",
    heroSubheadline:
      "Bridge on-premises infrastructure and hyperscale cloud with unified 24/7 monitoring, single-pane governance, and guaranteed enterprise SLAs.",
    heroCtas: {
      primary: { label: "Request Hybrid Infrastructure Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule Hybrid Architecture Discovery", href: "/request-consultation" },
    },
    claims: [
      { value: "Single Pane", label: "Unified Governance", classification: "operational", disclaimer: "Centralized monitoring across on-premises and multi-cloud estates.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment across hybrid infrastructure nodes.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Ensured via redundant interconnects and high-availability topologies.", approved: true },
    ],
    overviewParagraphs: [
      "Modern enterprises rarely operate in a single environment. Balancing legacy on-premises data centre investments with the agility of public hyperscalers creates operational complexity, security fragmentation, and tool sprawl.",
      "Devopstrio delivers an integrated Hybrid Cloud Managed Service. We provide a single accountable operational team managing your on-premises VMware/Hyper-V servers alongside Azure, AWS, and GCP. Utilizing Azure Arc, AWS Outposts, SD-WAN, and unified observability, we deliver consistent 99.99% reliability across your entire hybrid estate.",
    ],
    challenges: [
      "Siloed operational teams managing on-prem hardware and cloud subscriptions separately.",
      "Inconsistent security baselines and patch cadences between physical servers and cloud VMs.",
      "Complex network interconnects suffering from latency spikes and unmanaged routing tables.",
    ],
    solutionHeading: "Unified Hybrid Stewardship",
    solutionDescription:
      "We provide centralized 24/7 monitoring, automated patch baselines, and cross-venue disaster recovery under a single contractual SLA.",
    differentiatorBullets: [
      "Single pane of glass monitoring uniting on-premises VMware/Hyper-V with Azure, AWS, and GCP",
      "Unified patch management orchestrating maintenance across physical and virtual servers",
      "Contractual < 15 minute response time for critical infrastructure outages anywhere in your estate",
    ],
    capabilities: [
      { number: "01", title: "Unified Hybrid Monitoring & Alerting", description: "Consolidating telemetry from on-prem SNMP/agents and cloud APIs into a single high-priority queue.", deliverables: ["Unified dashboard visualization", "Cross-environment alert deduplication", "24/7 critical incident response"] },
      { number: "02", title: "Cross-Environment Patch Management", description: "Automated patch baselines, maintenance windows, and rollback verification across physical and cloud VMs.", deliverables: ["Unified patch compliance reporting", "Staged ring deployments", "Zero-day vulnerability remediation"] },
      { number: "03", title: "Hybrid Network & Interconnect Operations", description: "Managing ExpressRoute, Direct Connect, and redundant SD-WAN/IPsec tunnels connecting data centres to clouds.", deliverables: ["BGP routing optimization", "Throughput & latency monitoring", "Automated failover testing"] },
    ],
    inclusions: [
      { title: "Hybrid Operational Coverage", description: "Comprehensive management scope.", items: ["On-premises server and VM administration", "Public cloud subscription management", "Hybrid network interconnect monitoring", "Quarterly executive performance reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Hybrid Estate Discovery", description: "Auditing on-premises hardware, virtualization, cloud subscriptions, and network links.", outcome: "Hybrid Infrastructure Scorecard." },
      { step: "02", title: "Control Plane Unification", description: "Deploying unified agents (Azure Arc / Datadog) and standardizing network policies.", outcome: "Single pane of glass governance." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Proactive monitoring, patch management, and rapid incident response.", outcome: "99.99% hybrid estate availability." },
    ],
    techGroups: [
      { groupName: "Hybrid Platforms", technologies: ["Azure Arc", "AWS Outposts", "Google Distributed Cloud", "VMware vSphere", "Microsoft Hyper-V"] },
      { groupName: "Networking", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "SD-WAN", "IPsec VPN Mesh"] },
    ],
    benefits: [
      { metric: "100%", label: "Single-Pane Visibility", description: "Total visibility across on-prem and cloud venues.", classification: "operational" },
      { metric: "< 15 min", label: "Triage SLA", description: "Unified response regardless of infrastructure location.", classification: "contractual" },
    ],
    industries: [
      { name: "Financial Services", description: "Strict compliance maintaining core transaction ledgers on-premise and digital apps in the cloud.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "Can Devopstrio manage on-premises hardware as well as public cloud?", answer: "Yes. Our team manages physical servers, storage arrays (SAN/NAS), and virtualization clusters (VMware, Hyper-V) alongside Azure, AWS, and GCP." },
    ],
    businessChallenges: ["Operational silos", "Fragmented monitoring", "Inconsistent patching"],
    devopstrioSolution: "Unified hybrid cloud managed services offering single-pane governance and 24/7 SRE support.",
    scopeOfServices: [{ title: "Hybrid Operations", description: "24/7 cross-venue monitoring and patching." }],
    keyCapabilities: ["Single Pane Monitoring", "Unified Patching", "Interconnect Management", "Azure Arc / Outposts"],
    technologies: ["Azure Arc", "AWS Outposts", "VMware", "ExpressRoute", "Direct Connect"],
    businessBenefits: [{ metric: "100%", label: "Visibility", description: "Single control plane." }],
    relatedServices: ["consulting-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-consulting-services",
    slug: "consulting-services",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Consulting & Workload Placement",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic workload placement analysis, Total Cost of Ownership (TCO) modeling between on-prem and cloud, latency optimization, and hybrid architecture roadmaps.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Hybrid Cloud Consulting Services UK | Hybrid Cloud Strategy | Devopstrio",
    seoDescription:
      "Independent Hybrid Cloud consulting services UK. Workload placement modeling, TCO analysis between on-premise and cloud, and enterprise hybrid architecture design.",
    heroHeadline: "Hybrid Cloud Consulting & Strategy Advisory",
    heroSubheadline:
      "Principal-led workload placement analysis, hybrid interconnect architecture, and TCO optimization to maximize existing data centre investments while leveraging cloud scale.",
    heroCtas: {
      primary: { label: "Schedule 30-Min Architecture Discovery", href: "/request-consultation" },
      secondary: { label: "Request Hybrid TCO Assessment", href: "/request-it-assessment" },
    },
    claims: [
      { value: "100%", label: "Vendor-Neutral Advisory", classification: "operational", disclaimer: "Objective workload placement recommendations based purely on ROI.", approved: true },
      { value: "30-50%", label: "TCO Optimization", classification: "representative", disclaimer: "Identified by balancing on-prem capital vs cloud operational expense.", approved: true },
    ],
    overviewParagraphs: [
      "Not every workload belongs in the public cloud. Latency constraints, data sovereignty mandates, and predictable steady-state compute requirements often make on-premises or private cloud hosting significantly more economical than public hyperscalers.",
      "Devopstrio's Hybrid Cloud Consulting Practice helps enterprise leadership make data-backed infrastructure decisions. We evaluate your applications for latency, security, and utilization, modeling true Total Cost of Ownership (TCO) to determine whether each workload should remain on-premise, move to colocation, or migrate to Azure, AWS, or GCP.",
    ],
    challenges: [
      "Premature cloud migrations resulting in unexpected data egress costs and performance regressions.",
      "Difficulty justifying hardware refresh capital expenditures versus ongoing cloud OpEx.",
      "Lack of architectural blueprints for low-latency interconnects between on-prem and cloud.",
    ],
    solutionHeading: "Data-Driven Workload Placement",
    solutionDescription:
      "We provide comprehensive technical and financial modeling to architect an optimal balance between on-premises infrastructure and cloud agility.",
    differentiatorBullets: [
      "Objective TCO modeling factoring hardware amortization, power, cooling, and cloud egress fees",
      "Low-latency interconnect blueprints (ExpressRoute, Direct Connect, SD-WAN)",
      "Compliance-ready data residency architectures for regulated industries",
    ],
    capabilities: [
      { number: "01", title: "Workload Suitability & Placement Analysis", description: "Evaluating applications against latency, compliance, IOPS, and network egress to determine ideal hosting venue.", deliverables: ["Workload placement matrix", "Latency sensitivity scorecard", "Regulatory compliance review"] },
      { number: "02", title: "Financial & TCO Modeling", description: "Comparing 3-year and 5-year CapEx hardware refresh models against equivalent cloud OpEx scenarios.", deliverables: ["Comprehensive TCO comparison model", "Cloud egress fee projections", "Break-even analysis"] },
      { number: "03", title: "Hybrid Network Architecture Design", description: "Designing resilient, high-speed interconnects between on-premises data centres and cloud provider regions.", deliverables: ["High-Level Network Design (HLD)", "BGP routing and failover topology", "Equipment specification document"] },
    ],
    inclusions: [
      { title: "Consulting Assets", description: "Delivered documentation.", items: ["Workload Placement Decision Matrix", "Hybrid TCO Financial Model", "High-Level Architecture Diagrams", "Executive Steering Briefing"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery & Application Inventory", description: "Cataloging server inventory, performance telemetry, and compliance mandates.", outcome: "Application Profile Inventory." },
      { step: "02", title: "Financial & Technical Modeling", description: "Evaluating workload suitability, latency models, and 5-year TCO projections.", outcome: "Hybrid Strategy & TCO Report." },
      { step: "03", title: "Executive Handover & Roadmap", description: "Presenting recommendations to executive stakeholders with clear implementation phases.", outcome: "Actionable Hybrid Architecture Roadmap." },
    ],
    techGroups: [
      { groupName: "Modeling Tools", technologies: ["Azure TCO Calculator", "AWS Pricing Calculator", "VMware vRealize / Aria", "Live Optics"] },
      { groupName: "Platforms", technologies: ["VMware vSphere", "Hyper-V", "Azure", "AWS", "Google Cloud"] },
    ],
    benefits: [
      { metric: "30-50%", label: "TCO Savings", description: "Optimized placement avoiding cloud egress traps.", classification: "representative" },
      { metric: "100%", label: "Compliance Assured", description: "Data residency aligned with strict legal standards.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Balancing on-prem core banking security with cloud fintech agility.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How do you decide whether a workload should stay on-premises or move to the cloud?", answer: "We analyze steady-state versus bursty compute patterns, data egress volumes, hardware lifecycle status, and regulatory compliance. Predictable, high-I/O workloads with high egress often remain on-premises, while bursty or customer-facing apps move to cloud." },
    ],
    businessChallenges: ["Cloud cost shock", "Egress fees", "Unclear migration ROI"],
    devopstrioSolution: "Independent workload placement analysis delivering 3-year TCO models and resilient hybrid architectures.",
    scopeOfServices: [{ title: "Workload Placement", description: "Data-driven venue selection." }],
    keyCapabilities: ["Workload Placement", "TCO Modeling", "Hybrid Network Design", "Egress Optimization"],
    technologies: ["Live Optics", "Azure", "AWS", "VMware"],
    businessBenefits: [{ metric: "30-50%", label: "TCO Reduction", description: "Optimal venue selection." }],
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-infrastructure-management",
    slug: "infrastructure-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Infrastructure & Interconnect Management",
    category: "infrastructure",
    badge: "Core Infrastructure",
    iconName: "Server",
    shortDescription:
      "Enterprise management of on-premises VMware/Hyper-V virtualization, storage arrays, SD-WAN interconnects, and redundant cloud direct connections.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "Hybrid Infrastructure & Interconnect Management UK | Devopstrio",
    seoDescription:
      "Comprehensive hybrid cloud infrastructure management UK. VMware, Hyper-V, SAN storage, ExpressRoute, Direct Connect, and SD-WAN operations.",
    heroHeadline: "Hybrid Infrastructure & Interconnect Operations",
    heroSubheadline:
      "Resilient on-premises virtualization, enterprise storage arrays, and high-speed cloud interconnects managed by certified infrastructure engineers.",
    heroCtas: {
      primary: { label: "Request Infrastructure Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with a Hybrid Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-path network interconnects and redundant virtualization clusters.", approved: true },
      { value: "< 15 min", label: "Critical Incident Response", classification: "contractual", disclaimer: "Direct senior SRE hardware and network triage.", approved: true },
    ],
    overviewParagraphs: [
      "Operating a hybrid cloud estate requires managing physical hardware, virtualization layers, and network circuits in harmony with cloud providers. A failure in an on-premises core switch or a misconfigured BGP route can isolate critical applications from the cloud.",
      "Devopstrio manages the complete physical and virtual infrastructure lifecycle. We administer VMware vSphere and Microsoft Hyper-V clusters, manage SAN/NAS enterprise storage, optimize SD-WAN network meshes, and monitor ExpressRoute and Direct Connect circuits.",
    ],
    challenges: [
      "Hardware component failures causing unplanned virtualization cluster degradation.",
      "Complex BGP routing issues on hybrid interconnects causing traffic blackholing.",
      "Storage array capacity exhaustion impacting database transaction performance.",
    ],
    solutionHeading: "End-to-End Hybrid Stewardship",
    solutionDescription:
      "We provide 24/7 proactive monitoring, firmware patching, and network routing administration across your physical and cloud infrastructure.",
    differentiatorBullets: [
      "Complete management of on-premises hypervisors, SAN storage, and core switching",
      "Automated BGP failover testing between Direct Connect/ExpressRoute and IPsec VPNs",
      "Proactive hardware warranty and capacity forecasting preventing unexpected outages",
    ],
    capabilities: [
      { number: "01", title: "Virtualization Cluster Administration", description: "Managing VMware vSphere/ESXi, vCenter, and Microsoft Hyper-V clusters with automated DRS and HA tuning.", deliverables: ["Hypervisor patch management", "Cluster capacity planning", "HA/DRS automated failover testing"] },
      { number: "02", title: "Enterprise Storage & SAN Management", description: "Configuring and monitoring SAN/NAS storage arrays (Pure Storage, NetApp, Dell EMC) and storage fabrics.", deliverables: ["LUN provisioning & zoning", "Snapshot lifecycle automation", "Storage performance and IOPS tuning"] },
      { number: "03", title: "Dedicated Cloud Interconnect Operations", description: "Configuring and operating ExpressRoute, Direct Connect, and SD-WAN networks with multi-path BGP routing.", deliverables: ["Interconnect latency monitoring", "Route table & BGP maintenance", "Automated secondary tunnel failover"] },
    ],
    inclusions: [
      { title: "Infrastructure Scope", description: "Complete physical and virtual coverage.", items: ["Hypervisor and OS patching", "Storage array monitoring", "Interconnect circuit health management", "Quarterly capacity & firmware reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Infrastructure Audit", description: "Assessing hypervisors, storage arrays, network switches, and interconnect links.", outcome: "Hybrid Infrastructure Health Report." },
      { step: "02", title: "Hardening & Redundancy", description: "Configuring multi-path I/O, redundant BGP routing, and automated failover.", outcome: "Resilient hybrid infrastructure baseline." },
      { step: "03", title: "24/7 Proactive Operations", description: "Continuous hardware and network telemetry monitoring with rapid incident resolution.", outcome: "99.99% hybrid infrastructure uptime." },
    ],
    techGroups: [
      { groupName: "Virtualization & Storage", technologies: ["VMware vSphere", "Microsoft Hyper-V", "Pure Storage", "NetApp", "Dell EMC"] },
      { groupName: "Interconnect Networking", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "Cisco SD-WAN", "Fortinet"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Redundant cluster and network design.", classification: "contractual" },
      { metric: "100%", label: "Multi-Path I/O", description: "Zero single points of failure.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Ultra-reliable data centre and cloud interconnects for financial trading systems.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "Do you provide on-site hardware dispatch if a physical component fails?", answer: "We coordinate with your hardware vendor's on-site support contracts (e.g. Dell ProSupport, HPE Pointnext) for part replacement while our team handles virtualization failovers remotely." },
    ],
    businessChallenges: ["Hardware failures", "Interconnect routing errors", "Storage bottlenecks"],
    devopstrioSolution: "24/7 hybrid infrastructure and network operations engineered for 99.99% availability.",
    scopeOfServices: [{ title: "Virtualization & Network Ops", description: "VMware, storage, and interconnect management." }],
    keyCapabilities: ["VMware vSphere", "Enterprise SAN", "ExpressRoute / Direct Connect", "BGP Routing"],
    technologies: ["VMware", "Hyper-V", "ExpressRoute", "Direct Connect"],
    businessBenefits: [{ metric: "99.99%", label: "Target Uptime", description: "Multi-path resilience." }],
    relatedServices: ["managed-services", "security-management", "backup-disaster-recovery"],
  },

  {
    id: "hybrid-cloud-migration",
    slug: "cloud-migration",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Migration & Workload Transition",
    category: "cloud",
    badge: "Cloud Migration Practice",
    iconName: "Workflow",
    shortDescription:
      "Phased migration and bidirectional workload movement between on-premises data centres and public clouds with zero data loss and coexistence support.",
    slaTier: "Enterprise Migration",
    seoTitle: "Hybrid Cloud Migration Services UK | On-Prem to Cloud | Devopstrio",
    seoDescription:
      "Enterprise Hybrid Cloud migration services UK. Seamless, phased workload migration between on-premise data centres and public clouds with zero business interruption.",
    heroHeadline: "Hybrid Cloud Migration & Workload Transition",
    heroSubheadline:
      "De-risk complex enterprise transitions with phased migration waves, hybrid coexistence frameworks, and zero-data-loss cutover execution.",
    heroCtas: {
      primary: { label: "Request Hybrid Migration Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Migration Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero", label: "Data Loss Target (RPO = 0)", classification: "operational", disclaimer: "Continuous block-level replication, pre-cutover validation, and rollback protection.", approved: true },
      { value: "100%", label: "Coexistence Support", classification: "operational", disclaimer: "Applications remain fully integrated during multi-month migration waves.", approved: true },
    ],
    overviewParagraphs: [
      "Enterprise migrations to the cloud are rarely a weekend cutover. Complex estates require months of hybrid coexistence where migrated cloud services must communicate seamlessly with legacy databases remaining on-premises.",
      "Devopstrio executes structured hybrid migrations that maintain seamless connectivity throughout the transition. We establish high-speed interconnects, manage bidirectional data synchronization, migrate workloads in prioritized waves, and validate application performance at every step.",
    ],
    challenges: [
      "Latency and security issues when split application tiers communicate between on-prem and cloud.",
      "Risk of database synchronization failures during multi-week coexistence periods.",
      "Lack of rollback mechanisms if migrated services experience performance regressions in the cloud.",
    ],
    solutionHeading: "Coexistence-First Migration Methodology",
    solutionDescription:
      "We design hybrid coexistence architectures that ensure seamless performance and security while workloads are migrated in controlled, low-risk waves.",
    differentiatorBullets: [
      "Dedicated hybrid interconnects engineered prior to migration eliminating latency bottlenecks",
      "Bidirectional replication enabling immediate, risk-free rollback if required",
      "Comprehensive application dependency discovery using automated network traffic mapping",
    ],
    capabilities: [
      { number: "01", title: "Dependency Discovery & Wave Design", description: "Mapping complex multi-tier application dependencies and scheduling logical migration waves to minimize cross-venue chatter.", deliverables: ["Application dependency map", "Wave migration schedule", "Network bandwidth requirement model"] },
      { number: "02", title: "Hybrid Network Coexistence Setup", description: "Deploying low-latency interconnects, split-horizon DNS, and routing policies allowing on-prem and cloud components to communicate seamlessly.", deliverables: ["Hybrid DNS configuration", "Interconnect routing setup", "Firewall inspection rules"] },
      { number: "03", title: "Continuous Replication & Cutover Execution", description: "Utilizing block-level and database replication tools to synchronize data continuously prior to scheduled cutovers.", deliverables: ["Test failover validation", "Zero-data-loss production cutover", "Post-cutover hypercare support"] },
    ],
    inclusions: [
      { title: "Migration Deliverables", description: "Complete transition scope.", items: ["Discovery and dependency analysis", "Coexistence network engineering", "Wave execution and data replication", "30-day post-migration hypercare"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess & Wave Design", description: "Auditing application dependencies and structuring migration waves.", outcome: "Hybrid Migration Execution Plan." },
      { step: "02", title: "Coexistence Network Setup", description: "Establishing interconnects, hybrid DNS, and security rules.", outcome: "Seamless hybrid communication active." },
      { step: "03", title: "Execution & Stabilization", description: "Executing wave cutovers with continuous replication and validation.", outcome: "Successful workload transition." },
    ],
    techGroups: [
      { groupName: "Migration Tools", technologies: ["Azure Migrate", "AWS Application Migration Service", "VMware HCX", "Database Migration Service"] },
      { groupName: "Networking", technologies: ["ExpressRoute", "Direct Connect", "Route 53 Resolver", "Azure DNS Private Resolver"] },
    ],
    benefits: [
      { metric: "Zero", label: "Data Loss", description: "Continuous replication safeguards all transaction logs.", classification: "contractual" },
      { metric: "100%", label: "Coexistence", description: "Apps communicate seamlessly across venues during migration.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Phased migration of enterprise banking platforms under strict regulatory audit.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How do you handle application dependencies when one tier moves to the cloud while another stays on-prem?", answer: "We utilize low-latency dedicated interconnects (ExpressRoute/Direct Connect) and engineer local caching or database read replicas in the cloud to minimize cross-venue latency penalties." },
    ],
    businessChallenges: ["Cutover downtime", "Cross-venue latency", "Unplanned rollback"],
    devopstrioSolution: "Coexistence-first hybrid migration framework ensuring zero data loss and uninterrupted business operations.",
    scopeOfServices: [{ title: "Wave Migration", description: "Phased discovery, replication, and cutover." }],
    keyCapabilities: ["Dependency Mapping", "VMware HCX", "Hybrid DNS Coexistence", "Zero Data Loss"],
    technologies: ["VMware HCX", "Azure Migrate", "AWS MGN", "ExpressRoute"],
    businessBenefits: [{ metric: "Zero", label: "Data Loss", description: "Continuous block-level replication." }],
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-security-management",
    slug: "security-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Security, Zero-Trust & Identity",
    category: "cybersecurity",
    badge: "Cloud Security Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "Unified Zero-Trust security across on-premises and multi-cloud environments, Microsoft Entra ID hybrid identity, microsegmentation, and 24/7 SOC surveillance.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Hybrid Cloud Security & Zero-Trust Services UK | Devopstrio",
    seoDescription:
      "Enterprise Hybrid Cloud security services UK. Unified Zero-Trust identity, on-prem to cloud microsegmentation, Microsoft Sentinel SIEM, and 24/7 SOC threat detection.",
    heroHeadline: "Hybrid Cloud Security & Zero-Trust Architecture",
    heroSubheadline:
      "Eliminate perimeter vulnerabilities with unified Zero-Trust identity, hybrid microsegmentation, and 24/7 SOC surveillance engineered by certified security architects.",
    heroCtas: {
      primary: { label: "Request Hybrid Security Posture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule SOC Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Threat Triage SLA", classification: "contractual", disclaimer: "24/7 continuous SOC surveillance across on-prem and cloud.", approved: true },
      { value: "100%", label: "Zero-Trust Enforcement", classification: "operational", disclaimer: "Universal identity and microsegmentation policies.", approved: true },
    ],
    overviewParagraphs: [
      "Securing a hybrid cloud estate requires moving beyond trusted local networks. Attackers who breach an on-premises workstation can traverse VPN or ExpressRoute connections to compromise public cloud infrastructure if Zero-Trust controls are not enforced.",
      "Devopstrio delivers 24/7 managed hybrid security. We unify identity governance with Microsoft Entra ID Cloud Sync, enforce microsegmentation across on-prem and cloud firewalls, ingest all security logs into a central SIEM (Microsoft Sentinel), and contain threats with automated playbooks.",
    ],
    challenges: [
      "Lateral movement risks allowing compromised on-premises systems to access cloud data stores.",
      "Fragmented identity stores with orphaned Active Directory accounts creating privilege escalation vulnerabilities.",
      "Lack of centralized security logging across physical firewalls, on-prem servers, and cloud resources.",
    ],
    solutionHeading: "Unified Hybrid Threat Defense",
    solutionDescription:
      "We deliver unified Cloud Security Posture Management (CSPM) and threat detection backed by our 24/7 Security Operations Centre.",
    differentiatorBullets: [
      "Unified identity governance synchronizing on-premises Active Directory with Microsoft Entra ID",
      "Cross-venue microsegmentation preventing lateral movement between data centre and cloud tiers",
      "Centralized SIEM/SOAR monitoring in Microsoft Sentinel ingesting on-prem and cloud telemetry",
    ],
    capabilities: [
      { number: "01", title: "Hybrid Identity & Access Governance", description: "Deploying Entra ID Connect, Conditional Access, and multi-factor authentication across on-prem and cloud applications.", deliverables: ["Conditional Access baseline hardening", "Pass-through authentication setup", "Privileged access management (PIM)"] },
      { number: "02", title: "Hybrid Microsegmentation & Firewalls", description: "Configuring Next-Generation Firewalls (Fortinet, Palo Alto) and cloud firewalls to restrict traffic to explicit least privilege.", deliverables: ["Interconnect firewall policy rules", "Microsegmentation policy design", "Intrusion prevention (IPS) tuning"] },
      { number: "03", title: "Centralized SIEM & 24/7 SOC Surveillance", description: "Ingesting on-premises Syslog, Windows Event Logs, and cloud telemetry into a unified 24/7 SOC queue.", deliverables: ["Custom KQL analytic rules", "Automated threat containment playbooks", "24/7 incident response SLA"] },
    ],
    inclusions: [
      { title: "Managed Security Scope", description: "Comprehensive hybrid defense.", items: ["24/7 SIEM monitoring across all venues", "Weekly vulnerability scan reports", "Identity auditing and orphan account cleanup", "Monthly executive compliance reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Hybrid Security Audit", description: "Assessing Active Directory health, firewall rules, and cloud posture.", outcome: "Hybrid Security Assessment Report." },
      { step: "02", title: "Zero-Trust & SIEM Deployment", description: "Standardizing Conditional Access and streaming logs into central SIEM.", outcome: "Fully operational hybrid SOC monitoring." },
      { step: "03", title: "Continuous Surveillance", description: "24/7 monitoring, threat hunting, and automated incident containment.", outcome: "Rapid threat mitigation and audit readiness." },
    ],
    techGroups: [
      { groupName: "Identity & SIEM", technologies: ["Microsoft Entra ID", "Microsoft Sentinel", "Active Directory", "Defender for Identity"] },
      { groupName: "Firewalls & Network", technologies: ["Azure Firewall", "AWS Network Firewall", "Palo Alto Networks", "Fortinet"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Threat Triage SLA", description: "Rapid response to critical hybrid security alerts.", classification: "contractual" },
      { metric: "100%", label: "Zero-Trust Alignment", description: "Universal identity verification across all venues.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA and PCI-DSS compliant security monitoring across hybrid environments.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How do you prevent attackers from moving laterally from on-premises to our cloud environment?", answer: "We enforce strict microsegmentation at the interconnect layer, require continuous re-authentication with Conditional Access, and deploy Microsoft Defender for Identity to detect lateral movement techniques in real time." },
    ],
    businessChallenges: ["Lateral threat movement", "Identity sprawl", "Fragmented security logs"],
    devopstrioSolution: "Unified Zero-Trust security and 24/7 Sentinel SIEM monitoring across on-prem and cloud.",
    scopeOfServices: [{ title: "Hybrid Threat Defense", description: "24/7 SOC monitoring and Zero-Trust identity." }],
    keyCapabilities: ["Entra ID Hybrid Sync", "Zero-Trust Microsegmentation", "Microsoft Sentinel", "Defender for Identity"],
    technologies: ["Microsoft Sentinel", "Entra ID", "Palo Alto", "Azure Firewall"],
    businessBenefits: [{ metric: "< 15m", label: "Triage SLA", description: "Rapid threat containment." }],
    relatedServices: ["managed-services", "infrastructure-management", "cloud-migration"],
  },

  {
    id: "hybrid-network-management",
    slug: "network-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Network & SD-WAN Management",
    category: "infrastructure",
    badge: "Network Operations",
    iconName: "Globe",
    shortDescription:
      "Enterprise management of ExpressRoute, Direct Connect, SD-WAN fabrics, high-availability IPsec VPN mesh networks, and hybrid DNS resolution.",
    slaTier: "Enterprise Network - P1 < 15 min",
    seoTitle: "Hybrid Cloud Network & SD-WAN Management UK | Devopstrio",
    seoDescription:
      "Comprehensive hybrid cloud network management UK. ExpressRoute, Direct Connect, SD-WAN, IPsec VPN mesh, and hybrid DNS resolution managed 24/7.",
    heroHeadline: "Hybrid Cloud Network & SD-WAN Management",
    heroSubheadline:
      "High-speed dedicated cloud interconnects, resilient SD-WAN fabrics, and seamless cross-environment DNS resolution engineered for zero packet loss.",
    heroCtas: {
      primary: { label: "Request Hybrid Network Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with a Network Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-path redundant interconnects with automated failover.", approved: true },
      { value: "< 5ms", label: "Jitter SLA", classification: "contractual", disclaimer: "Optimized BGP routing on dedicated cloud interconnects.", approved: true },
    ],
    overviewParagraphs: [
      "The performance of a hybrid cloud architecture depends entirely on the stability and latency of its network fabric. Packet loss, routing flapping, and DNS misconfigurations between on-premises data centres and cloud providers degrade application responsiveness and create intermittent outages.",
      "Devopstrio designs and manages high-performance hybrid network fabrics. We administer dedicated ExpressRoute and Direct Connect circuits, deploy SD-WAN overlay networks, configure automated IPsec VPN failovers, and maintain unified hybrid DNS resolvers.",
    ],
    challenges: [
      "Intermittent latency spikes and packet loss over unmanaged hybrid VPN connections.",
      "Split-brain DNS issues where cloud resources cannot resolve on-premises hostnames.",
      "Complex BGP routing configurations causing asymmetric routing and dropped sessions.",
    ],
    solutionHeading: "Enterprise Hybrid Network Stewardship",
    solutionDescription:
      "We provide 24/7 proactive monitoring, BGP route table optimization, and capacity forecasting across your entire hybrid network.",
    differentiatorBullets: [
      "Automated dual-homed interconnect failover testing between Direct Connect/ExpressRoute and backup VPNs",
      "Unified hybrid DNS architecture using Azure Private Resolver and Route 53 Resolver",
      "Proactive bandwidth utilization forecasting preventing network link saturation",
    ],
    capabilities: [
      { number: "01", title: "Dedicated Cloud Interconnect Management", description: "Operating ExpressRoute and Direct Connect circuits, partner cross-connects, and BGP peering sessions.", deliverables: ["BGP route table maintenance", "Latency and throughput monitoring", "Circuit failover runbooks"] },
      { number: "02", title: "SD-WAN & IPsec Mesh Networking", description: "Deploying and maintaining enterprise SD-WAN fabrics (Cisco, Fortinet, Meraki) connecting branch offices and data centres to clouds.", deliverables: ["Dynamic traffic steering policies", "Encrypted IPsec tunnel maintenance", "QoS bandwidth prioritization"] },
      { number: "03", title: "Hybrid DNS Resolution Architecture", description: "Configuring bidirectional DNS resolution between on-premises Active Directory DNS and cloud private DNS zones.", deliverables: ["Conditional forwarding rules", "Azure/AWS private DNS resolver setup", "Automated zone synchronization"] },
    ],
    inclusions: [
      { title: "Network Operations Scope", description: "Comprehensive management.", items: ["24/7 circuit and tunnel monitoring", "BGP routing adjustments", "Firmware patching for network appliances", "Monthly network performance reports"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network Topology Audit", description: "Evaluating bandwidth utilization, BGP routes, and DNS forwarding configurations.", outcome: "Hybrid Network Health Scorecard." },
      { step: "02", title: "Interconnect Optimization", description: "Configuring multi-path BGP routing, QoS, and dedicated private DNS resolvers.", outcome: "High-performance, low-latency network baseline." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Real-time packet loss and latency monitoring with rapid incident resolution.", outcome: "99.99% hybrid network availability." },
    ],
    techGroups: [
      { groupName: "Cloud Interconnects", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "Google Cloud Interconnect"] },
      { groupName: "SD-WAN & Routing", technologies: ["Cisco SD-WAN", "Fortinet FortiGate", "BGP Routing", "Azure Route Server"] },
      { groupName: "Hybrid DNS", technologies: ["Azure Private Resolver", "AWS Route 53 Inbound/Outbound Endpoints", "Windows DNS"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Redundant dual-homed circuit architecture.", classification: "contractual" },
      { metric: "100%", label: "Seamless DNS", description: "Bidirectional resolution between on-prem and cloud.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Low-latency network links engineered for real-time market data and banking transactions.", complianceTags: ["FCA", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does hybrid DNS work between on-premises Active Directory and Azure/AWS?", answer: "We deploy private DNS resolvers (Azure Private Resolver or Route 53 Resolver endpoints) that listen on your virtual networks and conditionally forward queries for on-premises domains to your data centre DNS servers, and vice versa." },
    ],
    businessChallenges: ["Interconnect downtime", "DNS resolution failures", "High network latency"],
    devopstrioSolution: "24/7 hybrid network and SD-WAN operations ensuring seamless connectivity and zero packet loss.",
    scopeOfServices: [{ title: "Network Operations", description: "Interconnect, SD-WAN, and hybrid DNS management." }],
    keyCapabilities: ["ExpressRoute / Direct Connect", "SD-WAN Fabrics", "Hybrid DNS Resolvers", "BGP Route Optimization"],
    technologies: ["ExpressRoute", "Direct Connect", "Cisco SD-WAN", "Route 53 Resolver"],
    businessBenefits: [{ metric: "99.99%", label: "Network Uptime", description: "Ensured by redundant routing." }],
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Backup & Disaster Recovery (DRaaS)",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "ShieldAlert",
    shortDescription:
      "On-premises to cloud backup replication, immutable air-gapped ransomware protection, Disaster Recovery as a Service (DRaaS), RPO < 15 min, and quarterly failover drills.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "Hybrid Cloud Backup & Disaster Recovery (DRaaS) UK | Devopstrio",
    seoDescription:
      "Enterprise Hybrid Cloud backup and disaster recovery (DRaaS) services UK. On-premises to cloud immutable backups, RPO < 15 min, RTO < 1h, and quarterly DR testing.",
    heroHeadline: "Hybrid Cloud Backup & Disaster Recovery (DRaaS)",
    heroSubheadline:
      "Protect on-premises servers with immutable cloud replication, automated Disaster Recovery as a Service (DRaaS), and guaranteed RTO/RPO SLAs.",
    heroCtas: {
      primary: { label: "Request Disaster Recovery Readiness Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule DR Strategy Call", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Target RPO", classification: "contractual", disclaimer: "Continuous replication for critical on-premises databases and VMs.", approved: true },
      { value: "< 1 hour", label: "Target RTO", classification: "contractual", disclaimer: "Automated cloud spin-up failover orchestration.", approved: true },
    ],
    overviewParagraphs: [
      "Storing backups exclusively on-premises leaves enterprises vulnerable to physical disasters, local hardware corruption, and ransomware attacks that target local storage. Secondary on-premises disaster recovery sites are expensive to build and maintain.",
      "Devopstrio provides Disaster Recovery as a Service (DRaaS) leveraging the public cloud as an elastic, on-demand recovery target. We continuously replicate your on-premises VMware, Hyper-V, and physical servers to immutable cloud vaults in Azure or AWS. During a disaster, your servers spin up in the cloud within minutes.",
    ],
    challenges: [
      "High capital costs of maintaining secondary colocation data centres for disaster recovery.",
      "Ransomware strains actively seeking out and encrypting local NAS/SAN backup repositories.",
      "Inability to test disaster recovery failovers without taking production systems offline.",
    ],
    solutionHeading: "Elastic Cloud Disaster Recovery",
    solutionDescription:
      "We replace expensive secondary data centres with on-demand cloud replication and automated failover orchestration, backed by regular scheduled drills.",
    differentiatorBullets: [
      "Pay for compute only during a disaster or test—drastically reducing secondary site overhead",
      "Air-gapped, immutable cloud backup repositories immune to local ransomware encryption",
      "Automated quarterly non-disruptive DR test failovers into isolated cloud VPCs/VNets",
    ],
    capabilities: [
      { number: "01", title: "Continuous On-Prem to Cloud Replication", description: "Configuring block-level continuous replication of VMware and Hyper-V virtual machines to Azure/AWS.", deliverables: ["Replication policy configuration", "Bandwidth throttling and scheduling", "Replication health monitoring"] },
      { number: "02", title: "Immutable Ransomware Cloud Vaults", description: "Storing recovery points in WORM-compliant cloud vaults with multi-user authorization and soft delete.", deliverables: ["Immutable vault policy locks", "Ransomware detection alerts", "Daily backup success verification"] },
      { number: "03", title: "Automated Cloud Spin-Up & Failover", description: "Pre-configuring automated recovery runbooks that provision networking, compute, and DNS in the cloud during an outage.", deliverables: ["Automated cloud failover scripts", "Quarterly non-disruptive testing", "Executive recovery audit reports"] },
    ],
    inclusions: [
      { title: "DRaaS Deliverables", description: "Complete continuity coverage.", items: ["Daily backup verification", "Failed backup remediation within 2 hours", "Quarterly non-disruptive test failovers", "Annual DR executive audit report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "BIA & RTO/RPO Definition", description: "Evaluating application dependencies and defining recovery objectives.", outcome: "Hybrid Disaster Recovery Strategy." },
      { step: "02", title: "Replication & Vault Implementation", description: "Deploying replication agents, immutable vaults, and automated failover scripts.", outcome: "Operational cloud recovery target." },
      { step: "03", title: "Continuous Validation", description: "Daily job monitoring and quarterly non-disruptive disaster recovery testing.", outcome: "Guaranteed recovery compliance." },
    ],
    techGroups: [
      { groupName: "Replication & DR", technologies: ["Azure Site Recovery (ASR)", "AWS Elastic Disaster Recovery (DRS)", "Veeam Cloud Connect", "Zerto"] },
      { groupName: "Cloud Storage", technologies: ["Azure Immutable Blob Storage", "AWS S3 Glacier Vault Lock", "Azure Backup Server"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Target RPO", description: "Minimal data loss for critical systems.", classification: "contractual" },
      { metric: "< 1 hour", label: "Target RTO", description: "Rapid service restoration in the cloud.", classification: "contractual" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA-compliant operational resilience and continuous disaster recovery testing.", complianceTags: ["FCA", "ISO 22301", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does Disaster Recovery as a Service (DRaaS) save money compared to a secondary data centre?", answer: "With DRaaS, your replicated data sits in low-cost cloud storage. You only pay for full virtual machine compute and RAM when you trigger an actual disaster failover or run a scheduled drill, saving up to 70% in ongoing costs." },
    ],
    businessChallenges: ["Secondary data centre expense", "Ransomware backup encryption", "Untested recovery"],
    devopstrioSolution: "Managed DRaaS leveraging public cloud as an elastic, immutable disaster recovery target.",
    scopeOfServices: [{ title: "DRaaS Orchestration", description: "Continuous replication and automated cloud failover." }],
    keyCapabilities: ["RPO < 15m", "RTO < 1h", "Immutable Cloud Vaults", "Quarterly DR Drills"],
    technologies: ["Azure Site Recovery", "AWS DRS", "Veeam", "Immutable Storage"],
    businessBenefits: [{ metric: "< 1h", label: "RTO Target", description: "Rapid automated recovery." }],
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-cost-optimization",
    slug: "cost-optimization",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud FinOps & TCO Optimization",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Holistic financial management across on-premises data centre capital and public cloud operational expenditure, license mobility, and waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "Hybrid Cloud FinOps & TCO Optimization Services UK | Devopstrio",
    seoDescription:
      "Reduce hybrid infrastructure costs by 25-40% with Devopstrio's managed Hybrid FinOps services. License mobility, on-prem vs cloud TCO balancing, and waste elimination.",
    heroHeadline: "Hybrid Cloud FinOps & TCO Optimization",
    heroSubheadline:
      "Optimize total infrastructure spend across on-premises data centres and public clouds with unified FinOps governance, license mobility, and waste reduction.",
    heroCtas: {
      primary: { label: "Request Free Hybrid Cost Audit", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "25-40%", label: "Average TCO Savings", classification: "representative", disclaimer: "Achieved through license mobility, rightsizing, and venue optimization.", approved: true },
      { value: "100%", label: "Total Cost Visibility", classification: "operational", disclaimer: "Unified reporting combining on-premises and multi-cloud costs.", approved: true },
    ],
    overviewParagraphs: [
      "Managing costs in a hybrid environment requires understanding both CapEx (data centre power, hardware amortization, virtualization licensing) and OpEx (cloud compute, egress traffic, storage subscriptions). Without holistic financial visibility, enterprises waste capital in both venues simultaneously.",
      "Devopstrio delivers an ongoing Hybrid Cloud FinOps partnership. We unify financial reporting across your on-premises assets and cloud subscriptions, leverage software license mobility (such as Azure Hybrid Benefit and Bring-Your-Own-License), and eliminate underutilized resources across both environments.",
    ],
    challenges: [
      "Lack of unified visibility into total technology spend across on-prem and cloud.",
      "Paying full price for cloud operating systems when existing on-premises software licenses can be repurposed.",
      "Unanticipated cloud egress and interconnect bandwidth fees inflating monthly bills.",
    ],
    solutionHeading: "Unified Hybrid Financial Stewardship",
    solutionDescription:
      "We provide unified cost tracking, license mobility optimization, and resource rightsizing across your physical and cloud infrastructure.",
    differentiatorBullets: [
      "Maximizing license mobility (Azure Hybrid Benefit, AWS BYOL) to save up to 55% on cloud compute",
      "Unified dashboard tracking on-prem colocation/hardware costs alongside public cloud invoices",
      "Network routing optimization minimizing data egress charges between data centres and clouds",
    ],
    capabilities: [
      { number: "01", title: "License Mobility & BYOL Optimization", description: "Mapping on-premises Microsoft and Oracle licenses to cloud subscriptions to eliminate redundant OS and database licensing fees.", deliverables: ["License inventory & mobility audit", "Azure Hybrid Benefit implementation", "AWS BYOL compliance verification"] },
      { number: "02", title: "Cross-Environment Rightsizing", description: "Analyzing utilization across on-prem hypervisors and cloud VMs to eliminate over-provisioning and reclaim wasted capacity.", deliverables: ["VM rightsizing execution plan", "On-prem host consolidation modeling", "Orphaned storage cleanup"] },
      { number: "03", title: "Egress & Interconnect Cost Control", description: "Analyzing network traffic patterns to optimize routing and eliminate expensive public internet data transfers.", deliverables: ["Data egress audit report", "Direct Connect / ExpressRoute traffic optimization", "Cache and CDN recommendations"] },
    ],
    inclusions: [
      { title: "FinOps Deliverables", description: "Direct actions to reduce TCO.", items: ["Monthly hybrid cost reduction audits", "License mobility allocation management", "Egress fee optimization", "Quarterly executive FinOps reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Total Estate Financial Audit", description: "Reviewing on-prem hardware depreciation, licensing, and cloud billing records.", outcome: "Hybrid TCO Optimization Scorecard." },
      { step: "02", title: "Immediate Quick-Win Savings", description: "Applying license mobility benefits and terminating orphaned resources.", outcome: "15-25% immediate cost reduction." },
      { step: "03", title: "Continuous Governance", description: "Ongoing rightsizing, commitment planning, and unified cost attribution.", outcome: "Sustained long-term cost efficiency." },
    ],
    techGroups: [
      { groupName: "Cost & Licensing Tools", technologies: ["Azure Cost Management", "AWS Cost Explorer", "Microsoft Volume Licensing Center (VLSC)", "Power BI"] },
      { groupName: "Platforms", technologies: ["Azure", "AWS", "VMware", "Microsoft SQL Server", "Windows Server"] },
    ],
    benefits: [
      { metric: "35%+", label: "Average TCO Savings", description: "Direct reduction in combined infrastructure spend.", classification: "representative" },
      { metric: "100%", label: "Spend Visibility", description: "Unified view of on-prem CapEx and cloud OpEx.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Optimizing technology spend while maintaining high-availability SLAs.", complianceTags: ["FinOps Foundation", "FCA"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does software license mobility work when moving to the cloud?", answer: "If you have active Software Assurance on Windows Server or SQL Server licenses, programs like Azure Hybrid Benefit and AWS License Manager allow you to apply those licenses in the cloud, paying only for the underlying hardware compute and saving up to 55%." },
    ],
    businessChallenges: ["Dual-venue waste", "Redundant software licensing", "Unpredictable egress costs"],
    devopstrioSolution: "Managed Hybrid FinOps providing license mobility optimization and unified cost governance.",
    scopeOfServices: [{ title: "TCO Audits", description: "Comprehensive on-prem and cloud spend analysis." }],
    keyCapabilities: ["License Mobility", "BYOL Optimization", "Egress Cost Reduction", "Unified Reporting"],
    technologies: ["Azure Cost Management", "AWS Cost Explorer", "Power BI", "VLSC"],
    businessBenefits: [{ metric: "35%", label: "TCO Reduction", description: "Measured across client portfolios." }],
    relatedServices: ["managed-services", "consulting-services", "infrastructure-management"],
  },
];
