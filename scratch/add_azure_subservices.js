const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../src/data/servicesData.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Ensure we don't duplicate if already added
if (content.includes('azure-virtual-desktop')) {
  console.log('Azure sub-services already present in servicesData.ts');
  process.exit(0);
}

const newServices = `
  {
    id: "azure-virtual-desktop",
    slug: "azure-virtual-desktop",
    title: "Azure Virtual Desktop (AVD) Managed Services",
    category: "cloud",
    badge: "Microsoft Solutions Partner | Cloud VDI",
    iconName: "Monitor",
    shortDescription:
      "Fully managed Azure Virtual Desktop (AVD) environments with Windows 11 multi-session, FSLogix user profile containers, GPU workloads, automated scaling, and 24/7 endpoint operations.",
    seoTitle: "Azure Virtual Desktop (AVD) Managed Services UK | Managed Cloud VDI | Devopstrio",
    seoDescription:
      "Enterprise Azure Virtual Desktop managed service provider UK. Multi-session Windows 11, FSLogix profile caching, auto-scaling cost reduction, and Zero-Trust endpoint security.",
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
    seoTitle: "Azure Cloud Migration Services UK | Application Modernisation | Devopstrio",
    seoDescription:
      "Certified Azure cloud migration partner in the UK. Migrate VMware, physical servers, and databases to Azure with zero-downtime cutover and Cloud Adoption Framework (CAF).",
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
    seoTitle: "Azure Consulting Services UK | Microsoft Cloud Strategy & Architecture | Devopstrio",
    seoDescription:
      "Expert Microsoft Azure consulting and cloud advisory in the UK. Well-Architected reviews, Enterprise Landing Zones, CAF roadmaps, and vCTO cloud consulting.",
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
    seoTitle: "Azure FinOps & Cost Optimisation UK | Reduce Azure Bill 30%+ | Devopstrio",
    seoDescription:
      "Certified Azure FinOps consultancy UK. Eliminate cloud waste, automate idle compute shutdown, negotiate Enterprise Agreement discounts, and slash Azure costs by 25-45%.",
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
      "Devopstrio implements continuous, FinOps Foundation-certified cloud cost engineering. We deploy automated telemetry dashboards, conduct line-by-line resource audits, rightsize oversized compute instances, eliminate orphan snapshots and disks, enforce tagging policies for chargeback/showback, and architect risk-managed Azure Savings Plans and Reserved Instances to reduce annual cloud spend by 30% or more.",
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
    seoTitle: "Azure Kubernetes Service (AKS) Managed Provider | AKS Operations UK | Devopstrio",
    seoDescription:
      "Enterprise Azure Kubernetes Service (AKS) managed operations in the UK. Hardened AKS clusters, automated zero-downtime upgrades, GitOps, and 24/7 SRE pod monitoring.",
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
    seoTitle: "Azure Security & Microsoft Sentinel Governance | Managed Cloud SOC UK | Devopstrio",
    seoDescription:
      "Certified Microsoft Azure security managed provider UK. Microsoft Sentinel SIEM, Defender for Cloud, Zero-Trust identity, and ISO 27001 compliance governance.",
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
`;

// Insert right before the last closing bracket `];`
const lastBracketIndex = content.lastIndexOf('];');
if (lastBracketIndex === -1) {
  console.error('Could not find closing bracket in servicesData.ts');
  process.exit(1);
}

const updatedContent = content.slice(0, lastBracketIndex) + newServices + content.slice(lastBracketIndex);
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully appended 6 Azure sub-services to servicesData.ts!');
