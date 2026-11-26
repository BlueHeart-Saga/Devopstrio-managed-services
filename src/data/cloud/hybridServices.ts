import { CloudServiceItem } from "./types";

export const hybridCloudServices: CloudServiceItem[] = [
  {
    id: "hybrid-managed-services",
    slug: "managed-services",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Managed Services",
    category: "cloud",
    badge: "Hybrid Infrastructure",
    iconName: "Layers",
    shortDescription:
      "Unified 24/7 management across on-premises data centres, private clouds, VMware/Hyper-V, and public hyperscalers (Azure, AWS, GCP) under a single operational SLA.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "Hybrid Cloud Managed Services UK | Hybrid MSP | Devopstrio",
    seoDescription:
      "Enterprise hybrid cloud managed services UK. Unified operations across on-premise data centres, private clouds, VMware, and hyperscale public clouds.",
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
    title: "Hybrid Cloud Consulting",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic workload placement analysis, Total Cost of Ownership (TCO) modeling between on-prem and cloud, latency optimization, and hybrid architecture roadmaps.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Hybrid Cloud Consulting Services UK | Devopstrio",
    seoDescription:
      "Independent Hybrid Cloud consulting services UK. Workload placement modeling, TCO analysis between on-premise and cloud, and enterprise architecture.",
    heroHeadline: "Hybrid Cloud Consulting Services",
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
    relatedServices: ["workload-placement", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-workload-placement",
    slug: "workload-placement",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Workload Placement",
    category: "cloud",
    badge: "Placement Advisory",
    iconName: "Scale",
    shortDescription:
      "Workload-by-workload placement decisions across on-premises, private cloud, Azure, AWS, Google Cloud and edge, scored on cost, latency, data residency, licensing and compliance.",
    slaTier: "Enterprise Advisory - Fixed Scope",
    seoTitle: "Hybrid Workload Placement UK | Devopstrio",
    seoDescription:
      "Hybrid workload placement UK. Portfolio assessment, placement scoring and repatriation analysis across on-premises, private cloud, Azure, AWS, GCP and edge.",
    heroHeadline: "Hybrid Workload Placement: The Right Venue for Every Application",
    heroSubheadline:
      "We assess your application portfolio and score each workload against cost, latency, data residency, licensing and compliance criteria, so every placement decision is documented and defensible.",
    heroCtas: {
      primary: { label: "Request a Workload Placement Assessment", href: "/request-it-assessment" },
      secondary: { label: "Discuss Your Application Portfolio", href: "/request-consultation" },
    },
    claims: [
      { value: "100%", label: "Vendor-Neutral Recommendations", classification: "operational", disclaimer: "Placement scoring is independent of hyperscaler or hardware vendor incentives.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Placement criteria, scores and evidence are delivered to you in open formats you can reuse.", approved: true },
      { value: "Audit-ready", label: "Placement Decision Records", classification: "operational", disclaimer: "Each recommendation is recorded with its criteria, evidence and assumptions.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Discovery data and assessment outputs remain under your ownership.", approved: true },
    ],
    overviewParagraphs: [
      "Most organisations now run a mix of on-premises, private cloud and public cloud, but the venue for each application is often decided by habit, a single migration programme or a hardware refresh date rather than by the application's own requirements. The result is latency-sensitive systems sitting far from their users, regulated data in the wrong jurisdiction, and licence costs that double when a workload moves.",
      "Devopstrio's workload placement service applies a consistent, documented set of criteria to every application in your portfolio. We gather discovery and performance data, score each workload for latency, data residency, licensing, compliance, integration dependencies and cost profile, and recommend a venue: on-premises, private cloud, Azure, AWS, Google Cloud, edge or a SaaS replacement. Where a workload already in public cloud would be better placed elsewhere, we carry out repatriation analysis. Broader hybrid strategy sits with our hybrid cloud consulting service, and detailed financial modelling with our hybrid TCO assessment.",
    ],
    challenges: [
      "Placement decisions made per programme or per project, with no consistent criteria across the portfolio.",
      "Latency-sensitive or chatty applications split across venues, causing performance problems after migration.",
      "Software licensing changes, such as VMware subscription bundles or Oracle and Microsoft cloud licensing rules, altering the economics of a venue after the decision is made.",
      "Workloads already in public cloud that cost more or perform worse than expected, with no structured way to evaluate repatriation.",
    ],
    solutionHeading: "Consistent Criteria, Documented Decisions",
    solutionDescription:
      "We build a placement scoring model agreed with your architecture, security, finance and compliance stakeholders, then apply it to every workload so recommendations are comparable, repeatable and traceable.",
    differentiatorBullets: [
      "Weighted scoring across cost profile, latency, data residency, licensing, compliance and dependencies",
      "Dependency mapping so tightly coupled applications are placed together, not split across venues",
      "Repatriation analysis for public cloud workloads using real utilisation and billing data",
      "Placement model handed over for reuse on every new application, not a one-off report",
    ],
    capabilities: [
      {
        number: "01",
        title: "Portfolio Discovery and Dependency Mapping",
        description: "Collecting inventory, utilisation and network flow data with tools such as Azure Migrate, Google Cloud Migration Center and AWS Application Discovery Service, then grouping applications by dependency.",
        deliverables: ["Application and server inventory", "Dependency groups and network flow map", "Utilisation and performance baseline"],
      },
      {
        number: "02",
        title: "Placement Criteria and Scoring Model",
        description: "Agreeing weighted criteria with stakeholders, covering latency tolerance, data classification and residency, licensing constraints, regulatory obligations, integration needs and cost profile.",
        deliverables: ["Weighted placement criteria", "Workload scoring model", "Data classification and residency map"],
      },
      {
        number: "03",
        title: "Venue Recommendation and Licensing Review",
        description: "Scoring each workload against on-premises, private cloud, Azure, AWS, Google Cloud, edge platforms such as Azure Local and AWS Outposts, and SaaS options, with a licensing review for each venue.",
        deliverables: ["Per-workload venue recommendation", "Licensing impact notes per venue", "Placement decision records"],
      },
      {
        number: "04",
        title: "Repatriation Analysis",
        description: "Evaluating public cloud workloads that may be better served on-premises or in private cloud, using billing exports, utilisation history, egress volumes and operational effort.",
        deliverables: ["Repatriation candidate shortlist", "Risk and effort assessment", "Recommended sequencing and exit approach"],
      },
    ],
    inclusions: [
      { title: "Discovery", description: "Understanding the portfolio.", items: ["Inventory and utilisation collection", "Application owner interviews", "Dependency and data flow mapping", "Data classification review"] },
      { title: "Assessment", description: "Scoring every workload.", items: ["Agreed weighted placement criteria", "Per-workload scoring and venue fit", "Licensing and compliance review", "Repatriation analysis for cloud-hosted workloads"] },
      { title: "Handover", description: "Decisions you can act on.", items: ["Placement decision register", "Wave-ready workload groupings", "Reusable scoring model and guidance", "Executive summary briefing"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discover and Map", description: "Collecting inventory, utilisation and dependency data and interviewing application owners.", outcome: "A complete, dependency-grouped application portfolio." },
      { step: "02", title: "Score and Recommend", description: "Applying the agreed placement criteria to each workload and testing recommendations with stakeholders.", outcome: "A documented venue recommendation for every workload." },
      { step: "03", title: "Hand Over and Embed", description: "Delivering the decision register, workload groupings and scoring model, and training your architects to apply it.", outcome: "A repeatable placement process for new and changing applications." },
    ],
    techGroups: [
      { groupName: "Discovery and Assessment", technologies: ["Azure Migrate", "Google Cloud Migration Center", "AWS Application Discovery Service", "Dell Live Optics"] },
      { groupName: "Target Venues", technologies: ["VMware Cloud Foundation", "Microsoft Hyper-V", "Azure Local", "AWS Outposts", "Google Distributed Cloud"] },
      { groupName: "Cost and Usage Data", technologies: ["Microsoft Cost Management", "AWS Cost Explorer", "Google Cloud Billing Export", "FOCUS Cost Data"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Decision Trail", description: "Every placement recorded with its criteria, evidence and assumptions for audit and review.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Recommendations and scoring model are vendor-neutral and fully owned by you.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Discovery data and assessment outputs remain under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Placement decisions that account for operational resilience, important business services and FCA and PRA expectations on outsourcing and concentration risk.", complianceTags: ["FCA", "PRA SS2/21", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Placing patient and research data workloads according to data classification, UK residency requirements and clinical system latency needs.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Deciding which platform components suit public cloud elasticity and which steady-state services are better run on owned or colocated infrastructure.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is workload placement different from your hybrid cloud consulting and TCO assessment services?", answer: "Hybrid cloud consulting sets the overall strategy and target architecture. Our hybrid TCO assessment builds the detailed financial model. Workload placement sits between them: it applies agreed criteria to each individual application and records where it should run and why." },
      { question: "What criteria do you use to score a workload?", answer: "We agree weighted criteria with your stakeholders, typically covering latency tolerance, data classification and residency, licensing constraints, regulatory obligations, integration dependencies, scalability needs and cost profile. The weights reflect your priorities, so the model differs between organisations." },
      { question: "Do you recommend moving workloads out of public cloud?", answer: "Only where the evidence supports it. Our repatriation analysis uses billing, utilisation and egress data alongside operational effort and risk. Some workloads are better on-premises or in private cloud, while others should stay where they are or be optimised in place." },
      { question: "How does software licensing affect placement?", answer: "Licensing can change the cost of a venue significantly. We review the rules that apply to your estate, such as Microsoft licensing on dedicated and shared hosts, Azure Hybrid Benefit, Oracle cloud licensing policies and VMware subscription changes, and record the impact against each recommendation." },
    ],
    businessChallenges: ["Inconsistent placement decisions", "Post-migration performance problems", "Licensing surprises", "Unclear repatriation case"],
    devopstrioSolution: "Vendor-neutral workload placement using agreed, weighted criteria to recommend and document the right venue for every application.",
    scopeOfServices: [{ title: "Portfolio Assessment", description: "Discovery, dependency mapping and data classification." }, { title: "Placement and Repatriation", description: "Per-workload scoring, venue recommendations and repatriation analysis." }],
    keyCapabilities: ["Portfolio Assessment", "Placement Scoring", "Dependency Mapping", "Repatriation Analysis"],
    technologies: ["Azure Migrate", "Google Cloud Migration Center", "AWS Application Discovery Service", "Azure Local", "AWS Outposts"],
    businessBenefits: [{ metric: "Audit-ready", label: "Placement Records", description: "Documented, repeatable decisions for every workload." }],
    relatedServices: ["consulting-services", "tco-assessment", "cloud-migration", "interconnect-management"],
  },

  {
    id: "hybrid-infrastructure-management",
    slug: "infrastructure-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Infrastructure Management",
    category: "infrastructure",
    badge: "Core Infrastructure",
    iconName: "Server",
    shortDescription:
      "Enterprise management of on-premises VMware/Hyper-V virtualization, storage arrays, SD-WAN interconnects, and redundant cloud direct connections.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "Hybrid Cloud Infrastructure Management UK | Devopstrio",
    seoDescription:
      "Enterprise hybrid cloud infrastructure management UK. Unified bare-metal, hypervisor, storage array, and public cloud monitoring under a single SLA.",
    heroHeadline: "Hybrid Infrastructure Operations",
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
    relatedServices: ["interconnect-management", "managed-services", "security-management", "backup-disaster-recovery"],
  },

  {
    id: "hybrid-interconnect-management",
    slug: "interconnect-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Interconnect Management",
    category: "infrastructure",
    badge: "Private Connectivity",
    iconName: "Network",
    shortDescription:
      "Design and 24/7 management of private connectivity between your data centres and clouds: ExpressRoute, AWS Direct Connect, Cloud Interconnect, colocation fabrics and BGP routing.",
    slaTier: "Enterprise Network - P1 < 15 min",
    seoTitle: "Hybrid Interconnect Management UK | Devopstrio",
    seoDescription:
      "Managed hybrid interconnects UK. ExpressRoute, AWS Direct Connect, Google Cloud Interconnect, Equinix Fabric and Megaport, BGP routing and circuit monitoring.",
    heroHeadline: "Hybrid Interconnect Management for Resilient Private Connectivity",
    heroSubheadline:
      "We design, operate and monitor the private circuits, colocation cross-connects and BGP routing that link your data centres to Azure, AWS and Google Cloud.",
    heroCtas: {
      primary: { label: "Request an Interconnect Resilience Review", href: "/request-it-assessment" },
      secondary: { label: "Speak with a Network Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Response SLA", classification: "contractual", disclaimer: "Contractual response commitment for circuit and routing incidents on managed interconnects.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Applies to interconnect designs built to provider maximum-resiliency topologies across diverse locations.", approved: true },
      { value: "24/7/365", label: "Circuit Monitoring", classification: "operational", disclaimer: "Continuous monitoring of circuit state, BGP sessions, latency and utilisation.", approved: true },
      { value: "Tested", label: "Failover Paths", classification: "operational", disclaimer: "Scheduled failover tests between primary, secondary and backup paths.", approved: true },
    ],
    overviewParagraphs: [
      "Hybrid applications depend on the private links between your data centres and the cloud. When a circuit drops, a BGP session flaps or a route is advertised incorrectly, traffic can fail over to a congested VPN, take an asymmetric path or stop altogether. These links often span a carrier, a colocation provider and a hyperscaler, so ownership of a fault is rarely clear.",
      "Devopstrio takes end-to-end responsibility for your hybrid interconnects. We design redundant topologies for Azure ExpressRoute, AWS Direct Connect and Google Cloud Interconnect, manage colocation cross-connects and software-defined fabrics such as Equinix Fabric and Megaport, operate BGP routing policy, and monitor every circuit around the clock. Virtualisation and storage operations sit with our hybrid infrastructure management service, and branch connectivity with our SD-WAN management service.",
    ],
    challenges: [
      "Single circuits or single peering locations creating hidden points of failure for critical hybrid applications.",
      "BGP misconfiguration causing asymmetric routing, route leaks or traffic blackholing during failover.",
      "Faults spanning carrier, colocation provider and hyperscaler, with no single party owning resolution.",
      "Limited visibility of circuit utilisation, latency and packet loss until users report slow applications.",
    ],
    solutionHeading: "One Owner for Every Private Link",
    solutionDescription:
      "We design to each provider's resiliency guidance, manage routing policy as code, monitor circuits continuously and coordinate faults with carriers, colocation providers and hyperscalers on your behalf.",
    differentiatorBullets: [
      "Topologies built to Microsoft, AWS and Google maximum-resiliency guidance across diverse locations",
      "BGP policy managed and version-controlled: local preference, AS path prepending, BFD and route filtering",
      "Single point of contact for carrier, colocation and hyperscaler fault management",
      "Scheduled failover testing with documented results, not assumed redundancy",
    ],
    capabilities: [
      {
        number: "01",
        title: "Interconnect Design and Redundancy",
        description: "Designing ExpressRoute, Direct Connect and Cloud Interconnect topologies with diverse peering locations, appropriate port speeds, VPN backup paths and, where required, MACsec encryption on dedicated ports.",
        deliverables: ["Interconnect high-level and low-level design", "Redundancy and diversity analysis", "Bandwidth and port sizing recommendations"],
      },
      {
        number: "02",
        title: "Colocation and Fabric Management",
        description: "Ordering and managing physical cross-connects and virtual connections through Equinix Fabric and Megaport, including multi-cloud connectivity from a single colocation footprint.",
        deliverables: ["Cross-connect and virtual circuit register", "Fabric connection provisioning and changes", "Letter of authorisation and provider coordination"],
      },
      {
        number: "03",
        title: "BGP Routing and Traffic Engineering",
        description: "Operating routing policy across on-premises edge routers, ExpressRoute and Direct Connect gateways, AWS Transit Gateway and Cloud Router, with route filtering and controlled failover behaviour.",
        deliverables: ["Version-controlled routing policy", "Route advertisement and filtering standards", "Failover behaviour documentation"],
      },
      {
        number: "04",
        title: "Circuit Monitoring and Fault Management",
        description: "Monitoring circuit state, BGP sessions, latency, packet loss and utilisation with native provider tooling and synthetic tests, and managing faults through to resolution with every party involved.",
        deliverables: ["24/7 circuit and BGP session alerting", "Monthly utilisation and capacity report", "Fault coordination with carriers and providers"],
      },
    ],
    inclusions: [
      { title: "Design", description: "Resilient connectivity architecture.", items: ["Resiliency review against provider guidance", "Peering location and carrier diversity", "VPN backup path design", "Encryption options including MACsec and IPsec over private circuits"] },
      { title: "Operate", description: "Day-to-day interconnect management.", items: ["Cross-connect and virtual circuit changes", "BGP policy changes under change control", "Provider and carrier coordination", "Configuration backup of edge routers"] },
      { title: "Assure", description: "Proving the links work.", items: ["24/7 circuit and session monitoring", "Scheduled failover testing", "Capacity and utilisation trending", "Monthly service report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Interconnect Assessment", description: "Reviewing current circuits, peering locations, routing configuration and failover behaviour against provider resiliency guidance.", outcome: "Interconnect resilience report with prioritised gaps." },
      { step: "02", title: "Design and Remediation", description: "Adding diversity where needed, standardising routing policy, configuring backup paths and deploying monitoring.", outcome: "A documented, redundant interconnect baseline." },
      { step: "03", title: "Managed Operations", description: "Continuous monitoring, change management, fault coordination and scheduled failover tests.", outcome: "Private connectivity with a single accountable owner." },
    ],
    techGroups: [
      { groupName: "Cloud Private Connectivity", technologies: ["Azure ExpressRoute and ExpressRoute Direct", "AWS Direct Connect", "Google Cloud Interconnect", "Google Cross-Cloud Interconnect"] },
      { groupName: "Colocation and Routing", technologies: ["Equinix Fabric", "Megaport", "AWS Transit Gateway", "Google Cloud Router", "Cisco and Juniper edge routers"] },
      { groupName: "Monitoring", technologies: ["Azure Network Watcher Connection Monitor", "Amazon CloudWatch", "Google Network Intelligence Center", "Cisco ThousandEyes"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Contractual response to circuit and routing incidents on managed interconnects.", classification: "contractual" },
      { metric: "99.99%", label: "Target Availability", description: "Achievable with diverse, maximum-resiliency interconnect designs.", classification: "contractual" },
      { metric: "24/7/365", label: "Circuit Monitoring", description: "Continuous visibility of every private link and BGP session.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Diverse, tested private connectivity supporting operational resilience obligations for important business services.", complianceTags: ["FCA", "PRA SS1/21", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Private links between trust data centres, HSCN connections and cloud platforms hosting clinical and research workloads.", complianceTags: ["NHS DSPT", "HSCN"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Low-latency, high-throughput connectivity between colocated platforms and multiple clouds for customer-facing services.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your hybrid infrastructure management service?", answer: "Hybrid infrastructure management covers virtualisation clusters, storage arrays and data centre hardware. Interconnect management focuses on the private connectivity between your sites and the clouds: circuits, cross-connects, fabrics, BGP routing and monitoring." },
      { question: "Do we need two circuits for resilience?", answer: "Two circuits in the same location protect against a port or device failure but not a facility outage. Microsoft, AWS and Google all recommend connections across diverse peering locations for the highest resiliency. We assess your requirements and recommend the topology that fits the importance of each workload." },
      { question: "Can one colocation footprint connect to several clouds?", answer: "Yes. Software-defined fabrics such as Equinix Fabric and Megaport let you provision virtual connections to Azure, AWS, Google Cloud and other providers from the same physical port, which simplifies multi-cloud connectivity." },
      { question: "Is traffic over ExpressRoute or Direct Connect encrypted?", answer: "Private circuits are not encrypted by default. Options include MACsec on ExpressRoute Direct and supported dedicated Direct Connect ports, or IPsec VPNs running over the private circuit. We recommend the approach based on your data classification and throughput needs." },
    ],
    businessChallenges: ["Hidden single points of failure", "BGP routing errors", "Unclear fault ownership", "Poor circuit visibility"],
    devopstrioSolution: "End-to-end design, operation and 24/7 monitoring of ExpressRoute, Direct Connect, Cloud Interconnect and colocation fabrics with managed BGP routing.",
    scopeOfServices: [{ title: "Interconnect Design", description: "Redundant topologies, diversity and encryption options." }, { title: "Interconnect Operations", description: "Routing, cross-connects, monitoring and fault management." }],
    keyCapabilities: ["ExpressRoute / Direct Connect / Cloud Interconnect", "Equinix Fabric and Megaport", "BGP Traffic Engineering", "Circuit Monitoring"],
    technologies: ["Azure ExpressRoute", "AWS Direct Connect", "Google Cloud Interconnect", "Equinix Fabric", "Megaport"],
    businessBenefits: [{ metric: "99.99%", label: "Target Availability", description: "Diverse, tested private connectivity." }],
    relatedServices: ["infrastructure-management", "sd-wan-management", "network-management", "workload-placement"],
  },

  {
    id: "hybrid-cloud-migration",
    slug: "cloud-migration",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Migration",
    category: "cloud",
    badge: "Cloud Migration Practice",
    iconName: "Workflow",
    shortDescription:
      "Phased migration and bidirectional workload movement between on-premises data centres and public clouds with zero data loss and coexistence support.",
    slaTier: "Enterprise Migration",
    seoTitle: "Hybrid Cloud Migration Services UK | Devopstrio",
    seoDescription:
      "Enterprise Hybrid Cloud migration services UK. Seamless, phased workload migration between on-premise data centres and public clouds with zero downtime.",
    heroHeadline: "Hybrid Cloud Migration Services",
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
    title: "Hybrid Cloud Security",
    category: "cybersecurity",
    badge: "Cloud Security Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "Unified Zero-Trust security across on-premises and multi-cloud environments, Microsoft Entra ID hybrid identity, microsegmentation, and 24/7 SOC surveillance.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Hybrid Cloud Security Services UK | Devopstrio",
    seoDescription:
      "Enterprise Hybrid Cloud security services UK. Unified Zero-Trust identity, on-prem to cloud microsegmentation, Sentinel SIEM, and 24/7 SOC threat defense.",
    heroHeadline: "Hybrid Cloud Security Management",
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
    relatedServices: ["zero-trust-security", "identity-management", "managed-services", "infrastructure-management", "cloud-migration"],
  },

  {
    id: "hybrid-zero-trust-security",
    slug: "zero-trust-security",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Zero-Trust Security",
    category: "cybersecurity",
    badge: "Zero-Trust Architecture",
    iconName: "Lock",
    shortDescription:
      "Zero-trust architecture across on-premises and cloud, aligned to NCSC principles: ZTNA in place of VPNs, micro-segmentation, device posture checks and continuous, policy-based verification.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Hybrid Zero-Trust Security UK | Devopstrio",
    seoDescription:
      "Hybrid zero-trust security UK. NCSC-aligned architecture, ZTNA to replace VPNs, micro-segmentation, device posture and conditional access for hybrid estates.",
    heroHeadline: "Hybrid Zero-Trust Security: Verify Every Request, Everywhere",
    heroSubheadline:
      "We design and run a zero-trust architecture that treats on-premises and cloud networks as untrusted, authorising every request on identity, device health and policy.",
    heroCtas: {
      primary: { label: "Request a Zero-Trust Maturity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a Zero-Trust Architecture Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Security Incident SLA", classification: "contractual", disclaimer: "Contractual response commitment for critical incidents affecting managed zero-trust controls.", approved: true },
      { value: "24/7/365", label: "Policy and Access Monitoring", classification: "operational", disclaimer: "Continuous monitoring of access decisions, posture signals and policy changes.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Architecture built on open principles and your chosen platforms; policies documented and portable.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains ownership of identity tenants, policy configuration and logs.", approved: true },
    ],
    overviewParagraphs: [
      "Hybrid estates were built on a perimeter model: trust anything inside the data centre network or connected over VPN. With users working remotely, applications spread across on-premises and cloud, and private links joining the two, that perimeter no longer exists. A single compromised device or credential on a flat, trusted network can reach systems in every venue.",
      "Devopstrio designs and operates zero-trust architecture across your hybrid estate, aligned to the NCSC zero trust architecture design principles and NIST SP 800-207. We replace broad VPN access with zero-trust network access (ZTNA) to specific applications, segment workloads so each can only talk to what it needs, check device health before granting access, and enforce conditional access policies that are re-evaluated continuously. Identity lifecycle and directory services sit with our hybrid identity management service, and 24/7 threat detection and SOC monitoring with our hybrid security management service.",
    ],
    challenges: [
      "VPNs granting remote users and third parties broad network access instead of access to specific applications.",
      "Flat networks and permissive rules across data centre and cloud allowing lateral movement after a compromise.",
      "Access decisions based only on a password or a one-time MFA prompt, with no check of device health or session risk.",
      "Zero-trust initiatives stalling because there is no clear architecture, roadmap or way to measure progress.",
    ],
    solutionHeading: "Zero Trust as an Architecture, Not a Product",
    solutionDescription:
      "We start with what you have, map users, devices, services and data flows, and build a phased roadmap that applies zero-trust controls to the highest-value applications first, measured against a recognised maturity model.",
    differentiatorBullets: [
      "Architecture aligned to the NCSC zero trust principles and NIST SP 800-207, measured against the CISA Zero Trust Maturity Model",
      "ZTNA rollout application by application, so VPN dependency is reduced without disrupting users",
      "Micro-segmentation policies built from observed traffic flows, tested in monitor mode before enforcement",
      "Device posture and session risk feeding conditional access decisions, re-evaluated during the session",
    ],
    capabilities: [
      {
        number: "01",
        title: "Zero-Trust Architecture and Roadmap",
        description: "Mapping users, devices, services and data flows across on-premises and cloud, assessing maturity and defining a phased target architecture aligned to NCSC principles.",
        deliverables: ["Zero-trust maturity assessment", "Target architecture and policy model", "Phased implementation roadmap"],
      },
      {
        number: "02",
        title: "Zero-Trust Network Access",
        description: "Replacing broad VPN access with per-application access through platforms such as Microsoft Entra Private Access, Zscaler Private Access or Cloudflare Access, for staff and third parties.",
        deliverables: ["ZTNA platform design and deployment", "Application onboarding and access policies", "VPN decommissioning plan"],
      },
      {
        number: "03",
        title: "Micro-Segmentation",
        description: "Restricting east-west traffic between workloads in the data centre and cloud using host-based and network controls such as Illumio, Akamai Guardicore Segmentation, VMware vDefend Distributed Firewall and cloud security groups.",
        deliverables: ["Application flow mapping", "Segmentation policy in monitor and enforce modes", "Segmentation coverage reporting"],
      },
      {
        number: "04",
        title: "Device Posture and Continuous Verification",
        description: "Using device compliance and endpoint risk signals from Microsoft Intune, Defender for Endpoint or CrowdStrike in conditional access policies, with continuous access evaluation to revoke access when conditions change.",
        deliverables: ["Device compliance baselines", "Risk-based conditional access policies", "Continuous access evaluation configuration"],
      },
    ],
    inclusions: [
      { title: "Architect", description: "Planning the zero-trust journey.", items: ["Maturity assessment against the CISA model", "User, device, service and data flow mapping", "Target architecture aligned to NCSC principles", "Prioritised application roadmap"] },
      { title: "Implement", description: "Deploying the controls.", items: ["ZTNA deployment and application onboarding", "Micro-segmentation policy rollout", "Device compliance and posture integration", "Conditional access policy build"] },
      { title: "Operate", description: "Keeping policy effective.", items: ["24/7 monitoring of access and policy changes", "Policy tuning and exception management", "Quarterly maturity reassessment", "Monthly zero-trust progress report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess and Map", description: "Discovering users, devices, applications and traffic flows, and scoring current maturity across identity, devices, networks, applications and data.", outcome: "Zero-trust maturity baseline and target architecture." },
      { step: "02", title: "Phased Implementation", description: "Rolling out ZTNA, micro-segmentation, device posture checks and conditional access, starting with the highest-value applications.", outcome: "Zero-trust controls enforced on priority applications." },
      { step: "03", title: "Continuous Operation", description: "Monitoring access decisions, tuning policies, managing exceptions and tracking maturity improvements.", outcome: "Measurable, sustained progress towards zero trust." },
    ],
    techGroups: [
      { groupName: "Zero-Trust Network Access", technologies: ["Microsoft Entra Private Access", "Zscaler Private Access", "Cloudflare Access", "Palo Alto Networks Prisma Access"] },
      { groupName: "Micro-Segmentation", technologies: ["Illumio", "Akamai Guardicore Segmentation", "VMware vDefend Distributed Firewall", "Azure NSGs and AWS Security Groups"] },
      { groupName: "Policy and Device Posture", technologies: ["Microsoft Entra Conditional Access", "Microsoft Intune", "Microsoft Defender for Endpoint", "CrowdStrike Falcon"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Contractual response to critical incidents affecting managed zero-trust controls.", classification: "contractual" },
      { metric: "24/7/365", label: "Access Monitoring", description: "Continuous oversight of access decisions and policy changes.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Architecture and policies documented independently of any single platform.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Per-application access and segmentation that limit the impact of compromise and support operational resilience and third-party access controls.", complianceTags: ["FCA", "DORA", "PCI DSS v4.0"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Device-aware access to clinical and research systems across trust data centres and cloud, aligned to NHS cyber security requirements.", complianceTags: ["NHS DSPT", "Cyber Essentials Plus"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "ZTNA for engineers and contractors accessing production, with segmentation between customer environments and internal systems.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your hybrid security management service?", answer: "Hybrid security management covers 24/7 threat detection, SIEM and SOC response. Zero-trust security is the preventive architecture: ZTNA, micro-segmentation, device posture and conditional access that reduce what an attacker can reach in the first place. The two services work together." },
      { question: "Can ZTNA fully replace our VPN?", answer: "For most user-to-application access, yes. We onboard applications to ZTNA in phases and retire VPN access as each group moves. Some cases, such as certain legacy protocols or site-to-site links, may need a different approach, and we identify those during assessment." },
      { question: "Which zero-trust framework do you follow?", answer: "We align architecture to the NCSC zero trust architecture design principles and NIST SP 800-207, and measure progress against the CISA Zero Trust Maturity Model across identity, devices, networks, applications and data." },
      { question: "Will micro-segmentation break our applications?", answer: "We reduce that risk by mapping real traffic flows first and running new policies in monitor mode before enforcing them. Enforcement is rolled out application by application, with a tested rollback for each change." },
    ],
    businessChallenges: ["Broad VPN access", "Lateral movement risk", "Weak access verification", "Stalled zero-trust programmes"],
    devopstrioSolution: "NCSC-aligned zero-trust architecture across hybrid estates, delivering ZTNA, micro-segmentation, device posture checks and continuous conditional access.",
    scopeOfServices: [{ title: "Zero-Trust Architecture", description: "Maturity assessment, target architecture and roadmap." }, { title: "Zero-Trust Controls", description: "ZTNA, micro-segmentation, device posture and conditional access." }],
    keyCapabilities: ["Zero-Trust Network Access", "Micro-Segmentation", "Device Posture", "Conditional Access"],
    technologies: ["Microsoft Entra Private Access", "Zscaler Private Access", "Illumio", "Microsoft Intune", "Microsoft Entra Conditional Access"],
    businessBenefits: [{ metric: "24/7/365", label: "Access Monitoring", description: "Continuous verification of every access request." }],
    relatedServices: ["security-management", "identity-management", "sd-wan-management", "network-management"],
  },

  {
    id: "hybrid-identity-management",
    slug: "identity-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Identity Management",
    category: "cybersecurity",
    badge: "Hybrid Identity",
    iconName: "Fingerprint",
    shortDescription:
      "Managed hybrid identity linking Active Directory to Microsoft Entra ID, with federation and SSO across clouds, MFA, privileged access and automated joiner-mover-leaver processes.",
    slaTier: "Enterprise Identity - P1 < 15 min",
    seoTitle: "Hybrid Identity Management UK | Entra ID | Devopstrio",
    seoDescription:
      "Managed hybrid identity UK. Active Directory to Entra ID sync, federation and SSO across clouds, MFA, privileged access and identity governance.",
    heroHeadline: "Hybrid Identity Management: One Identity Across Every Environment",
    heroSubheadline:
      "We connect on-premises Active Directory to Microsoft Entra ID and your other clouds, so every user has one governed identity, one sign-in and access that follows their role.",
    heroCtas: {
      primary: { label: "Request a Hybrid Identity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an Identity Architecture Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Priority 1 identity incidents such as sync failure or federation outage, under the managed service agreement.", approved: true },
      { value: "24/7/365", label: "Identity Monitoring", classification: "operational", disclaimer: "Continuous monitoring of sync health, sign-in risk and privileged activity.", approved: true },
      { value: "100%", label: "Client Tenant Sovereignty", classification: "operational", disclaimer: "Client retains ownership of the Active Directory forest, Entra tenant and all identity data.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on native Microsoft Entra and open standards (SAML, OIDC, SCIM).", approved: true },
    ],
    overviewParagraphs: [
      "Most organisations still run Active Directory on-premises while their applications have moved to Microsoft 365, Azure, AWS, Google Cloud and SaaS. Without a well-run hybrid identity layer, users juggle several accounts, leavers keep access for weeks, and privileged credentials sit outside any review process.",
      "Devopstrio designs and operates the identity layer that ties these environments together. We run Microsoft Entra Connect Sync or Entra Cloud Sync, federate Entra ID with AWS and Google Cloud for single sign-on, roll out phishing-resistant MFA, manage privileged access and automate joiner-mover-leaver processes with access reviews. Network microsegmentation, SIEM and SOC monitoring sit with our hybrid cloud security service.",
    ],
    challenges: [
      "Directory synchronisation between Active Directory and Entra ID is fragile, undocumented or running on an unsupported server.",
      "Users hold separate accounts for AWS, Google Cloud and on-premises systems, each with its own password and lifecycle.",
      "Leavers and role changes are processed manually, leaving orphaned accounts and excess permissions.",
      "Domain and cloud administrator rights are permanently assigned and rarely reviewed.",
    ],
    solutionHeading: "One Governed Identity Across On-Premises and Cloud",
    solutionDescription:
      "We make Entra ID the control point for authentication and access across your hybrid estate, keep it synchronised with Active Directory, and run the governance processes that keep access aligned with each person's role.",
    differentiatorBullets: [
      "Entra Connect Sync or Entra Cloud Sync selected and sized for your forest topology",
      "Single sign-on to AWS IAM Identity Center and Google Cloud through SAML and SCIM provisioning",
      "Just-in-time privileged access with Entra Privileged Identity Management and approval workflows",
      "Joiner-mover-leaver automation driven from your HR system with Entra ID Governance lifecycle workflows",
    ],
    capabilities: [
      {
        number: "01",
        title: "Directory Synchronisation & Hybrid Authentication",
        description: "Designing and operating Entra Connect Sync or Entra Cloud Sync, choosing between password hash sync, pass-through authentication and federation, and retiring AD FS where it is no longer needed.",
        deliverables: ["Hybrid identity design and authentication method decision", "Sync health monitoring with Entra Connect Health", "AD FS to cloud authentication migration plan"],
      },
      {
        number: "02",
        title: "Federation & Cross-Cloud Single Sign-On",
        description: "Federating Entra ID with AWS IAM Identity Center, Google Cloud and SaaS applications so users sign in once and accounts are provisioned and removed automatically.",
        deliverables: ["SAML and OIDC application integrations", "SCIM user and group provisioning", "Cloud role-to-group mapping model"],
      },
      {
        number: "03",
        title: "MFA, Conditional Access & Privileged Access",
        description: "Rolling out phishing-resistant MFA, building Conditional Access policies and managing privileged roles across Active Directory, Entra ID and cloud consoles.",
        deliverables: ["Staged MFA and passkey rollout plan", "Conditional Access policy baseline", "Privileged Identity Management and tiered admin model"],
      },
      {
        number: "04",
        title: "Identity Governance & Access Reviews",
        description: "Automating joiner-mover-leaver processes from the HR source of truth and running periodic access reviews and entitlement management for groups, applications and privileged roles.",
        deliverables: ["Lifecycle workflows for joiners, movers and leavers", "Quarterly access review campaigns", "Entitlement management access packages"],
      },
    ],
    inclusions: [
      { title: "Identity Operations", description: "Keeping hybrid identity healthy.", items: ["24/7 sync and authentication monitoring", "Entra Connect or Cloud Sync patching and upgrades", "Federation certificate renewal tracking", "Identity incident response under the P1 SLA"] },
      { title: "Access Security", description: "Protecting sign-in and privilege.", items: ["MFA and passkey enrolment management", "Conditional Access policy maintenance", "Privileged role activation monitoring", "Risky sign-in and risky user triage"] },
      { title: "Identity Governance", description: "Keeping access aligned to role.", items: ["Joiner-mover-leaver workflow management", "Scheduled access reviews and attestation", "Stale and orphaned account clean-up", "Monthly identity posture report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Identity Estate Assessment", description: "Reviewing Active Directory health, sync configuration, authentication methods, cloud accounts and privileged role assignments.", outcome: "Hybrid identity assessment and prioritised roadmap." },
      { step: "02", title: "Identity Foundations", description: "Implementing or remediating synchronisation, federation to other clouds, MFA, Conditional Access and privileged access controls.", outcome: "One secure identity per user across all environments." },
      { step: "03", title: "Managed Identity Operations", description: "Operating sync and authentication 24/7, running lifecycle workflows and access reviews, and reporting on identity posture.", outcome: "Access that stays current, reviewed and audit-ready." },
    ],
    techGroups: [
      { groupName: "Directory & Synchronisation", technologies: ["Active Directory Domain Services", "Microsoft Entra ID", "Entra Connect Sync", "Entra Cloud Sync"] },
      { groupName: "Federation & SSO", technologies: ["AWS IAM Identity Center", "Google Cloud Workforce Identity Federation", "SAML 2.0 / OIDC", "SCIM Provisioning"] },
      { groupName: "Access Security & Governance", technologies: ["Entra Conditional Access", "Entra Privileged Identity Management", "Entra ID Governance", "Microsoft Defender for Identity"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Identity Response", description: "Contractual response when sync, federation or sign-in fails.", classification: "contractual" },
      { metric: "Audit-ready", label: "Access Evidence", description: "Access review results and privileged activity records ready for auditors.", classification: "operational" },
      { metric: "100%", label: "Identity Ownership", description: "Your directory, tenant and identity data remain under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Privileged access controls, leaver processing and access recertification that support FCA operational resilience and internal audit requirements.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Role-based access for clinical and research staff across on-premises clinical systems and cloud platforms, with timely removal when staff move or leave.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Single sign-on and just-in-time admin access across Azure, AWS and Google Cloud for engineering teams, with evidence for customer security reviews.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your hybrid cloud security service?", answer: "Hybrid cloud security covers Zero Trust network controls, microsegmentation, firewalls and 24/7 SOC monitoring. Hybrid identity management focuses on the identity layer itself: directory synchronisation, federation and SSO, MFA, privileged access and identity governance." },
      { question: "Should we use Entra Connect Sync or Entra Cloud Sync?", answer: "Entra Cloud Sync uses lightweight agents and suits most single and multi-forest environments, including disconnected forests after mergers. Entra Connect Sync is still needed for some scenarios, such as device writeback or complex attribute rules. We assess your forest and requirements and recommend the right option." },
      { question: "Can users sign in to AWS and Google Cloud with their Entra ID account?", answer: "Yes. We federate Entra ID with AWS IAM Identity Center and Google Cloud using SAML, with SCIM provisioning so accounts and group memberships are created and removed automatically when they change in Entra ID." },
      { question: "Do we need to replace AD FS?", answer: "Not immediately, but many organisations move from AD FS to password hash sync or pass-through authentication to reduce infrastructure and attack surface. We plan and run that migration in stages, application by application." },
    ],
    businessChallenges: ["Fragile directory synchronisation", "Separate accounts per cloud", "Manual leaver processing", "Standing privileged access"],
    devopstrioSolution: "Managed hybrid identity linking Active Directory to Microsoft Entra ID, with federation and SSO across clouds, MFA, privileged access management and automated identity governance.",
    scopeOfServices: [{ title: "Hybrid Identity Operations", description: "Directory sync, federation, SSO and authentication management." }, { title: "Identity Governance", description: "Privileged access, joiner-mover-leaver automation and access reviews." }],
    keyCapabilities: ["Entra Connect / Cloud Sync", "Cross-Cloud SSO", "Privileged Identity Management", "Access Reviews"],
    technologies: ["Microsoft Entra ID", "Entra Cloud Sync", "AWS IAM Identity Center", "Entra ID Governance", "Microsoft Defender for Identity"],
    businessBenefits: [{ metric: "Audit-ready", label: "Access Governance", description: "Reviewed, role-aligned access with evidence for auditors." }],
    relatedServices: ["security-management", "zero-trust-security", "managed-services", "cloud-migration"],
  },

  {
    id: "hybrid-network-management",
    slug: "network-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Network Management",
    category: "infrastructure",
    badge: "Network Operations",
    iconName: "Globe",
    shortDescription:
      "Enterprise management of ExpressRoute, Direct Connect, SD-WAN fabrics, high-availability IPsec VPN mesh networks, and hybrid DNS resolution.",
    slaTier: "Enterprise Network - P1 < 15 min",
    seoTitle: "Hybrid Cloud Network Management UK | Devopstrio",
    seoDescription:
      "Enterprise hybrid cloud network management UK. High-performance ExpressRoute, Direct Connect, SD-WAN, and cross-premises VPN routing with 24/7 monitoring.",
    heroHeadline: "Hybrid Cloud Network Management",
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
    relatedServices: ["sd-wan-management", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-sd-wan-management",
    slug: "sd-wan-management",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "SD-WAN Management",
    category: "infrastructure",
    badge: "Managed SD-WAN",
    iconName: "Waypoints",
    shortDescription:
      "Vendor-agnostic managed SD-WAN connecting branches and sites to the cloud, with application-aware routing, SASE integration, cloud on-ramps and 24/7 monitoring.",
    slaTier: "Enterprise Network - P1 < 15 min",
    seoTitle: "Managed SD-WAN Services UK | SD-WAN MSP | Devopstrio",
    seoDescription:
      "Managed SD-WAN UK. Branch-to-cloud connectivity across Fortinet, Cisco and VeloCloud, with SASE integration, cloud on-ramps and 24/7 monitoring.",
    heroHeadline: "Managed SD-WAN for Branch-to-Cloud Connectivity",
    heroSubheadline:
      "We design, operate and monitor your SD-WAN so every branch and site reaches cloud applications over the best available path, with security and change control built in.",
    heroCtas: {
      primary: { label: "Request an SD-WAN Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an SD-WAN Design Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Priority 1 site or fabric outages, under the managed service agreement.", approved: true },
      { value: "24/7/365", label: "Fabric Monitoring", classification: "operational", disclaimer: "Continuous monitoring of edges, tunnels, links and application performance.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Vendor-agnostic service across leading SD-WAN platforms; you own the hardware and licences.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of orchestrator tenants, configurations and circuits.", approved: true },
    ],
    overviewParagraphs: [
      "As applications move to Microsoft 365, SaaS and public cloud, backhauling branch traffic through a central data centre over MPLS adds latency and cost. SD-WAN lets each site use broadband, 4G/5G and MPLS together and steer traffic per application, but only if the fabric is designed, secured and run properly.",
      "Devopstrio manages SD-WAN on the platform that fits your estate, including Fortinet Secure SD-WAN, Cisco Catalyst SD-WAN, Cisco Meraki and VeloCloud. We design application-aware routing policies, connect sites to Azure, AWS and Google Cloud through native cloud on-ramps, integrate with your SASE service, and operate the fabric 24/7 under formal change control. Data-centre interconnects such as ExpressRoute and Direct Connect sit with our hybrid network management service.",
    ],
    challenges: [
      "Branch users experience slow Microsoft 365 and SaaS performance because traffic is backhauled through head office.",
      "MPLS contracts are costly and inflexible, while new sites take months to connect.",
      "SD-WAN was deployed by a project team and has no clear owner, documentation or change process.",
      "Security policy differs between the SD-WAN edge, the SASE service and cloud firewalls.",
    ],
    solutionHeading: "SD-WAN Run as a Managed Service",
    solutionDescription:
      "We take ownership of your SD-WAN fabric end to end: design, site rollout, cloud on-ramps, policy, monitoring and change, so branch connectivity to cloud applications is reliable and consistently secured.",
    differentiatorBullets: [
      "Vendor-agnostic: Fortinet, Cisco Catalyst, Cisco Meraki, VeloCloud and Palo Alto Prisma SD-WAN",
      "Cloud on-ramps through Azure Virtual WAN, AWS Cloud WAN and Google Network Connectivity Center",
      "SASE integration with Zscaler, Netskope, Prisma Access or FortiSASE for consistent internet and SaaS security",
      "Every policy change raised, approved and recorded through ITIL change control",
    ],
    capabilities: [
      {
        number: "01",
        title: "SD-WAN Design & Site Rollout",
        description: "Designing the fabric topology, underlay mix and hub placement, then staging and deploying edge devices with zero-touch provisioning across your sites.",
        deliverables: ["SD-WAN high-level and low-level design", "Site rollout plan with cutover runbooks", "Zero-touch provisioning templates"],
      },
      {
        number: "02",
        title: "Application-Aware Routing & QoS",
        description: "Defining per-application policies that steer traffic over the best performing link and protect voice, video and business-critical applications.",
        deliverables: ["Application steering and SLA policies", "QoS and bandwidth allocation model", "Microsoft 365 and SaaS local breakout design"],
      },
      {
        number: "03",
        title: "Cloud On-Ramps & SASE Integration",
        description: "Connecting the SD-WAN fabric directly to cloud networks and integrating with SASE for secure internet and SaaS access from every site.",
        deliverables: ["Azure Virtual WAN, AWS Cloud WAN or Google NCC on-ramp", "SASE tunnel and policy integration", "Consistent security policy matrix"],
      },
      {
        number: "04",
        title: "24/7 Monitoring & Change Control",
        description: "Monitoring edges, links, tunnels and application experience around the clock, managing carrier faults, firmware and policy changes through formal change control.",
        deliverables: ["24/7 fabric and link monitoring", "Carrier fault management and escalation", "Monthly SD-WAN performance report"],
      },
    ],
    inclusions: [
      { title: "Fabric Operations", description: "Keeping every site connected.", items: ["24/7 edge, link and tunnel monitoring", "Carrier and ISP fault management", "Firmware and security patching of edges", "P1 site outage response under SLA"] },
      { title: "Policy Management", description: "Keeping traffic on the right path.", items: ["Application steering policy updates", "QoS tuning", "SASE and firewall policy alignment", "Change requests through ITIL change control"] },
      { title: "Site Lifecycle", description: "Adding, moving and retiring sites.", items: ["New site design and zero-touch deployment", "Site moves and bandwidth upgrades", "Hardware lifecycle and licence tracking", "Quarterly service review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "WAN Assessment", description: "Reviewing sites, circuits, application traffic patterns, current SD-WAN or MPLS configuration and security controls.", outcome: "WAN assessment and SD-WAN target design." },
      { step: "02", title: "Design and Rollout", description: "Building the fabric, cloud on-ramps and SASE integration, then migrating sites in planned waves.", outcome: "Sites connected to cloud over application-aware paths." },
      { step: "03", title: "Managed Operations", description: "Operating the fabric 24/7, handling faults and changes, and reporting on link and application performance.", outcome: "Reliable, documented and controlled branch connectivity." },
    ],
    techGroups: [
      { groupName: "SD-WAN Platforms", technologies: ["Fortinet Secure SD-WAN", "Cisco Catalyst SD-WAN", "Cisco Meraki SD-WAN", "VeloCloud SD-WAN"] },
      { groupName: "Cloud On-Ramps", technologies: ["Azure Virtual WAN", "AWS Cloud WAN", "AWS Transit Gateway Connect", "Google Network Connectivity Center"] },
      { groupName: "SASE and Visibility", technologies: ["Zscaler Internet Access", "Netskope", "Palo Alto Prisma Access", "Cisco ThousandEyes"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Site Response", description: "Contractual response when a site or fabric outage occurs.", classification: "contractual" },
      { metric: "24/7/365", label: "Fabric Coverage", description: "Round-the-clock monitoring of every edge, link and tunnel.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "We work across platforms and you keep ownership of hardware and licences.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Resilient branch and office connectivity with consistent security policy and documented change records that support operational resilience requirements.", complianceTags: ["FCA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Prioritised connectivity for clinical applications across hospitals, clinics and laboratories, with secure access to cloud-hosted systems.", complianceTags: ["NHS DSPT", "HSCN"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Fast, secure access to cloud platforms and SaaS tools for distributed offices, with new sites connected quickly through zero-touch provisioning.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your hybrid network management service?", answer: "Hybrid network management covers data-centre-to-cloud connectivity such as ExpressRoute, Direct Connect, BGP and hybrid DNS. SD-WAN management covers the branch and site network: the SD-WAN fabric, application-aware routing, SASE integration and branch-to-cloud on-ramps." },
      { question: "Which SD-WAN vendors do you support?", answer: "We manage Fortinet Secure SD-WAN, Cisco Catalyst SD-WAN, Cisco Meraki, VeloCloud and Palo Alto Prisma SD-WAN. If you are choosing a platform, we compare options against your sites, applications and security model before recommending one." },
      { question: "Can SD-WAN replace our MPLS network?", answer: "Often, in part or in full. Many organisations keep MPLS at a small number of critical sites and move others to dual broadband or 4G/5G with SD-WAN. We model the options during assessment and migrate sites in planned waves." },
      { question: "How does SD-WAN work with SASE?", answer: "SD-WAN handles path selection and site connectivity, while SASE provides security services such as secure web gateway, CASB and zero trust network access from the cloud. We integrate the two so internet and SaaS traffic from each site is secured consistently." },
    ],
    businessChallenges: ["Poor branch SaaS performance", "Costly, inflexible MPLS", "Unowned SD-WAN deployments", "Inconsistent edge security policy"],
    devopstrioSolution: "Vendor-agnostic managed SD-WAN delivering branch-to-cloud connectivity with application-aware routing, SASE integration, cloud on-ramps and 24/7 monitoring under change control.",
    scopeOfServices: [{ title: "SD-WAN Operations", description: "24/7 monitoring, fault management and change control." }, { title: "SD-WAN Design and Rollout", description: "Fabric design, site deployment, cloud on-ramps and SASE integration." }],
    keyCapabilities: ["Application-Aware Routing", "Cloud On-Ramps", "SASE Integration", "Zero-Touch Provisioning"],
    technologies: ["Fortinet Secure SD-WAN", "Cisco Catalyst SD-WAN", "VeloCloud SD-WAN", "Azure Virtual WAN", "Zscaler"],
    businessBenefits: [{ metric: "24/7/365", label: "SD-WAN Coverage", description: "Continuous monitoring and response for every site." }],
    relatedServices: ["network-management", "interconnect-management", "zero-trust-security", "managed-services"],
  },

  {
    id: "hybrid-backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud Backup",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "ShieldAlert",
    shortDescription:
      "On-premises to cloud backup replication, immutable air-gapped ransomware protection, Disaster Recovery as a Service (DRaaS), RPO < 15 min, and quarterly failover drills.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "Hybrid Cloud Backup Services UK | Devopstrio",
    seoDescription:
      "Enterprise Hybrid Cloud backup and disaster recovery (DRaaS) services UK. On-premises to cloud immutable backups, RPO under 15 min, and annual DR testing.",
    heroHeadline: "Hybrid Cloud Backup Services",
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
    relatedServices: ["disaster-recovery-as-a-service", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "hybrid-disaster-recovery-as-a-service",
    slug: "disaster-recovery-as-a-service",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Disaster Recovery as a Service (DRaaS)",
    category: "infrastructure",
    badge: "Managed DRaaS",
    iconName: "LifeBuoy",
    shortDescription:
      "Managed DRaaS replicating on-premises VMware and Hyper-V workloads to the cloud, with tested recovery plans, defined RPO and RTO, regular DR drills and controlled failback.",
    slaTier: "Business Continuity - P1 < 15 min",
    seoTitle: "Disaster Recovery as a Service UK | DRaaS | Devopstrio",
    seoDescription:
      "Managed DRaaS UK. Replicate VMware and Hyper-V workloads to Azure or AWS with Site Recovery, Elastic Disaster Recovery, Zerto or Veeam. Tested failover.",
    heroHeadline: "Disaster Recovery as a Service: Recover On-Premises Workloads in the Cloud",
    heroSubheadline:
      "We replicate your critical on-premises servers to Azure or AWS, build and test recovery plans, and run failover and failback so you can recover from a site outage without a second data centre.",
    heroCtas: {
      primary: { label: "Request a DR Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a DRaaS Design Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Response SLA", classification: "contractual", disclaimer: "Priority 1 disaster declaration and replication failure response, under the managed service agreement.", approved: true },
      { value: "< 1 hour", label: "Target RTO", classification: "representative", disclaimer: "Representative target for critical workloads with automated recovery plans; actual RTO is agreed per application during design.", approved: true },
      { value: "Tested", label: "Recovery Plans", classification: "operational", disclaimer: "Recovery plans validated through scheduled, non-disruptive DR drills.", approved: true },
      { value: "24/7/365", label: "Replication Monitoring", classification: "operational", disclaimer: "Continuous monitoring of replication health and recovery point currency.", approved: true },
    ],
    overviewParagraphs: [
      "Backups protect data, but restoring dozens of servers from backup after a site loss can take days. Disaster recovery is about bringing whole applications back online in a known order, within an agreed time, somewhere else. For many organisations a secondary data centre is too expensive to justify, which is where cloud-based DRaaS fits.",
      "Devopstrio runs DRaaS for on-premises VMware and Hyper-V estates. We define RPO and RTO with your business owners, replicate workloads to Azure or AWS using Azure Site Recovery, AWS Elastic Disaster Recovery, Zerto or Veeam, build orchestrated recovery plans, run regular DR drills and manage failback once your primary site is restored. Backup retention, immutable vaults and ransomware-protected copies sit with our hybrid cloud backup service.",
    ],
    challenges: [
      "No agreed RPO or RTO, so nobody knows how long recovery would take or how much data would be lost.",
      "A secondary data centre is costly to run and rarely tested end to end.",
      "Recovery depends on a few individuals and undocumented steps.",
      "Failover has never been tested, and failback has never been planned.",
    ],
    solutionHeading: "Cloud-Based Recovery, Planned and Proven",
    solutionDescription:
      "We replace or supplement a secondary site with cloud-based recovery, defining what must come back and how fast, then proving it through scheduled drills and documented recovery plans.",
    differentiatorBullets: [
      "Platform chosen to fit your estate: Azure Site Recovery, AWS Elastic Disaster Recovery, Zerto or Veeam",
      "RPO and RTO agreed per application through business impact analysis, not assumed",
      "Orchestrated recovery plans covering boot order, networking, DNS and application checks",
      "Non-disruptive DR drills in isolated networks, with failback planned and rehearsed",
    ],
    capabilities: [
      {
        number: "01",
        title: "Business Impact Analysis & RPO/RTO Definition",
        description: "Working with application and business owners to tier workloads, map dependencies and agree recovery point and recovery time objectives for each tier.",
        deliverables: ["Application tiering and dependency map", "Agreed RPO and RTO per tier", "DR strategy and platform recommendation"],
      },
      {
        number: "02",
        title: "Workload Replication to Cloud",
        description: "Configuring continuous or near-continuous replication of VMware and Hyper-V virtual machines and physical servers to Azure or AWS, sized to meet the agreed RPO.",
        deliverables: ["Replication configuration and bandwidth plan", "Cloud landing zone for recovered workloads", "Replication health and RPO monitoring"],
      },
      {
        number: "03",
        title: "Recovery Plans & Orchestration",
        description: "Building orchestrated recovery plans that start workloads in the right order, apply network and IP mapping, update DNS and run post-recovery checks.",
        deliverables: ["Orchestrated recovery plans per application group", "Network, IP and DNS failover design", "Disaster declaration and recovery runbooks"],
      },
      {
        number: "04",
        title: "DR Drills, Failover & Failback",
        description: "Running scheduled test failovers in isolated networks, leading real failover when needed, and managing reverse replication and failback to the primary site.",
        deliverables: ["Scheduled DR drill programme", "Drill reports with RTO achieved and remediation", "Failback plan and reverse replication setup"],
      },
    ],
    inclusions: [
      { title: "Replication Operations", description: "Keeping recovery copies current.", items: ["24/7 replication health monitoring", "RPO deviation alerting and remediation", "Protection of new and changed workloads", "Replication agent and appliance patching"] },
      { title: "Recovery Readiness", description: "Keeping plans accurate.", items: ["Recovery plan maintenance as applications change", "Scheduled non-disruptive DR drills", "Drill reports for management and auditors", "Runbook and contact list reviews"] },
      { title: "Disaster Response", description: "When an outage happens.", items: ["Disaster declaration support under the P1 SLA", "Orchestrated failover to cloud", "Operation of recovered workloads in cloud", "Planned failback to primary site"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "DR Readiness Assessment", description: "Running business impact analysis, mapping application dependencies and reviewing existing DR arrangements.", outcome: "Agreed RPO and RTO targets and DRaaS design." },
      { step: "02", title: "Replication and Recovery Build", description: "Deploying replication, preparing the cloud recovery environment and building orchestrated recovery plans.", outcome: "Protected workloads with documented recovery plans." },
      { step: "03", title: "Drills and Managed Operations", description: "Running regular DR drills, monitoring replication 24/7 and keeping plans current as the estate changes.", outcome: "Recovery capability that is tested and proven." },
    ],
    techGroups: [
      { groupName: "Replication Platforms", technologies: ["Azure Site Recovery", "AWS Elastic Disaster Recovery", "Zerto", "Veeam Backup & Replication"] },
      { groupName: "Source Environments", technologies: ["VMware vSphere", "Microsoft Hyper-V", "Physical Windows and Linux Servers", "Azure Local"] },
      { groupName: "Recovery Orchestration", technologies: ["Site Recovery Recovery Plans", "Veeam Recovery Orchestrator", "Azure Automation", "AWS Systems Manager"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Disaster Response", description: "Contractual response when a disaster is declared or replication fails.", classification: "contractual" },
      { metric: "Tested", label: "Recovery Capability", description: "Regular drills show what recovery actually achieves, not what it should achieve.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Recovery runs in your own Azure or AWS account using standard tooling.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Recovery plans and drill evidence aligned with important business services and impact tolerances under FCA and PRA operational resilience rules.", complianceTags: ["FCA", "PRA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Cloud recovery for on-premises clinical and laboratory systems, with recovery priorities agreed with clinical leads and tested regularly.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Recovery of on-premises platforms and supporting systems in the cloud, with drill reports to support customer due diligence and contractual uptime commitments.", complianceTags: ["SOC 2 Type II", "ISO 22301"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is DRaaS different from your hybrid cloud backup service?", answer: "Backup keeps point-in-time copies of data for restore and retention, including immutable copies for ransomware protection. DRaaS keeps whole servers replicated and ready to run in the cloud, with orchestrated recovery plans, so complete applications can be brought back online quickly after a site outage." },
      { question: "Which DRaaS platform should we use?", answer: "It depends on your source environment, target cloud and RPO. Azure Site Recovery suits Hyper-V and VMware estates recovering to Azure, AWS Elastic Disaster Recovery suits recovery to AWS, and Zerto or Veeam suit estates needing very low RPO or a single tool across several targets. We recommend one after assessment." },
      { question: "How often do you run DR drills?", answer: "We agree a drill schedule with you, typically at least twice a year for critical applications. Drills run in isolated cloud networks so production is not affected, and each produces a report showing the recovery time achieved and any issues to fix." },
      { question: "What happens after we fail over to the cloud?", answer: "We operate the recovered workloads in the cloud for as long as needed. Once your primary site is available, we set up reverse replication and carry out a planned failback during an agreed window." },
    ],
    businessChallenges: ["Undefined RPO and RTO", "Costly secondary data centre", "Untested recovery", "No failback plan"],
    devopstrioSolution: "Managed DRaaS replicating on-premises VMware and Hyper-V workloads to Azure or AWS, with orchestrated recovery plans, regular DR drills and planned failback.",
    scopeOfServices: [{ title: "Replication and Recovery Plans", description: "Workload replication to cloud with orchestrated recovery." }, { title: "DR Testing and Response", description: "Scheduled drills, disaster failover and failback." }],
    keyCapabilities: ["Azure Site Recovery", "AWS Elastic Disaster Recovery", "Orchestrated Recovery Plans", "DR Drills and Failback"],
    technologies: ["Azure Site Recovery", "AWS Elastic Disaster Recovery", "Zerto", "Veeam", "VMware vSphere"],
    businessBenefits: [{ metric: "Tested", label: "DR Readiness", description: "Recovery proven through regular, documented drills." }],
    relatedServices: ["backup-disaster-recovery", "infrastructure-management", "interconnect-management", "managed-services"],
  },

  {
    id: "hybrid-cost-optimization",
    slug: "cost-optimization",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid Cloud FinOps",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Holistic financial management across on-premises data centre capital and public cloud operational expenditure, license mobility, and waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "Hybrid Cloud FinOps Services UK | Devopstrio",
    seoDescription:
      "Reduce hybrid infrastructure costs by 25-40% with managed Hybrid FinOps. License mobility, on-prem vs cloud TCO balancing, and automated rightsizing UK.",
    heroHeadline: "Hybrid Cloud FinOps",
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
    relatedServices: ["tco-assessment", "managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "hybrid-tco-assessment",
    slug: "tco-assessment",
    providerId: "hybrid-cloud",
    providerSlug: "hybrid-cloud",
    providerName: "Hybrid Cloud",
    title: "Hybrid TCO Assessment",
    category: "cloud",
    badge: "Fixed-Scope Assessment",
    iconName: "Calculator",
    shortDescription:
      "A one-off total cost of ownership assessment comparing on-premises, cloud and hybrid options across hardware, facilities, licensing, staffing and migration, delivered as a multi-year business case.",
    slaTier: "Fixed-Scope Assessment",
    seoTitle: "Hybrid Cloud TCO Assessment UK | Devopstrio",
    seoDescription:
      "Hybrid cloud TCO assessment UK. Compare on-premises, cloud and hybrid costs across hardware, power, licensing, staffing and migration in one business case.",
    heroHeadline: "Hybrid TCO Assessment: Know the Real Cost Before You Decide",
    heroSubheadline:
      "We compare the full cost of keeping workloads on-premises, moving them to the cloud or running a hybrid model, and give you a multi-year business case your finance team can stand behind.",
    heroCtas: {
      primary: { label: "Request a TCO Assessment", href: "/request-it-assessment" },
      secondary: { label: "Discuss Your Business Case", href: "/request-consultation" },
    },
    claims: [
      { value: "Fixed-scope", label: "Assessment Engagement", classification: "operational", disclaimer: "Defined scope, timeline and deliverables agreed before work starts.", approved: true },
      { value: "Multi-year", label: "Business Case Horizon", classification: "operational", disclaimer: "Cost comparison modelled over a multi-year period aligned to your hardware refresh cycle.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Independent comparison across on-premises, Azure, AWS and Google Cloud; no provider is assumed.", approved: true },
      { value: "100%", label: "Model Ownership", classification: "operational", disclaimer: "Client receives the full cost model, assumptions and source data.", approved: true },
    ],
    overviewParagraphs: [
      "Decisions about a data centre exit, a hardware refresh or a cloud migration are often made on incomplete numbers. Cloud price lists are compared against server purchase prices, while power, colocation, support contracts, licensing changes, staff time and the one-off cost of migration are left out or estimated loosely.",
      "Devopstrio's Hybrid TCO Assessment builds a complete, assumption-led comparison of on-premises, cloud and hybrid options for your actual workloads. We collect inventory and utilisation data, model hardware refresh cycles, facilities, licensing including bring-your-own-licence options, staffing and migration costs, and present a multi-year business case. It is a one-off engagement; ongoing cost management sits with our Hybrid Cloud FinOps service.",
    ],
    challenges: [
      "A hardware refresh or colocation renewal is approaching and the decision needs a defensible cost comparison.",
      "Cloud cost estimates have been based on list prices without rightsizing, licensing or commitment discounts.",
      "On-premises costs such as power, cooling, support contracts and staff time are not visible in one place.",
      "Recent licensing changes, including VMware subscription pricing, have altered the economics of staying on-premises.",
    ],
    solutionHeading: "A Business Case Built on Your Own Data",
    solutionDescription:
      "We model each option using your inventory, utilisation and contract data, make every assumption explicit, and show how costs change year by year so leadership can choose the right mix of on-premises and cloud.",
    differentiatorBullets: [
      "Three-way comparison of on-premises, cloud and hybrid scenarios for each workload group",
      "Licensing modelled in detail, including Azure Hybrid Benefit, AWS BYOL and VMware subscription changes",
      "One-off migration and dual-running costs included, not left out of the business case",
      "Independent of any single cloud provider, with a full cost model handed over at the end",
    ],
    capabilities: [
      {
        number: "01",
        title: "Estate Discovery & Utilisation Analysis",
        description: "Collecting server, storage and application inventory with real utilisation data so cloud options are sized on actual demand rather than allocated capacity.",
        deliverables: ["Workload inventory and grouping", "Utilisation-based sizing baseline", "Application dependency summary"],
      },
      {
        number: "02",
        title: "On-Premises Cost Modelling",
        description: "Building the current-state cost picture: hardware depreciation and refresh cycles, power and cooling, colocation, maintenance contracts and the staff time spent running the estate.",
        deliverables: ["Current-state annual cost model", "Hardware refresh schedule and cost", "Facilities and support contract summary"],
      },
      {
        number: "03",
        title: "Cloud and Hybrid Scenario Modelling",
        description: "Pricing target scenarios on Azure, AWS or Google Cloud with rightsizing, commitment discounts and licensing options, alongside a hybrid scenario that keeps selected workloads on-premises.",
        deliverables: ["Cloud and hybrid scenario cost models", "Licensing and BYOL analysis", "Commitment and discount assumptions"],
      },
      {
        number: "04",
        title: "Multi-Year Business Case",
        description: "Combining run costs, migration and dual-running costs into a multi-year comparison with cash flow, break-even point and sensitivity to key assumptions.",
        deliverables: ["Multi-year TCO comparison and cash flow", "Sensitivity and risk analysis", "Executive summary and recommendation"],
      },
    ],
    inclusions: [
      { title: "Discovery", description: "Understanding the current estate.", items: ["Inventory and utilisation data collection", "Contract, licence and facilities cost gathering", "Stakeholder interviews with IT and finance", "Workload grouping and scoping"] },
      { title: "Modelling", description: "Comparing the options.", items: ["Current-state on-premises cost model", "Cloud scenario pricing with rightsizing", "Hybrid scenario modelling", "Migration and dual-running cost estimate"] },
      { title: "Business Case", description: "Supporting the decision.", items: ["Multi-year TCO comparison", "Sensitivity analysis on key assumptions", "Executive presentation to leadership", "Full cost model and assumptions handed over"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Scope and Data Collection", description: "Agreeing scope with IT and finance, deploying discovery tooling and gathering contract, licence and facilities costs.", outcome: "Complete inventory and current-state cost data." },
      { step: "02", title: "Scenario Modelling", description: "Modelling on-premises, cloud and hybrid scenarios with rightsizing, licensing and migration costs.", outcome: "Comparable multi-year cost models for each option." },
      { step: "03", title: "Business Case and Recommendation", description: "Presenting the comparison, sensitivity analysis and recommended approach to leadership and finance.", outcome: "A defensible business case and clear next steps." },
    ],
    techGroups: [
      { groupName: "Discovery and Inventory", technologies: ["Azure Migrate", "AWS Migration Evaluator", "Google Cloud Migration Center", "RVTools"] },
      { groupName: "Pricing and Business Case", technologies: ["Azure Migrate Business Case", "Azure Pricing Calculator", "AWS Pricing Calculator", "Google Cloud Pricing Calculator"] },
      { groupName: "Licensing Analysis", technologies: ["Azure Hybrid Benefit", "AWS License Manager", "Microsoft Licensing Mobility", "VMware Cloud Foundation Licensing"] },
    ],
    benefits: [
      { metric: "Multi-year", label: "Cost Comparison", description: "See how each option's costs change over your refresh cycle, not just in year one.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "An independent comparison that does not assume any single cloud provider.", classification: "operational" },
      { metric: "100%", label: "Model Ownership", description: "You keep the full cost model and assumptions to update as plans change.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Business cases that include resilience, data residency and exit planning costs, presented in a form suitable for investment committees and board review.", complianceTags: ["FCA", "PRA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Cost comparisons for data centre exit or refresh decisions that account for capital and revenue budget rules and data protection requirements.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "TCO modelling that links infrastructure options to cost per customer and gross margin, supporting decisions on where to run each part of the platform.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your Hybrid Cloud FinOps service?", answer: "The TCO assessment is a one-off engagement that compares on-premises, cloud and hybrid options to support a decision such as a refresh, data centre exit or migration. Hybrid Cloud FinOps is the ongoing service that manages and optimises costs once workloads are running." },
      { question: "Does the assessment assume we will move to the cloud?", answer: "No. The assessment compares on-premises, cloud and hybrid scenarios on equal terms. For some workloads, staying on-premises or using a hybrid model is the lower-cost option, and the business case will show that." },
      { question: "What data do you need from us?", answer: "We need access to run discovery tooling or export inventory and utilisation data, plus current costs for hardware, maintenance, power, colocation, licences and the staff time spent running the estate. We work with your finance team to fill any gaps with agreed assumptions." },
      { question: "How do you handle licensing in the comparison?", answer: "We model each option with the licences you already own, including Azure Hybrid Benefit and bring-your-own-licence rights on AWS and Google Cloud where your agreements allow, and account for recent changes such as VMware subscription pricing." },
    ],
    businessChallenges: ["Incomplete cost comparisons", "Approaching hardware refresh", "Hidden on-premises costs", "Licensing changes"],
    devopstrioSolution: "A one-off hybrid TCO assessment comparing on-premises, cloud and hybrid options across hardware, facilities, licensing, staffing and migration, delivered as a multi-year business case.",
    scopeOfServices: [{ title: "Cost Discovery and Modelling", description: "Inventory, utilisation and current-state cost analysis." }, { title: "Business Case", description: "Multi-year scenario comparison with recommendation." }],
    keyCapabilities: ["On-Premises Cost Modelling", "Cloud Scenario Pricing", "Licensing and BYOL Analysis", "Multi-Year Business Case"],
    technologies: ["Azure Migrate", "Google Cloud Migration Center", "AWS Pricing Calculator", "Azure Hybrid Benefit", "RVTools"],
    businessBenefits: [{ metric: "Multi-year", label: "Business Case", description: "A defensible, assumption-led cost comparison for leadership." }],
    relatedServices: ["cost-optimization", "workload-placement", "cloud-migration", "consulting-services"],
  },
];
