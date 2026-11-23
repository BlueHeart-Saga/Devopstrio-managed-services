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
    seoTitle: "Azure Managed Services Provider UK | 24/7 Azure MSP | Devopstrio",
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
      { name: "Healthcare & Life Sciences", description: "Secure NHS DSPT and HIPAA compliant Azure cloud environments.", complianceTags: ["NHS DSPT", "HIPAA", "Cyber Essentials Plus"], iconType: "healthcare" },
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
    title: "Microsoft Azure Consulting & Cloud Strategy Advisory",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic Azure architecture design, Cloud Adoption Framework (CAF) roadmaps, Well-Architected Framework reviews, and enterprise digital transformation advisory.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Azure Consulting Services UK | Cloud Architecture | Devopstrio",
    seoDescription:
      "Independent Microsoft Azure consulting UK. Expert enterprise cloud strategy, Well-Architected reviews, and landing zone roadmaps by principal Azure architects.",
    heroHeadline: "Microsoft Azure Consulting & Cloud Strategy",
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
    relatedServices: ["managed-services", "cost-optimization", "cloud-migration"],
  },

  {
    id: "azure-cost-optimization",
    slug: "cost-optimization",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Cost Optimization & FinOps Services",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Data-driven Microsoft Azure cost reduction, reservation planning, Azure Savings Plans, Spot instance utilization, and automated waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "Azure Cost Optimization Services | Azure FinOps UK | Devopstrio",
    seoDescription:
      "Reduce Azure spending by 25-45% with Devopstrio's managed FinOps services. Continuous resource rightsizing, reservation planning, and automated waste reduction.",
    heroHeadline: "Microsoft Azure Cost Optimization & FinOps Services",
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
    relatedServices: ["managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "azure-infrastructure-management",
    slug: "infrastructure-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Infrastructure Management & Network Operations",
    category: "infrastructure",
    badge: "Core Infrastructure",
    iconName: "Server",
    shortDescription:
      "Enterprise management of Azure Virtual Networks, ExpressRoute circuits, Load Balancers, NSGs, and multi-region hybrid compute infrastructure.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "Azure Infrastructure Management & Network Operations | Devopstrio",
    seoDescription:
      "Comprehensive Microsoft Azure infrastructure and network management. Virtual network routing, Azure Firewall, ExpressRoute, Load Balancers, and compute fleet operations.",
    heroHeadline: "Azure Infrastructure Management & Network Operations",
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
    relatedServices: ["managed-services", "security-management", "backup-disaster-recovery"],
  },

  {
    id: "azure-cloud-migration",
    slug: "cloud-migration",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Cloud Migration & Modernisation Services",
    category: "cloud",
    badge: "Cloud Migration Practice",
    iconName: "Workflow",
    shortDescription:
      "Structured migration from on-premises data centres, VMware/Hyper-V, and other clouds to Microsoft Azure with zero data loss and minimal business interruption.",
    slaTier: "Enterprise Migration",
    seoTitle: "Azure Cloud Migration Services UK | Data Centre to Azure | Devopstrio",
    seoDescription:
      "Enterprise Azure cloud migration services UK. Seamless migration from on-premise VMware, Hyper-V, and AWS to Microsoft Azure with zero data loss and guaranteed cutover execution.",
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
    relatedServices: ["managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "azure-security-management",
    slug: "security-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Security Management, Microsoft Sentinel & Governance",
    category: "cybersecurity",
    badge: "Cloud Security Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "Enterprise Microsoft Defender for Cloud management, Microsoft Sentinel SIEM/SOAR integration, Zero-Trust identity enforcement, and continuous regulatory compliance.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "Azure Security Management & Microsoft Sentinel SOC | Devopstrio",
    seoDescription:
      "Managed Azure security services UK. 24/7 Microsoft Sentinel SIEM/SOAR monitoring, Microsoft Defender for Cloud, Zero-Trust identity, and continuous compliance posture management.",
    heroHeadline: "Azure Security Management & Microsoft Sentinel",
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
    relatedServices: ["managed-services", "consulting-services", "devops-management"],
  },

  {
    id: "azure-devops-management",
    slug: "devops-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure DevOps & Platform Engineering Services",
    category: "devops",
    badge: "Platform Engineering",
    iconName: "Terminal",
    shortDescription:
      "Enterprise Azure DevOps, GitHub Enterprise administration, CI/CD pipeline automation, Infrastructure as Code with Bicep/Terraform, and developer platform management.",
    slaTier: "Platform Engineering",
    seoTitle: "Azure DevOps Management & Platform Engineering UK | Devopstrio",
    seoDescription:
      "Enterprise Azure DevOps management services UK. Automated CI/CD pipelines, GitHub Actions, Terraform & Bicep infrastructure automation, and internal developer platforms.",
    heroHeadline: "Azure DevOps & Platform Engineering",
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
    relatedServices: ["kubernetes-management", "managed-services", "security-management"],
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
    seoTitle: "Azure Kubernetes Service (AKS) Management UK | Managed AKS | Devopstrio",
    seoDescription:
      "Enterprise Azure Kubernetes Service (AKS) managed operations UK. Production cluster upgrades, autoscaling, ingress controllers, GitOps, and 24/7 container SRE support.",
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
    seoTitle: "Azure Virtual Desktop Managed Services UK | Managed AVD | Devopstrio",
    seoDescription:
      "Certified Azure Virtual Desktop (AVD) managed services UK. Multi-session Windows 11 host pool management, FSLogix user profiles, auto-scaling, and secure remote workplace operations.",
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
    title: "Azure Database & Data Platform Management",
    category: "infrastructure",
    badge: "Database Operations",
    iconName: "Activity",
    shortDescription:
      "24/7 database administration for Azure SQL, Cosmos DB, Managed Instances, automated performance tuning, index optimization, and high availability.",
    slaTier: "Enterprise DBA - P1 < 15 min",
    seoTitle: "Azure Database Management & Azure SQL DBA Services | Devopstrio",
    seoDescription:
      "Enterprise Azure database management and DBA services UK. 24/7 administration for Azure SQL Database, Managed Instances, Cosmos DB, performance tuning, and automated backups.",
    heroHeadline: "Azure Database & Data Platform Management",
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
    relatedServices: ["managed-services", "infrastructure-management", "backup-disaster-recovery"],
  },

  {
    id: "azure-backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Backup & Disaster Recovery Services (ASR)",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "ShieldAlert",
    shortDescription:
      "Enterprise Azure Site Recovery (ASR), Azure Backup vault management, immutable ransomware defense, RPO < 15 min, and automated disaster recovery failover drills.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "Azure Backup & Disaster Recovery (ASR) Services UK | Devopstrio",
    seoDescription:
      "Enterprise Azure Backup and Site Recovery (ASR) managed services UK. Immutable ransomware backups, RPO < 15 min, RTO < 1h, and automated disaster recovery failover testing.",
    heroHeadline: "Azure Backup & Disaster Recovery Services",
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
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "azure-hybrid-cloud-management",
    slug: "hybrid-cloud-management",
    providerId: "azure",
    providerSlug: "azure",
    providerName: "Microsoft Azure",
    title: "Azure Hybrid Cloud & Azure Arc Management",
    category: "cloud",
    badge: "Hybrid Practice",
    iconName: "Layers",
    shortDescription:
      "Enterprise Azure Arc deployment, on-premises VMware/Hyper-V integration, multi-cloud Kubernetes governance, and unified policy management from the Azure portal.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "Azure Hybrid Cloud Management & Azure Arc UK | Devopstrio",
    seoDescription:
      "Enterprise Azure Hybrid Cloud and Azure Arc managed services UK. Extend Azure governance, security, and management to on-premises VMware, Hyper-V, and AWS/GCP servers.",
    heroHeadline: "Azure Hybrid Cloud & Azure Arc Management",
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
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },
];
