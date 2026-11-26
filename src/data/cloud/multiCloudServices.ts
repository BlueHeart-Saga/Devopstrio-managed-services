import { CloudServiceItem } from "./types";

export const multiCloudServices: CloudServiceItem[] = [
  {
    id: "multi-cloud-managed-services",
    slug: "managed-services",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Managed Services",
    category: "cloud",
    badge: "Multi-Cloud Practice",
    iconName: "Boxes",
    shortDescription:
      "Centralized 24/7 site reliability engineering, unified monitoring, cross-provider security, and single-contract governance across Microsoft Azure, AWS, and Google Cloud.",
    slaTier: "Enterprise Multi-Cloud - P1 < 15 min",
    seoTitle: "Multi-Cloud Managed Services UK | Cloud MSP | Devopstrio",
    seoDescription:
      "Enterprise multi-cloud managed services across AWS, Azure, and Google Cloud. Unified SLA, centralized telemetry, FinOps, and 24/7 SRE engineering support.",
    heroHeadline: "Enterprise Multi-Cloud Managed Services",
    heroSubheadline:
      "Consolidate cloud operations with unified 24/7 SRE monitoring, centralized FinOps governance, and cross-cloud security across Azure, AWS, and GCP under a single contractual SLA.",
    heroCtas: {
      primary: { label: "Request Multi-Cloud Infrastructure Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule Multi-Cloud Discovery", href: "/request-consultation" },
    },
    claims: [
      { value: "Single Partner", label: "Unified Accountability", classification: "operational", disclaimer: "One contract, one SLA, total cross-cloud management.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Unified incident response regardless of which cloud is affected.", approved: true },
      { value: "99.99%", label: "Platform Target Uptime", classification: "contractual", disclaimer: "Measured across distributed multi-cloud architectures.", approved: true },
    ],
    overviewParagraphs: [
      "Enterprise expansion often results in a heterogeneous multi-cloud footprint. Running workloads across Microsoft Azure, Amazon Web Services, and Google Cloud Platform provides best-of-breed services and avoids vendor lock-in, but managing separate vendor relationships and monitoring tools creates operational complexity and security blind spots.",
      "Devopstrio delivers an integrated Multi-Cloud Managed Service. We provide a single accountable engineering team operating across Azure, AWS, and GCP. Utilizing centralized observability (Datadog/OpenTelemetry), unified Cloud Security Posture Management, and cross-cloud FinOps, we keep your entire cloud estate resilient, compliant, and cost-efficient.",
    ],
    challenges: [
      "Disparate monitoring tools and fragmented incident alerting creating finger-pointing during cross-cloud outages.",
      "Divergent security baselines and IAM policies leaving gaps between different cloud providers.",
      "Uncoordinated cloud spending and redundant tool subscriptions inflating operational costs.",
    ],
    solutionHeading: "Unified Multi-Cloud Stewardship",
    solutionDescription:
      "We provide centralized 24/7 SRE operations, automated cross-cloud governance, and consistent security policies under a single contractual SLA.",
    differentiatorBullets: [
      "Single pane of glass monitoring unifying Azure Monitor, AWS CloudWatch, and GCP Monitoring",
      "Unified Cloud Security Posture Management (CSPM) enforcing consistent CIS benchmarks across all clouds",
      "Consolidated FinOps reporting providing granular unit economics across all cloud invoices",
    ],
    capabilities: [
      { number: "01", title: "Unified Multi-Cloud Observability & Alerting", description: "Streaming telemetry from Azure, AWS, and GCP into a single high-priority queue with automated deduplication.", deliverables: ["Unified cross-cloud dashboard", "Automated alert correlation", "24/7 critical incident response"] },
      { number: "02", title: "Cross-Cloud Security & CSPM Governance", description: "Enforcing consistent identity, encryption, and network microsegmentation policies across all cloud environments.", deliverables: ["Unified CSPM compliance audits", "Centralized IAM entitlement reviews", "Automated misconfiguration remediation"] },
      { number: "03", title: "Multi-Cloud Infrastructure as Code (IaC)", description: "Standardizing deployments using modular Terraform/OpenTofu component libraries with automated state management.", deliverables: ["Multi-provider Terraform modules", "Automated drift detection", "Standardized CI/CD release pipelines"] },
    ],
    inclusions: [
      { title: "Multi-Cloud Scope", description: "Comprehensive cross-cloud coverage.", items: ["Azure, AWS, and GCP infrastructure operations", "Unified 24/7 SRE incident response", "Cross-cloud FinOps spend reviews", "Quarterly executive architecture reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Multi-Cloud Discovery", description: "Auditing subscriptions, accounts, and projects across Azure, AWS, and GCP.", outcome: "Multi-Cloud Health & Security Scorecard." },
      { step: "02", title: "Control Plane Unification", description: "Deploying unified observability, CSPM policies, and Terraform modules.", outcome: "Single pane of glass governance." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Proactive monitoring, incident resolution, patching, and FinOps governance.", outcome: "99.99% multi-cloud estate availability." },
    ],
    techGroups: [
      { groupName: "Cloud Providers", technologies: ["Microsoft Azure", "Amazon Web Services (AWS)", "Google Cloud Platform (GCP)"] },
      { groupName: "Unified Tools", technologies: ["Terraform / OpenTofu", "Datadog", "OpenTelemetry", "ArgoCD", "Kubernetes"] },
    ],
    benefits: [
      { metric: "100%", label: "Unified SLA", description: "Single point of accountability across all clouds.", classification: "contractual" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Portable container and IaC architectures.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Multi-cloud resilience ensuring zero downtime even during major hyperscaler outages.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does Devopstrio manage incidents that span multiple cloud providers?", answer: "We deploy unified observability platforms (such as Datadog or OpenTelemetry) that trace requests across clouds. When an incident occurs, our single SRE team investigates end-to-end, eliminating vendor finger-pointing." },
    ],
    businessChallenges: ["Tool sprawl", "Vendor finger-pointing", "Inconsistent security"],
    devopstrioSolution: "Unified multi-cloud managed services offering single-pane governance and 24/7 cross-cloud SRE support.",
    scopeOfServices: [{ title: "Multi-Cloud Operations", description: "24/7 cross-cloud monitoring and incident response." }],
    keyCapabilities: ["Single Pane Monitoring", "Unified CSPM", "Multi-Provider Terraform", "Cross-Cloud FinOps"],
    technologies: ["Azure", "AWS", "Google Cloud", "Terraform", "Datadog"],
    businessBenefits: [{ metric: "100%", label: "Unified SLA", description: "One accountable partner." }],
    relatedServices: ["governance", "consulting-services", "cost-optimization", "security-management", "kubernetes-management"],
  },

  {
    id: "multi-cloud-governance",
    slug: "governance",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Governance",
    category: "cybersecurity",
    badge: "Cloud Governance Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "One governance model across Azure, AWS and Google Cloud: consistent hierarchy, policy-as-code guardrails, tagging, federated identity and cross-cloud compliance reporting.",
    slaTier: "Managed Governance - Continuous Policy Enforcement",
    seoTitle: "Multi-Cloud Governance UK | Policy as Code | Devopstrio",
    seoDescription:
      "Multi-cloud governance UK. One policy-as-code model for Azure, AWS and Google Cloud, with consistent tagging, federated identity and compliance reporting.",
    heroHeadline: "Multi-Cloud Governance: One Rulebook for Every Cloud",
    heroSubheadline:
      "We design and run a single governance model across Azure, AWS and Google Cloud, so the same guardrails, tags, identities and compliance evidence apply wherever a workload lands.",
    heroCtas: {
      primary: { label: "Request a Multi-Cloud Governance Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a Governance Design Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Audit-ready", label: "Cross-Cloud Compliance Evidence", classification: "operational", disclaimer: "Compliance posture for Azure, AWS and Google Cloud reported against one control set.", approved: true },
      { value: "24/7/365", label: "Policy Violation Monitoring", classification: "operational", disclaimer: "Guardrail breaches and posture findings routed to our operations team around the clock.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all tenants, AWS accounts, Google Cloud organisations and policy code.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Policies held as open code in your repositories, using native provider controls and OPA.", approved: true },
    ],
    overviewParagraphs: [
      "Each hyperscaler has its own governance model. Azure uses management groups and Azure Policy, AWS uses Organizations with service control policies, and Google Cloud uses folders and the Organization Policy Service. When each cloud is governed separately, the same rule ends up written three different ways, enforced unevenly and reported in three formats that auditors cannot easily compare.",
      "Devopstrio builds one governance model and maps it onto each provider's native controls. We define a common control set, align the account, subscription and project hierarchy, express guardrails as policy-as-code, standardise tagging and labelling, federate identity from a single identity provider and produce compliance reporting across all three clouds. Day-to-day cross-cloud operations and incident response sit with our Multi-Cloud Managed Services.",
    ],
    challenges: [
      "The same security rule is implemented differently in Azure Policy, AWS SCPs and Google Cloud Organization Policy, with gaps between them.",
      "Inconsistent tags and labels make it impossible to attribute cost, ownership or data classification across clouds.",
      "Separate identity stores per cloud lead to orphaned accounts, standing privileged access and slow leaver processes.",
      "Auditors receive three different compliance reports with no common control mapping.",
    ],
    solutionHeading: "Define Once, Enforce Everywhere",
    solutionDescription:
      "We maintain a single, version-controlled control set and translate it into each provider's native guardrails, with OPA covering infrastructure code and Kubernetes, so governance is consistent, testable and evidenced across your whole cloud estate.",
    differentiatorBullets: [
      "A common control framework mapped to CIS Benchmarks, ISO 27001 and NCSC Cloud Security Principles",
      "Guardrails held as code and deployed through pipelines, never configured by hand in portals",
      "Native preventive controls in each cloud, with OPA checks in CI pipelines and Kubernetes admission control",
      "One identity provider federated to every cloud, with just-in-time privileged access",
    ],
    capabilities: [
      {
        number: "01",
        title: "Hierarchy and Landing Zone Alignment",
        description: "Aligning Azure management groups and subscriptions, AWS Organizations OUs and accounts, and Google Cloud folders and projects to one environment and ownership model.",
        deliverables: ["Cross-cloud hierarchy design", "Account, subscription and project vending standards", "Environment and ownership naming conventions"],
      },
      {
        number: "02",
        title: "Unified Policy as Code",
        description: "Translating a common control set into Azure Policy, AWS service control and resource control policies, and Google Cloud Organization Policy constraints, with OPA rules for Terraform plans and Kubernetes clusters.",
        deliverables: ["Common control catalogue with per-cloud mappings", "Policy-as-code repository and CI pipeline", "Policy exemption and waiver process"],
      },
      {
        number: "03",
        title: "Tagging Standards and Identity Federation",
        description: "Defining one tag and label schema enforced in every cloud, and federating Microsoft Entra ID or your chosen identity provider to AWS IAM Identity Center and Google Cloud.",
        deliverables: ["Mandatory tag and label schema with enforcement policies", "Federated SSO and SCIM provisioning design", "Privileged access and break-glass model"],
      },
      {
        number: "04",
        title: "Cross-Cloud Compliance Reporting",
        description: "Collecting posture findings from Microsoft Defender for Cloud, AWS Security Hub and Google Security Command Center into one view mapped to your control framework.",
        deliverables: ["Unified compliance dashboard", "Monthly control effectiveness report", "Audit evidence pack per framework"],
      },
    ],
    inclusions: [
      { title: "Structure", description: "A consistent foundation in every cloud.", items: ["Hierarchy alignment across Azure, AWS and Google Cloud", "Account, subscription and project vending standards", "Mandatory tag and label schema", "Environment separation rules"] },
      { title: "Guardrails", description: "Preventive and detective controls as code.", items: ["Azure Policy, SCP and Organization Policy definitions", "OPA policies for Terraform and Kubernetes", "Policy testing in CI before rollout", "Managed exemption register"] },
      { title: "Assurance", description: "Evidence your auditors can use.", items: ["Federated identity and access reviews", "Cross-cloud posture dashboard", "Monthly governance report", "Quarterly control framework review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Governance Baseline", description: "Reviewing existing hierarchies, policies, tagging and identity configuration in each cloud against your target control framework.", outcome: "Cross-cloud governance gap analysis." },
      { step: "02", title: "Common Model Build", description: "Designing the control catalogue, aligning hierarchies, codifying guardrails and federating identity, rolled out in audit mode before enforcement.", outcome: "One governance model enforced in all three clouds." },
      { step: "03", title: "Continuous Governance", description: "Monitoring policy compliance, managing exemptions, running access reviews and updating controls as provider services change.", outcome: "Ongoing, evidenced compliance across the estate." },
    ],
    techGroups: [
      { groupName: "Native Guardrails", technologies: ["Azure Policy", "AWS Organizations SCPs and RCPs", "AWS Control Tower", "Google Cloud Organization Policy Service"] },
      { groupName: "Policy as Code", technologies: ["Open Policy Agent (OPA)", "OPA Gatekeeper", "Conftest", "Terraform / OpenTofu"] },
      { groupName: "Identity and Posture", technologies: ["Microsoft Entra ID", "AWS IAM Identity Center", "Google Cloud Workforce Identity Federation", "Microsoft Defender for Cloud", "AWS Security Hub", "Security Command Center"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Compliance Evidence", description: "One set of evidence mapped to your control framework, covering every cloud.", classification: "operational" },
      { metric: "24/7/365", label: "Guardrail Monitoring", description: "Policy breaches and posture findings handled around the clock.", classification: "operational" },
      { metric: "100%", label: "Policy Ownership", description: "Your policy code, hierarchies and identity configuration remain yours.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Consistent controls and evidence across clouds to support FCA and PRA expectations on operational resilience and third-party risk.", complianceTags: ["FCA", "PRA SS2/21", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Data residency, encryption and access guardrails applied the same way in every cloud holding patient or research data.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "One control set that supports SOC 2 and ISO 27001 audits even when product teams build on different clouds.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Can one policy really apply across Azure, AWS and Google Cloud?", answer: "The intent can, but the implementation differs. We write each control once in a common catalogue, then implement it with the native mechanism in each cloud, such as Azure Policy, an AWS SCP or a Google Cloud Organization Policy constraint. OPA covers checks that sit outside the providers, such as Terraform plans and Kubernetes admission." },
      { question: "Do we need a third-party governance or CNAPP platform?", answer: "Not necessarily. Native controls plus Microsoft Defender for Cloud multicloud connectors, AWS Security Hub and Security Command Center cover most needs. If you already run a third-party posture platform, we can use it as the reporting layer." },
      { question: "How do you roll out new guardrails without breaking existing workloads?", answer: "New policies are tested in CI, then deployed in audit or dry-run mode first. We review the findings with workload owners, agree exemptions where justified, and only then switch to enforcement." },
      { question: "How is this different from your Multi-Cloud Managed Services?", answer: "Managed Services covers day-to-day operations: monitoring, incident response, patching and change across clouds. Governance defines and maintains the rules those operations follow: hierarchy, policy, tagging, identity and compliance evidence." },
    ],
    businessChallenges: ["Inconsistent controls across clouds", "Fragmented identity", "Incomparable compliance reporting"],
    devopstrioSolution: "A single multi-cloud governance model enforced through native policy and OPA, with consistent tagging, federated identity and unified compliance reporting.",
    scopeOfServices: [{ title: "Policy and Structure", description: "Hierarchy alignment, policy-as-code guardrails and tagging standards." }, { title: "Identity and Compliance", description: "Identity federation, access reviews and cross-cloud compliance reporting." }],
    keyCapabilities: ["Unified Policy as Code", "Cross-Cloud Tagging Standards", "Identity Federation", "Compliance Reporting"],
    technologies: ["Azure Policy", "AWS Organizations", "Google Cloud Organization Policy", "Open Policy Agent", "Microsoft Entra ID"],
    businessBenefits: [{ metric: "Audit-ready", label: "Compliance Evidence", description: "One control set evidenced across Azure, AWS and Google Cloud." }],
    relatedServices: ["managed-services", "strategy", "finops-services", "platform-engineering"],
  },

  {
    id: "multi-cloud-consulting-services",
    slug: "consulting-services",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Consulting",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic multi-cloud architecture design, vendor lock-in mitigation, workload portability assessment, cloud arbitrage modeling, and enterprise roadmaps.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Multi-Cloud Consulting Services UK | Devopstrio",
    seoDescription:
      "Strategic multi-cloud consulting and architecture advisory UK. Workload placement frameworks, cross-cloud resilience, and vendor lock-in prevention.",
    heroHeadline: "Multi-Cloud Consulting Services",
    heroSubheadline:
      "Principal-led multi-cloud architecture design, workload portability assessments, and vendor-neutral advisory to prevent lock-in and maximize enterprise agility.",
    heroCtas: {
      primary: { label: "Schedule 30-Min Architecture Discovery", href: "/request-consultation" },
      secondary: { label: "Request Multi-Cloud Strategy Review", href: "/request-it-assessment" },
    },
    claims: [
      { value: "100%", label: "Vendor-Neutral Advisory", classification: "operational", disclaimer: "Objective evaluations across Azure, AWS, and GCP.", approved: true },
      { value: "Zero", label: "Proprietary Lock-in", classification: "operational", disclaimer: "Architectures based strictly on open cloud-native standards.", approved: true },
    ],
    overviewParagraphs: [
      "Adopting multiple public cloud providers without a coherent architecture strategy results in duplicated operational costs, incompatible tooling, and steep integration friction. Selecting which workloads run on Azure, AWS, or GCP requires a deep understanding of each provider's distinct strengths and pricing models.",
      "Devopstrio's Multi-Cloud Consulting Practice provides strategic, vendor-neutral advisory. We help enterprise leadership define multi-cloud governance frameworks, design portable containerized architectures using Kubernetes and Terraform, model cross-cloud network topologies, and mitigate vendor lock-in.",
    ],
    challenges: [
      "Accidental multi-cloud sprawl caused by decentralized teams adopting different providers without governance.",
      "Difficulty designing portable applications that avoid proprietary cloud service dependencies.",
      "Complex cross-cloud data transfer costs eroding the expected benefits of multi-cloud adoption.",
    ],
    solutionHeading: "Strategic Multi-Cloud Architecture",
    solutionDescription:
      "We partner with your technology leadership to design coherent, scalable, and portable multi-cloud architectures backed by concrete IaC blueprints.",
    differentiatorBullets: [
      "Completely vendor-neutral guidance objectively matching workloads to the best cloud provider",
      "Portable architecture blueprints leveraging Kubernetes, Helm, and Terraform",
      "Cross-cloud network design minimizing data egress fees between Azure, AWS, and GCP",
    ],
    capabilities: [
      { number: "01", title: "Multi-Cloud Strategy & Governance Framework", description: "Defining principles for cloud provider selection, subscription hierarchies, and centralized security controls.", deliverables: ["Multi-cloud governance charter", "Provider selection decision matrix", "Centralized policy blueprint"] },
      { number: "02", title: "Workload Portability & Container Architecture", description: "Designing containerized microservices and API gateways that can run seamlessly on AKS, EKS, or GKE.", deliverables: ["Portable Kubernetes blueprint", "Cloud-agnostic CI/CD templates", "Storage abstraction architecture"] },
      { number: "03", title: "Cross-Cloud Network Architecture", description: "Designing interconnected network meshes using cloud interconnects, transit gateways, and global DNS.", deliverables: ["Cross-cloud network topology HLD", "Egress fee mitigation model", "Global traffic steering design"] },
    ],
    inclusions: [
      { title: "Consulting Assets", description: "Delivered documentation.", items: ["Multi-Cloud Architecture Blueprint", "Vendor Lock-in Mitigation Plan", "Cross-Cloud Terraform Modules", "Executive Briefing Deck"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Strategic Discovery", description: "Auditing business objectives, current cloud investments, and portability goals.", outcome: "Multi-Cloud Strategy Brief." },
      { step: "02", title: "Architectural Design", description: "Designing governance models, portable Kubernetes architectures, and cross-cloud networks.", outcome: "Comprehensive Multi-Cloud HLD." },
      { step: "03", title: "Roadmap & Enablement", description: "Delivering implementation wave plans and conducting engineering workshops.", outcome: "Actionable Multi-Cloud Roadmap." },
    ],
    techGroups: [
      { groupName: "Platforms", technologies: ["Microsoft Azure", "Amazon Web Services (AWS)", "Google Cloud Platform (GCP)"] },
      { groupName: "Portability & IaC", technologies: ["Terraform", "Kubernetes", "Helm", "Istio", "OpenTelemetry"] },
    ],
    benefits: [
      { metric: "100%", label: "Portability", description: "Workloads decoupled from proprietary cloud APIs.", classification: "operational" },
      { metric: "Zero", label: "Vendor Trap", description: "Freedom to negotiate pricing across providers.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "SaaS providers requiring multi-cloud deployment options for enterprise customers.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How do you avoid the complexity of managing different proprietary services across clouds?", answer: "We leverage open cloud-native standards (such as Kubernetes for compute, Terraform for infrastructure, and OpenTelemetry for observability) to create a consistent operating layer across all underlying hyperscalers." },
    ],
    businessChallenges: ["Vendor lock-in", "Architectural complexity", "Cross-cloud egress costs"],
    devopstrioSolution: "Vendor-neutral multi-cloud consulting delivering portable architectures and unified governance.",
    scopeOfServices: [{ title: "Multi-Cloud Strategy", description: "Architecture design and portability modeling." }],
    keyCapabilities: ["Multi-Cloud Strategy", "Vendor Lock-in Mitigation", "Portable Kubernetes", "Cross-Cloud Networking"],
    technologies: ["Azure", "AWS", "Google Cloud", "Terraform", "Kubernetes"],
    businessBenefits: [{ metric: "100%", label: "Portability", description: "Decoupled cloud architecture." }],
    relatedServices: ["architecture", "strategy", "managed-services", "cost-optimization", "kubernetes-management"],
  },

  {
    id: "multi-cloud-architecture",
    slug: "architecture",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Architecture",
    category: "cloud",
    badge: "Cloud Architecture Practice",
    iconName: "Network",
    shortDescription:
      "Technical multi-cloud design: portable workloads, cross-cloud networking, data placement and egress, Kubernetes as a common layer, and disaster recovery across providers.",
    slaTier: "Enterprise Architecture Engagement",
    seoTitle: "Multi-Cloud Architecture UK | Cloud Design | Devopstrio",
    seoDescription:
      "Multi-cloud architecture design UK. Portable workloads, cross-cloud networking, egress-aware data placement, Kubernetes platforms and cross-provider DR.",
    heroHeadline: "Multi-Cloud Architecture Built for Portability and Resilience",
    heroSubheadline:
      "We design the technical foundations for running workloads across Azure, AWS and Google Cloud: networking, data placement, platform abstraction and disaster recovery that work in practice, not just on a slide.",
    heroCtas: {
      primary: { label: "Request a Multi-Cloud Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Book an Architecture Design Session", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability Design", classification: "contractual", disclaimer: "Target availability for architectures we design and operate under a managed service agreement.", approved: true },
      { value: "Tested", label: "Cross-Provider DR", classification: "operational", disclaimer: "Recovery designs validated through planned failover exercises, not documentation alone.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Designs based on open standards such as Kubernetes, Terraform and OpenTelemetry.", approved: true },
      { value: "100%", label: "Client Design Ownership", classification: "operational", disclaimer: "All architecture documents, diagrams and IaC modules are handed over to the client.", approved: true },
    ],
    overviewParagraphs: [
      "Once an organisation decides to use more than one cloud, the hard problems are technical. How do networks connect without hairpinning traffic through a data centre? Where should data live so applications are not paying egress charges on every request? Which services can be abstracted, and which are worth using natively? How does a workload actually fail over to another provider?",
      "Devopstrio's architects answer those questions with designs your engineers can build. We produce reference architectures for portable workloads, cross-cloud network topologies, egress-aware data placement, Kubernetes platforms on AKS, EKS and GKE, and disaster recovery across providers, backed by Terraform modules and tested recovery runbooks. Business-level decisions on whether and why to adopt multi-cloud are covered by our Multi-Cloud Strategy service.",
    ],
    challenges: [
      "Cross-cloud traffic routed through on-premises or over the public internet, adding latency and cost.",
      "Data egress charges between providers that were not modelled at design time.",
      "Applications tied to proprietary managed services that make portability or failover impractical.",
      "Disaster recovery plans that assume a second cloud but have never been tested end to end.",
    ],
    solutionHeading: "Reference Architectures Your Teams Can Build",
    solutionDescription:
      "We design each layer, from network and identity to data and platform, with explicit decisions on where to abstract and where to go native, and deliver it as diagrams, decision records and working infrastructure code.",
    differentiatorBullets: [
      "Architecture decision records that explain each portability and native-service trade-off",
      "Network designs using private connectivity such as ExpressRoute, Direct Connect, Cloud Interconnect and Cross-Cloud Interconnect",
      "Data placement modelled against egress pricing and data gravity before workloads move",
      "Recovery designs validated with planned failover tests across providers",
    ],
    capabilities: [
      {
        number: "01",
        title: "Portable Workload and Platform Design",
        description: "Using Kubernetes on AKS, EKS and GKE as a common runtime, with GitOps delivery and clear rules on which managed services are safe to adopt natively.",
        deliverables: ["Portable workload reference architecture", "Native versus abstracted service decision matrix", "Kubernetes platform baseline across providers"],
      },
      {
        number: "02",
        title: "Cross-Cloud Network Architecture",
        description: "Designing hub-and-spoke or transit topologies connected through private interconnects or cloud exchange fabrics, with consistent IP address management and DNS.",
        deliverables: ["Cross-cloud network topology HLD and LLD", "IP address plan and DNS resolution design", "Interconnect and failover routing design"],
      },
      {
        number: "03",
        title: "Data Placement and Egress Design",
        description: "Mapping data sources and consumers to minimise cross-cloud transfer, selecting replication patterns and modelling egress cost for each design option.",
        deliverables: ["Data gravity and flow map", "Egress cost model per design option", "Replication and consistency pattern selection"],
      },
      {
        number: "04",
        title: "Cross-Provider Disaster Recovery",
        description: "Designing backup and restore, pilot light, warm standby or active-active patterns across clouds, with global traffic management and recovery automation.",
        deliverables: ["DR pattern selection against RTO and RPO", "Global DNS and traffic failover design", "Tested failover runbook"],
      },
    ],
    inclusions: [
      { title: "Design", description: "The technical blueprint.", items: ["Multi-cloud reference architecture", "Architecture decision records", "Network, identity and data designs", "Security architecture aligned to governance controls"] },
      { title: "Build Assets", description: "Designs your teams can deploy.", items: ["Terraform / OpenTofu module library", "Kubernetes platform baseline", "GitOps repository structure", "Proof-of-concept deployment"] },
      { title: "Resilience", description: "Recovery that has been proven.", items: ["DR pattern and runbooks", "Failover test plan and report", "Egress and interconnect cost model", "Engineering handover workshops"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Technical Discovery", description: "Mapping current workloads, dependencies, data flows, network paths and recovery requirements across your cloud estate.", outcome: "Dependency and data flow map with architecture constraints." },
      { step: "02", title: "Architecture Design", description: "Producing reference architectures, decision records, network and data designs, and DR patterns, validated with a proof of concept.", outcome: "Approved multi-cloud HLD, LLD and IaC modules." },
      { step: "03", title: "Validation and Handover", description: "Running failover tests, reviewing cost against the egress model and handing over designs and code to your engineering teams.", outcome: "Tested architecture ready for build or managed operation." },
    ],
    techGroups: [
      { groupName: "Compute and Platform", technologies: ["Azure Kubernetes Service (AKS)", "Amazon EKS", "Google Kubernetes Engine (GKE)", "GKE Enterprise", "Azure Arc", "Argo CD"] },
      { groupName: "Networking", technologies: ["Azure ExpressRoute", "AWS Direct Connect", "AWS Transit Gateway", "Google Cloud Interconnect", "Cross-Cloud Interconnect", "Cilium", "Istio"] },
      { groupName: "IaC, Data and Resilience", technologies: ["Terraform / OpenTofu", "Crossplane", "Velero", "Amazon Route 53", "Azure Traffic Manager", "Google Cloud DNS"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Architectures designed to meet our contractual availability target when operated by Devopstrio.", classification: "contractual" },
      { metric: "Tested", label: "Recovery Across Providers", description: "Failover proven through planned exercises before you rely on it.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open standards and documented exit paths for every major component.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Cross-provider recovery designs that help keep important business services within impact tolerances under FCA and PRA operational resilience rules.", complianceTags: ["FCA SYSC 15A", "PRA Operational Resilience"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Data placement designs that keep patient and research data in UK regions while using specialist services from more than one provider.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Portable platform designs that let SaaS products deploy into the cloud each enterprise customer requires.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Should every workload be portable across clouds?", answer: "No. Full portability adds cost and limits access to useful managed services. We classify workloads by how critical portability is and record the decision for each, so only the workloads that need cross-cloud mobility or failover pay for it." },
      { question: "How do you connect Azure, AWS and Google Cloud privately?", answer: "Options include each provider's dedicated connectivity into a shared colocation facility or cloud exchange, Google Cloud Cross-Cloud Interconnect to other providers, or IPsec VPN for lower-volume links. We choose based on bandwidth, latency, resilience and cost." },
      { question: "How do you account for data egress costs?", answer: "We map data flows between services and clouds early in design and model transfer volumes against each provider's egress pricing. That often drives decisions such as co-locating compute with its primary data or caching data closer to consumers." },
      { question: "How is this different from Multi-Cloud Strategy?", answer: "Strategy answers the business questions: whether to use multiple clouds, which providers, and what operating model and roadmap to follow. Architecture is the technical design that implements those decisions: networks, platforms, data placement and recovery." },
    ],
    businessChallenges: ["Unplanned egress costs", "Untested cross-cloud recovery", "Proprietary service dependencies"],
    devopstrioSolution: "Technical multi-cloud architecture covering portable workloads, cross-cloud networking, egress-aware data placement and tested disaster recovery across providers.",
    scopeOfServices: [{ title: "Platform and Network Design", description: "Kubernetes platforms, portable workloads and cross-cloud network topologies." }, { title: "Data and Resilience Design", description: "Data placement, egress modelling and cross-provider disaster recovery." }],
    keyCapabilities: ["Portable Workload Design", "Cross-Cloud Networking", "Egress-Aware Data Placement", "Cross-Provider DR"],
    technologies: ["Kubernetes", "Terraform", "AWS Direct Connect", "Azure ExpressRoute", "Google Cloud Interconnect"],
    businessBenefits: [{ metric: "Tested", label: "Cross-Provider Recovery", description: "Failover validated through planned exercises." }],
    relatedServices: ["consulting-services", "strategy", "kubernetes-management", "governance"],
  },

  {
    id: "multi-cloud-strategy",
    slug: "strategy",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Strategy",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Compass",
    shortDescription:
      "Business-level multi-cloud advice: whether and when to use more than one cloud, provider selection, lock-in versus complexity, concentration risk, operating model and roadmap.",
    slaTier: "Enterprise Advisory",
    seoTitle: "Multi-Cloud Strategy UK | Cloud Advisory | Devopstrio",
    seoDescription:
      "Vendor-neutral multi-cloud strategy UK. Provider selection, lock-in and concentration risk, operational resilience, operating model and a costed roadmap.",
    heroHeadline: "Multi-Cloud Strategy: Decide Why Before You Decide How",
    heroSubheadline:
      "We help leadership decide whether multi-cloud is right for the business, which providers to use for what, and how to run it, with a roadmap that weighs resilience and choice against cost and complexity.",
    heroCtas: {
      primary: { label: "Request a Multi-Cloud Strategy Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a Strategy Workshop", href: "/request-consultation" },
    },
    claims: [
      { value: "100%", label: "Vendor-Neutral Advisory", classification: "operational", disclaimer: "Objective evaluation across Azure, AWS and Google Cloud with no resale incentive in the recommendation.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Recommendations include documented exit and portability options for each provider.", approved: true },
      { value: "Board-ready", label: "Strategy and Roadmap", classification: "operational", disclaimer: "Deliverables written for executive, risk and board audiences as well as technology teams.", approved: true },
      { value: "100%", label: "Client IP Ownership", classification: "operational", disclaimer: "All strategy documents, models and roadmaps belong to the client.", approved: true },
    ],
    overviewParagraphs: [
      "Many organisations become multi-cloud by accident, through acquisitions, team preferences or a single specialist service. Others are pushed towards it by regulators concerned about concentration risk. Either way, running more than one cloud carries real costs in skills, tooling, governance and data transfer, and those costs need to be justified by clear business benefits.",
      "Devopstrio's Multi-Cloud Strategy service gives leadership a clear, vendor-neutral basis for decisions. We assess your drivers, evaluate providers against weighted criteria, quantify the trade-off between lock-in and complexity, address regulatory expectations on operational resilience and exit planning, define the operating model and produce a costed roadmap. Technical design of networks, platforms and recovery follows in our Multi-Cloud Architecture service.",
    ],
    challenges: [
      "Multi-cloud adopted by accident, with no agreed reason for each provider and duplicated skills and tooling.",
      "Regulators and boards asking about cloud concentration risk and exit plans that do not yet exist.",
      "Provider choices driven by individual preference or discounts rather than objective criteria.",
      "No operating model for who owns platforms, governance and cost across several clouds.",
    ],
    solutionHeading: "A Deliberate, Defensible Cloud Strategy",
    solutionDescription:
      "We turn multi-cloud from an accident or an aspiration into a deliberate choice, with documented reasons for each provider, a realistic view of cost and complexity, and an operating model and roadmap that leadership and regulators can follow.",
    differentiatorBullets: [
      "Explicit decision on single-cloud, primary-plus-secondary or workload-distributed multi-cloud, with the reasoning recorded",
      "Weighted provider selection covering service fit, UK region availability, commercial terms, skills and support",
      "Concentration risk and exit planning aligned to FCA and PRA operational resilience and outsourcing expectations",
      "An operating model covering cloud centre of excellence, platform ownership, FinOps and governance",
    ],
    capabilities: [
      {
        number: "01",
        title: "Drivers and Multi-Cloud Fit Assessment",
        description: "Establishing why multi-cloud is being considered, from resilience and regulation to service fit and negotiating leverage, and testing whether those benefits outweigh the added complexity.",
        deliverables: ["Business driver and objective register", "Multi-cloud fit assessment", "Recommended cloud posture with rationale"],
      },
      {
        number: "02",
        title: "Provider Selection and Workload Placement Principles",
        description: "Scoring Azure, AWS and Google Cloud against weighted criteria and defining principles for which types of workload belong on which provider.",
        deliverables: ["Weighted provider evaluation matrix", "Workload placement principles", "Commercial and contract considerations summary"],
      },
      {
        number: "03",
        title: "Concentration Risk and Exit Planning",
        description: "Assessing dependency on each provider for important business services and defining proportionate exit and substitution strategies.",
        deliverables: ["Cloud concentration risk assessment", "Exit strategy per provider", "Lock-in versus complexity trade-off analysis"],
      },
      {
        number: "04",
        title: "Operating Model and Roadmap",
        description: "Designing the people, process and ownership model for multiple clouds and sequencing adoption into a costed, phased roadmap.",
        deliverables: ["Multi-cloud operating model and RACI", "Skills and capability plan", "Phased, costed roadmap"],
      },
    ],
    inclusions: [
      { title: "Assessment", description: "Understanding where you are and why.", items: ["Stakeholder interviews across technology, risk and finance", "Current cloud estate and contract review", "Business driver register", "Multi-cloud fit assessment"] },
      { title: "Decisions", description: "Clear, recorded choices.", items: ["Provider evaluation matrix", "Workload placement principles", "Concentration risk assessment", "Exit strategy per provider"] },
      { title: "Plan", description: "How you will get there.", items: ["Operating model and RACI", "Skills and capability plan", "Costed phased roadmap", "Executive and board briefing"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discover Drivers", description: "Interviewing stakeholders, reviewing the current estate and contracts, and capturing business, regulatory and technical drivers.", outcome: "Agreed objectives and multi-cloud fit assessment." },
      { step: "02", title: "Evaluate and Decide", description: "Scoring providers, modelling the cost of complexity, assessing concentration risk and agreeing the target cloud posture.", outcome: "Documented provider and placement decisions." },
      { step: "03", title: "Plan and Mobilise", description: "Designing the operating model, skills plan and phased roadmap, and briefing executives and the board.", outcome: "Board-ready multi-cloud strategy and roadmap." },
    ],
    techGroups: [
      { groupName: "Cloud Providers", technologies: ["Microsoft Azure", "Amazon Web Services (AWS)", "Google Cloud"] },
      { groupName: "Frameworks", technologies: ["Microsoft Cloud Adoption Framework", "AWS Cloud Adoption Framework", "Google Cloud Adoption Framework", "FinOps Foundation Framework"] },
      { groupName: "Regulatory References", technologies: ["FCA and PRA Operational Resilience (SYSC 15A, SS1/21)", "PRA SS2/21 Outsourcing and Third Party Risk", "Critical Third Parties Regime", "NCSC Cloud Security Principles"] },
    ],
    benefits: [
      { metric: "100%", label: "Vendor-Neutral Advice", description: "Recommendations based on your needs, not provider incentives.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Exit and portability options documented for every provider you adopt.", classification: "operational" },
      { metric: "Board-ready", label: "Decision Record", description: "A clear, defensible rationale for regulators, auditors and the board.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Concentration risk assessments and exit strategies that support FCA and PRA operational resilience and outsourcing requirements, and DORA for EU operations.", complianceTags: ["FCA SYSC 15A", "PRA SS2/21", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Provider selection that weighs UK data residency, NHS assurance requirements and access to specialist research and AI services.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "A strategy for meeting enterprise customer cloud requirements without multiplying operating costs.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Is multi-cloud always the right choice?", answer: "No. For many organisations a well-governed single cloud with a documented exit plan is simpler and cheaper. We recommend multi-cloud only when the drivers, such as regulatory resilience, service fit or customer requirements, justify the extra skills, tooling and governance it requires." },
      { question: "How does multi-cloud relate to FCA and PRA operational resilience?", answer: "The rules require firms to keep important business services within impact tolerances and to manage third-party dependencies, including credible exit plans under PRA SS2/21. Multi-cloud is one way to reduce concentration risk, but not the only one. We assess which approach is proportionate for each important business service." },
      { question: "How do you stay vendor-neutral?", answer: "We work across Azure, AWS and Google Cloud and score providers against criteria agreed with you before evaluation begins. The scoring, weightings and evidence are all included in the deliverables so you can test the conclusions yourself." },
      { question: "What happens after the strategy is agreed?", answer: "The roadmap feeds into technical design through our Multi-Cloud Architecture service, governance through Multi-Cloud Governance, and ongoing operations through Multi-Cloud Managed Services. You can also take the deliverables to your own teams or another partner." },
    ],
    businessChallenges: ["Accidental multi-cloud sprawl", "Regulatory concentration risk", "Unclear operating model"],
    devopstrioSolution: "Vendor-neutral multi-cloud strategy covering drivers, provider selection, concentration risk and exit planning, operating model and a costed roadmap.",
    scopeOfServices: [{ title: "Assessment and Decisions", description: "Driver analysis, provider evaluation and concentration risk assessment." }, { title: "Operating Model and Roadmap", description: "Ownership model, skills plan and phased, costed roadmap." }],
    keyCapabilities: ["Multi-Cloud Fit Assessment", "Provider Selection", "Concentration Risk and Exit Planning", "Operating Model Design"],
    technologies: ["Microsoft Azure", "AWS", "Google Cloud", "Cloud Adoption Frameworks", "FinOps Framework"],
    businessBenefits: [{ metric: "100%", label: "Vendor-Neutral Advice", description: "Objective, documented provider decisions." }],
    relatedServices: ["consulting-services", "architecture", "governance", "finops-services"],
  },

  {
    id: "multi-cloud-cost-optimization",
    slug: "cost-optimization",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Cost Optimization",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Cross-provider cloud billing analytics, unified commitment planning, cloud cost arbitrage, data egress fee reduction, and automated idle waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "Multi-Cloud Cost Optimization UK | Devopstrio",
    seoDescription:
      "Enterprise multi-cloud FinOps consultancy UK. Unified visibility, cross-cloud commitment management, idle resource elimination, and 25-45% cost cuts.",
    heroHeadline: "Multi-Cloud Cost Optimization",
    heroSubheadline:
      "Eliminate cloud waste across Azure, AWS, and GCP with unified billing analytics, cross-cloud commitment modeling, and automated financial governance.",
    heroCtas: {
      primary: { label: "Request Free Multi-Cloud Cost Audit", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "25-45%", label: "Average Bill Savings", classification: "representative", disclaimer: "Achieved across enterprise multi-cloud environments.", approved: true },
      { value: "100%", label: "Consolidated Billing View", classification: "operational", disclaimer: "Unified reporting across all Azure, AWS, and GCP invoices.", approved: true },
    ],
    overviewParagraphs: [
      "Managing cloud costs becomes exponentially harder when divided across multiple providers. Each hyperscaler uses different commitment mechanisms (Reservations, Savings Plans, Committed Use Discounts) and distinct billing schemas, making true unit economics nearly impossible to calculate manually.",
      "Devopstrio delivers an ongoing Multi-Cloud FinOps partnership. We ingest billing data from Azure, AWS, and Google Cloud into unified analytics dashboards, optimize commitment portfolios across providers, identify cross-cloud egress cost traps, and enforce automated rightsizing.",
    ],
    challenges: [
      "Disparate cloud invoices making it impossible for leadership to calculate total cost per customer or product.",
      "Uncoordinated commitment purchases where one team buys AWS Savings Plans while another buys Azure Reservations without global oversight.",
      "Runaway data egress fees when moving datasets between different cloud providers.",
    ],
    solutionHeading: "Unified Multi-Cloud FinOps",
    solutionDescription:
      "We combine cross-cloud billing analytics with senior engineering oversight to systematically identify waste, model commitments, and provide executive unit economics.",
    differentiatorBullets: [
      "Unified multi-cloud dashboard normalizing cost metrics across Azure, AWS, and GCP",
      "Strategic cross-cloud commitment modeling securing up to 72% discounts across all providers",
      "Network routing and caching optimization minimizing expensive cross-cloud egress fees",
    ],
    capabilities: [
      { number: "01", title: "Consolidated Multi-Cloud Billing Analytics", description: "Ingesting and normalizing billing data from Azure Cost Management, AWS CUR, and GCP Cloud Billing into unified dashboards.", deliverables: ["Unified Power BI / Looker dashboard", "Tagging normalization schemas", "Unit economics reporting"] },
      { number: "02", title: "Cross-Provider Commitment Optimization", description: "Modeling historical baseline usage to orchestrate Azure Reservations, AWS Savings Plans, and GCP CUDs under a unified capital strategy.", deliverables: ["Commitment portfolio matrix", "Break-even risk analysis", "Automated commitment coverage alerts"] },
      { number: "03", title: "Egress & Architecture Cost Control", description: "Analyzing data transfer patterns between clouds and implementing caching or Direct Connect/ExpressRoute routing to eliminate egress traps.", deliverables: ["Cross-cloud egress audit", "Direct interconnect routing optimization", "Architectural waste elimination"] },
    ],
    inclusions: [
      { title: "FinOps Deliverables", description: "Direct actions to reduce multi-cloud spend.", items: ["Monthly cross-cloud cost reduction audits", "Commitment portfolio management", "Egress fee optimization", "Quarterly executive FinOps reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Multi-Cloud Spend Audit", description: "Connecting billing feeds from Azure, AWS, and GCP into our analytics engine.", outcome: "Multi-Cloud Cost Optimization Scorecard." },
      { step: "02", title: "Immediate Quick-Win Savings", description: "Adjusting obvious over-provisioning and terminating orphaned resources across all clouds.", outcome: "15-25% immediate reduction in first billing cycle." },
      { step: "03", title: "Strategic Commitment Governance", description: "Procuring balanced commitments and enforcing universal tagging policies.", outcome: "Sustained long-term cost efficiency." },
    ],
    techGroups: [
      { groupName: "FinOps Analytics", technologies: ["Azure Cost Management", "AWS Cost Explorer", "Google Cloud Billing", "Power BI", "Looker"] },
      { groupName: "Commitments", technologies: ["Azure Reservations", "AWS Savings Plans", "GCP Committed Use Discounts"] },
    ],
    benefits: [
      { metric: "35%+", label: "Average Bill Savings", description: "Direct reduction in combined cloud expenditure.", classification: "representative" },
      { metric: "100%", label: "Unified View", description: "Consolidated unit economics across all cloud invoices.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Optimizing multi-cloud infrastructure COGS to maximize gross margins.", complianceTags: ["FinOps Foundation"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does Devopstrio normalize costs across different cloud providers?", answer: "We map each provider's raw billing data to the FinOps Foundation Open Cost and Usage Specification (FOCUS), creating a standardized taxonomy for compute, storage, and networking costs across Azure, AWS, and GCP." },
    ],
    businessChallenges: ["Runaway multi-cloud spend", "Inconsistent billing metrics", "High cross-cloud egress fees"],
    devopstrioSolution: "Managed Multi-Cloud FinOps providing unified billing analytics, commitment modeling, and egress fee optimization.",
    scopeOfServices: [{ title: "Cost Audits", description: "Normalized cross-cloud spend analysis." }],
    keyCapabilities: ["FOCUS Standardized Billing", "Cross-Cloud Commitments", "Egress Optimization", "Automated Rightsizing"],
    technologies: ["Power BI", "Azure Cost Management", "AWS Cost Explorer", "Cloud Billing"],
    businessBenefits: [{ metric: "35%", label: "Average Savings", description: "Demonstrated across enterprise portfolios." }],
    relatedServices: ["finops-services", "managed-services", "consulting-services", "kubernetes-management"],
  },

  {
    id: "multi-cloud-finops-services",
    slug: "finops-services",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud FinOps Services",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "PieChart",
    shortDescription:
      "An ongoing FinOps practice across Azure, AWS and Google Cloud: FOCUS-normalised cost data, cross-cloud allocation, showback and chargeback, budgets, forecasting and unit economics.",
    slaTier: "Managed FinOps - Monthly Cadence",
    seoTitle: "Multi-Cloud FinOps Services UK | Devopstrio",
    seoDescription:
      "Managed multi-cloud FinOps UK. FOCUS cost data, cross-cloud allocation, showback and chargeback, budgets, forecasts and unit economics for Azure, AWS and GCP.",
    heroHeadline: "Multi-Cloud FinOps: One Cost Language Across Every Cloud",
    heroSubheadline:
      "We build and run a FinOps practice that puts Azure, AWS and Google Cloud spend into one trusted dataset, so finance, engineering and product owners can allocate, forecast and act on cost together.",
    heroCtas: {
      primary: { label: "Request a FinOps Maturity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Practice Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Monthly", label: "FinOps Reporting Cadence", classification: "operational", disclaimer: "Monthly cross-cloud cost, forecast and allocation reporting, with weekly anomaly review where agreed.", approved: true },
      { value: "FOCUS", label: "Open Billing Data Standard", classification: "operational", disclaimer: "Azure, AWS and Google Cloud billing data normalised to the FinOps Open Cost and Usage Specification.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on native provider billing exports and open FOCUS data; no proprietary billing platform required.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all billing accounts, cost datasets and reports.", approved: true },
    ],
    overviewParagraphs: [
      "When spend is split across Azure, AWS and Google Cloud, each provider reports cost in its own schema, with its own discount model, tagging rules and billing calendar. Finance sees three invoices, engineering sees three consoles, and nobody can answer simple questions such as what a product or customer costs to run across all of them.",
      "Devopstrio runs a multi-cloud FinOps practice that closes that gap. Following the FinOps Foundation framework, we normalise billing data from every provider to the FOCUS specification, build a single allocation model and cost dashboards, deliver showback and chargeback, set budgets and forecasts, track unit economics, and lead a recurring FinOps cadence with your stakeholders. Rightsizing, commitment purchasing and egress reduction sit with our Multi-Cloud Cost Optimisation service.",
    ],
    challenges: [
      "Billing data from Azure, AWS and Google Cloud uses different schemas, so totals and trends cannot be compared like for like.",
      "Tags, labels and account structures differ by provider, leaving large amounts of spend unallocated to any team or product.",
      "Forecasts are built per cloud in separate spreadsheets and rarely reconcile with the combined invoice.",
      "Leadership cannot see whether rising cloud cost reflects business growth or inefficiency on a particular platform.",
    ],
    solutionHeading: "One FinOps Practice for Every Cloud",
    solutionDescription:
      "We embed the people, process and data needed for continuous cloud financial management across providers, so cost accountability sits with the teams consuming each cloud and decisions are made on one shared, normalised dataset.",
    differentiatorBullets: [
      "Practice structured on the FinOps Foundation framework: Inform, Optimise and Operate",
      "Billing exports from Azure, AWS and Google Cloud normalised to FOCUS in a single cost dataset you own",
      "One allocation taxonomy mapped to Azure tags, AWS cost allocation tags and Google Cloud labels",
      "Unit economics that relate combined cloud spend to business measures such as cost per customer or transaction",
    ],
    capabilities: [
      {
        number: "01",
        title: "FOCUS Cost Data Foundation",
        description: "Configuring FOCUS-format exports from Azure Cost Management, AWS Data Exports and the Google Cloud billing export to BigQuery, and loading them into a single cost dataset.",
        deliverables: ["Provider billing export configuration", "Unified FOCUS cost dataset in your data platform", "Data quality and completeness checks"],
      },
      {
        number: "02",
        title: "Cross-Cloud Allocation and Showback",
        description: "Defining one tagging and labelling taxonomy, enforcing it per provider and distributing shared and untaggable costs so every pound of spend has an owner.",
        deliverables: ["Cross-cloud allocation taxonomy and policy definitions", "Showback or chargeback model agreed with finance", "Monthly allocation coverage report"],
      },
      {
        number: "03",
        title: "Unified Dashboards, Budgets and Forecasting",
        description: "Building role-based cost views across all clouds, setting budgets by team and product, and maintaining a rolling combined forecast reconciled against actuals.",
        deliverables: ["Role-based multi-cloud cost dashboards", "Budget hierarchy and anomaly alert thresholds", "Rolling 12-month cross-cloud forecast"],
      },
      {
        number: "04",
        title: "Unit Economics and FinOps Governance",
        description: "Defining unit cost metrics that span providers, running the FinOps cadence and tracking practice maturity against the FinOps Foundation capability model.",
        deliverables: ["Unit cost metrics and trend reporting", "FinOps forum terms of reference", "Quarterly FinOps maturity assessment"],
      },
    ],
    inclusions: [
      { title: "Inform", description: "Visibility and allocation across providers.", items: ["FOCUS-normalised billing data for Azure, AWS and Google Cloud", "Allocation coverage tracking by provider", "Showback and chargeback reporting", "Role-based cost dashboards"] },
      { title: "Optimise", description: "Turning insight into decisions.", items: ["Prioritised optimisation backlog for engineering teams", "Commitment coverage and utilisation tracking across providers", "Unit cost trend analysis", "Hand-off to cost optimisation delivery"] },
      { title: "Operate", description: "Running the practice.", items: ["Monthly FinOps review with finance and engineering", "Combined budget and forecast management", "Cost anomaly response", "Quarterly maturity review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "FinOps Maturity Baseline", description: "Assessing billing data, allocation coverage, reporting and forecasting for each provider against the FinOps Foundation capabilities.", outcome: "Multi-cloud FinOps maturity scorecard and practice roadmap." },
      { step: "02", title: "Practice Foundations", description: "Implementing FOCUS exports, the unified cost dataset, allocation taxonomy, budgets, dashboards and the showback or chargeback model.", outcome: "Trusted, allocated cross-cloud cost data for every stakeholder." },
      { step: "03", title: "Continuous FinOps Operations", description: "Running the monthly cadence, managing forecasts and anomalies, and tracking unit economics and maturity.", outcome: "Cost accountability embedded in day-to-day decisions on every cloud." },
    ],
    techGroups: [
      { groupName: "Billing Data Sources", technologies: ["Microsoft Cost Management FOCUS Exports", "AWS Data Exports (FOCUS)", "Google Cloud Billing Export to BigQuery", "FinOps Open Cost and Usage Specification (FOCUS)"] },
      { groupName: "Analytics and Reporting", technologies: ["Power BI", "Looker", "BigQuery", "Microsoft Fabric"] },
      { groupName: "Allocation and Alerts", technologies: ["Azure Policy", "AWS Cost Categories", "Google Cloud Labels", "OpenCost"] },
    ],
    benefits: [
      { metric: "Monthly", label: "Decision Cadence", description: "A regular forum where finance and engineering review spend, forecasts and actions across all clouds.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native billing exports and open FOCUS data you can take to any tool or provider.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Your billing accounts, cost dataset and reports remain under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Consistent chargeback across providers and auditable cost reporting that supports FCA expectations on third-party and outsourcing oversight.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Allocation of combined cloud costs across trusts, research programmes and grants, with one auditable report regardless of provider.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Cost per tenant or transaction calculated across every cloud the platform runs on, protecting gross margin as workloads move.", complianceTags: ["SOC 2 Type II", "FinOps Foundation"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is FinOps different from your Multi-Cloud Cost Optimisation service?", answer: "Cost optimisation delivers direct savings actions such as rightsizing, waste removal, commitment purchasing and egress reduction. FinOps is the ongoing practice around it: normalised cost data, allocation, showback and chargeback, budgets, forecasting, unit economics and the regular cadence that keeps cost decisions with the teams who drive spend." },
      { question: "What is FOCUS and why does it matter for multi-cloud?", answer: "FOCUS is the FinOps Open Cost and Usage Specification, an open billing data standard published by the FinOps Foundation. Azure, AWS and Google Cloud all provide FOCUS-aligned billing data, which lets us combine and compare costs across providers with one schema instead of maintaining custom mappings for each." },
      { question: "How do you allocate costs when each cloud tags resources differently?", answer: "We define one allocation taxonomy, then map it to Azure tags, AWS cost allocation tags and Cost Categories, and Google Cloud labels, enforcing it with each provider's policy tooling. Shared or untaggable costs are distributed using agreed proportions, and allocation coverage is reported monthly." },
      { question: "Do we need a third-party FinOps platform?", answer: "Not usually. We build on native billing exports, FOCUS data and your existing analytics tools such as Power BI, Looker or BigQuery. If you already use a third-party FinOps platform, we can work with it." },
    ],
    businessChallenges: ["Incompatible billing data across providers", "Unallocated multi-cloud spend", "Inaccurate combined forecasts"],
    devopstrioSolution: "Managed multi-cloud FinOps practice delivering FOCUS-normalised cost data, cross-cloud allocation, showback and chargeback, budgets, forecasting and unit economics on a monthly cadence.",
    scopeOfServices: [{ title: "Cost Data and Allocation", description: "FOCUS exports, unified dataset, allocation taxonomy, showback and chargeback." }, { title: "FinOps Operations", description: "Budgets, forecasts, anomalies and monthly reviews across all clouds." }],
    keyCapabilities: ["FOCUS Cost Data", "Cross-Cloud Allocation", "Showback and Chargeback", "Forecasting and Unit Economics"],
    technologies: ["FOCUS", "Microsoft Cost Management", "AWS Data Exports", "Google Cloud Billing", "Power BI"],
    businessBenefits: [{ metric: "Monthly", label: "FinOps Cadence", description: "Regular, data-led cost decisions shared by finance and engineering across every cloud." }],
    relatedServices: ["cost-optimization", "governance", "strategy", "managed-services"],
  },

  {
    id: "multi-cloud-kubernetes-management",
    slug: "kubernetes-management",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Kubernetes",
    category: "devops",
    badge: "Cloud-Native Practice",
    iconName: "Boxes",
    shortDescription:
      "Unified management of production Kubernetes clusters across AKS, EKS, and GKE, multi-cluster GitOps deployment with ArgoCD, and 24/7 container SRE.",
    slaTier: "Cloud-Native - P1 < 15 min",
    seoTitle: "Multi-Cloud Kubernetes Management | Devopstrio",
    seoDescription:
      "Production multi-cloud Kubernetes operations across AKS, EKS, and GKE. Unified cluster governance, policy enforcement, service mesh, and 24/7 SRE pods.",
    heroHeadline: "Multi-Cloud Kubernetes Operations",
    heroSubheadline:
      "Operate production Kubernetes clusters across AKS, EKS, and GKE with unified GitOps release automation, standardized security policies, and 24/7 container SRE reliability.",
    heroCtas: {
      primary: { label: "Request Multi-Cluster K8s Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule Kubernetes Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "Unified GitOps", label: "Multi-Cluster Deployments", classification: "operational", disclaimer: "Deploy identical manifests across AKS, EKS, and GKE via ArgoCD.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment across all managed Kubernetes clusters.", approved: true },
    ],
    overviewParagraphs: [
      "Deploying Kubernetes across multiple cloud providers enables exceptional application resilience and geographic flexibility. However, managing divergent Kubernetes versions, differing ingress controllers, and vendor-specific storage classes creates operational friction.",
      "Devopstrio manages multi-cloud Kubernetes estates as a unified container platform. We administer production clusters across Azure Kubernetes Service (AKS), Amazon EKS, and Google Kubernetes Engine (GKE), deploy centralized GitOps pipelines with ArgoCD, enforce universal security policies, and ensure 24/7 SRE reliability.",
    ],
    challenges: [
      "Operating separate deployment pipelines for AKS, EKS, and GKE clusters.",
      "Inconsistent security policy enforcement across clusters in different cloud providers.",
      "Quarterly Kubernetes minor version upgrades creating maintenance overhead across multiple clouds.",
    ],
    solutionHeading: "Unified Multi-Cluster SRE",
    solutionDescription:
      "We provide end-to-end administration of your Kubernetes clusters across Azure, AWS, and GCP, giving developers a single, consistent platform to deploy software.",
    differentiatorBullets: [
      "Centralized GitOps deployment using ArgoCD pushing synchronized releases across clouds",
      "Unified Kubernetes policy governance using Kyverno or OPA Gatekeeper across all clusters",
      "Zero-downtime rolling cluster version upgrades orchestrated by certified Kubernetes engineers",
    ],
    capabilities: [
      { number: "01", title: "Multi-Cluster GitOps & Release Automation", description: "Configuring ArgoCD or Flux to deploy applications uniformly across AKS, EKS, and GKE from a single Git repository.", deliverables: ["ArgoCD multi-cluster architecture", "Automated canary/blue-green releases", "Environment synchronization"] },
      { number: "02", title: "Cross-Cloud Cluster Lifecycle & Upgrades", description: "Automated testing and rolling execution of quarterly Kubernetes minor version upgrades across all providers.", deliverables: ["Pre-upgrade API deprecation audits", "Node cordon/drain validation", "Automated cluster rollback capabilities"] },
      { number: "03", title: "Universal Policy & Security Enforcement", description: "Deploying OPA Gatekeeper or Kyverno to enforce pod security standards and resource limits consistently.", deliverables: ["Policy-as-code guardrail repository", "Container vulnerability scanning", "RBAC role standardization"] },
    ],
    inclusions: [
      { title: "Managed Kubernetes Scope", description: "End-to-end multi-cloud container operations.", items: ["24/7 cluster monitoring & alerting", "Node OS security patch management", "Cross-cloud backup & restore via Velero", "Monthly capacity & cost optimization"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cluster Fleet Audit", description: "Assessing configurations, API deprecations, and ingress topologies across all clouds.", outcome: "Multi-Cluster Kubernetes Health Report." },
      { step: "02", title: "Platform Standardization", description: "Implementing ArgoCD GitOps, universal policy engines, and standardized ingress.", outcome: "Unified multi-cloud container foundation." },
      { step: "03", title: "Continuous 24/7 SRE", description: "Real-time cluster telemetry monitoring, automated patching, and incident resolution.", outcome: "99.99% multi-cloud container availability." },
    ],
    techGroups: [
      { groupName: "Kubernetes Engines", technologies: ["Azure Kubernetes Service (AKS)", "Amazon EKS", "Google Kubernetes Engine (GKE)"] },
      { groupName: "GitOps & Ingress", technologies: ["ArgoCD", "Flux", "NGINX Ingress", "cert-manager", "Istio"] },
      { groupName: "Governance & Backup", technologies: ["OPA Gatekeeper", "Kyverno", "Velero", "Prometheus"] },
    ],
    benefits: [
      { metric: "Zero", label: "Upgrade Downtime", description: "Rolling maintenance cycles with health verification.", classification: "operational" },
      { metric: "100%", label: "Deployment Consistency", description: "Identical software releases across all clouds.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "High-scale microservices platforms requiring continuous uptime across multiple hyperscalers.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does GitOps simplify multi-cloud Kubernetes management?", answer: "GitOps stores all application and infrastructure configurations in Git as the single source of truth. ArgoCD continuously reconciles the live state of your AKS, EKS, and GKE clusters against Git, ensuring consistency and enabling automated rollbacks." },
    ],
    businessChallenges: ["Multi-cluster sprawl", "Inconsistent release pipelines", "Version deprecation overhead"],
    devopstrioSolution: "Managed multi-cloud Kubernetes operations delivering unified GitOps and zero-downtime upgrades.",
    scopeOfServices: [{ title: "Multi-Cluster Lifecycle", description: "GitOps deployment and automated upgrades." }],
    keyCapabilities: ["ArgoCD GitOps", "Zero-Downtime Upgrades", "Universal Policies", "Velero Disaster Recovery"],
    technologies: ["AKS", "EKS", "GKE", "ArgoCD", "Velero"],
    businessBenefits: [{ metric: "100%", label: "Consistency", description: "Unified deployment pipeline." }],
    relatedServices: ["platform-engineering", "devops-management", "managed-services", "security-management"],
  },

  {
    id: "multi-cloud-platform-engineering",
    slug: "platform-engineering",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Platform Engineering",
    category: "devops",
    badge: "Platform Engineering Practice",
    iconName: "Layers",
    shortDescription:
      "Design, build and run an internal developer platform that spans Azure, AWS and Google Cloud, with golden paths, a Backstage portal and self-service environments.",
    slaTier: "Managed Platform - P1 < 15 min",
    seoTitle: "Multi-Cloud Platform Engineering UK | IDP | Devopstrio",
    seoDescription:
      "Multi-cloud platform engineering UK. Internal developer platforms with Backstage, golden paths, reusable Terraform and OpenTofu modules and Crossplane.",
    heroHeadline: "Multi-Cloud Platform Engineering: One Paved Road on Every Cloud",
    heroSubheadline:
      "We build and operate an internal developer platform that gives your teams the same self-service experience on Azure, AWS and Google Cloud, with governance built into every golden path.",
    heroCtas: {
      primary: { label: "Request a Platform Maturity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a Platform Engineering Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Self-Service", label: "Environment Provisioning", classification: "operational", disclaimer: "Developers request approved environments and resources through the portal or API without raising tickets.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual response for platform components under managed operations.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on open-source tooling such as Backstage, OpenTofu and Crossplane; all code is held in your repositories.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client owns all cloud accounts, platform code, templates and modules.", approved: true },
    ],
    overviewParagraphs: [
      "Teams working across several clouds often end up with a different way of doing everything: separate pipelines, hand-written infrastructure code per provider and long ticket queues for new environments. Developers spend time on cloud plumbing instead of product work, and security and cost standards are applied inconsistently.",
      "Devopstrio treats the platform as a product. We design and build an internal developer platform that sits above Azure, AWS and Google Cloud: a Backstage portal, golden path templates, reusable Terraform and OpenTofu modules for each provider, Crossplane compositions for self-service resources, and policy guardrails built in. Day-to-day operation of AKS, EKS and GKE clusters sits with our Multi-Cloud Kubernetes service; this service focuses on the developer-facing platform built on top.",
    ],
    challenges: [
      "New services take weeks to reach production because each team assembles infrastructure, pipelines and access for each cloud by hand.",
      "Infrastructure code is copied and modified per team and per provider, so security and tagging standards drift.",
      "Developers depend on a central operations team for every environment request, creating ticket queues and workarounds.",
      "There is no single place to discover services, owners, documentation and the approved way to build on each cloud.",
    ],
    solutionHeading: "Platform as a Product Across Clouds",
    solutionDescription:
      "We build a developer platform with a clear product owner, roadmap and feedback loop, offering paved roads on each cloud so teams move faster while standards for security, cost and reliability are applied by default.",
    differentiatorBullets: [
      "Backstage developer portal with software catalogue, TechDocs and scaffolder templates",
      "Versioned Terraform and OpenTofu module library with equivalent building blocks for Azure, AWS and Google Cloud",
      "Crossplane compositions exposing approved cloud resources as self-service Kubernetes APIs",
      "Platform run as a product, with user research, a published roadmap and developer experience measures",
    ],
    capabilities: [
      {
        number: "01",
        title: "Developer Portal and Software Catalogue",
        description: "Deploying and configuring Backstage as the front door to the platform, with service ownership, documentation and templates in one place.",
        deliverables: ["Backstage portal with SSO integration", "Software catalogue populated with services and owners", "TechDocs and plugin configuration"],
      },
      {
        number: "02",
        title: "Golden Paths and Templates",
        description: "Creating opinionated templates for common workloads that generate repository, pipeline, infrastructure and observability set-up for the chosen cloud.",
        deliverables: ["Golden path templates for priority workload types", "CI/CD pipeline templates per provider", "Built-in security, tagging and logging defaults"],
      },
      {
        number: "03",
        title: "Reusable Infrastructure Modules",
        description: "Building a tested, versioned module library in Terraform and OpenTofu, and Crossplane compositions that let teams request approved resources on any cloud.",
        deliverables: ["Module library for Azure, AWS and Google Cloud", "Crossplane compositions and claims", "Automated module testing and release process"],
      },
      {
        number: "04",
        title: "Self-Service Environments and Guardrails",
        description: "Enabling on-demand creation and teardown of environments, with policy-as-code checks, cost tagging and access controls applied automatically.",
        deliverables: ["Ephemeral and long-lived environment workflows", "Policy-as-code guardrails with OPA or Kyverno", "Platform adoption and developer experience metrics"],
      },
    ],
    inclusions: [
      { title: "Platform Build", description: "The foundations of your internal developer platform.", items: ["Platform reference architecture across providers", "Backstage portal and software catalogue", "Initial golden path templates", "Terraform, OpenTofu and Crossplane module library"] },
      { title: "Platform Operations", description: "Running the platform as a managed service.", items: ["Portal, template and module maintenance", "Module upgrades as provider APIs change", "Platform incident response under SLA", "Security patching of platform components"] },
      { title: "Platform Product Management", description: "Keeping the platform aligned with developer needs.", items: ["Developer feedback and user research", "Published platform roadmap", "Adoption and lead-time reporting", "Quarterly platform review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Platform Discovery", description: "Interviewing development teams, mapping current delivery workflows on each cloud and identifying the highest-value golden paths.", outcome: "Platform vision, reference architecture and prioritised roadmap." },
      { step: "02", title: "Minimum Viable Platform", description: "Delivering the portal, first golden paths, core module library and self-service environments for pilot teams.", outcome: "Working paved road adopted by pilot teams." },
      { step: "03", title: "Scale and Operate", description: "Onboarding further teams, adding templates and providers, and running the platform under managed operations.", outcome: "Self-service platform in use across the organisation." },
    ],
    techGroups: [
      { groupName: "Developer Portal", technologies: ["Backstage", "Backstage Software Templates", "TechDocs", "Port"] },
      { groupName: "Infrastructure as Code", technologies: ["Terraform", "OpenTofu", "Crossplane", "Terragrunt"] },
      { groupName: "Delivery and Guardrails", technologies: ["GitHub Actions", "Argo CD", "Open Policy Agent", "Kyverno"] },
    ],
    benefits: [
      { metric: "Self-Service", label: "Developer Autonomy", description: "Teams provision approved environments and resources on any cloud without waiting on tickets.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open-source platform tooling with all code held in your own repositories.", classification: "operational" },
      { metric: "100%", label: "Platform Ownership", description: "You own the portal, templates, modules and every cloud account they deploy to.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Golden paths that build operational resilience, logging and access controls into every new service, supporting FCA and PRA expectations.", complianceTags: ["FCA", "DORA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Self-service research and clinical environments with data protection controls applied by default on each cloud.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Faster onboarding and consistent delivery for product teams deploying to whichever cloud each customer or region requires.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is platform engineering different from your Multi-Cloud Kubernetes service?", answer: "Our Multi-Cloud Kubernetes service operates the AKS, EKS and GKE clusters themselves: upgrades, GitOps, policy and 24/7 reliability. Platform engineering builds the developer-facing layer on top, including the portal, golden path templates, infrastructure modules and self-service workflows that teams use to ship software." },
      { question: "Do we have to use Backstage?", answer: "Backstage is our default because it is open source, widely adopted and extensible. If you already use another portal, such as Port, or prefer a lighter approach, we can build golden paths and self-service around that instead." },
      { question: "Should we use Terraform, OpenTofu or Crossplane?", answer: "They solve different problems and often work together. Terraform or OpenTofu suit foundational infrastructure managed through pipelines, while Crossplane exposes approved resources as Kubernetes APIs for self-service. We recommend the mix that fits your teams and existing code." },
      { question: "Can the platform hide all differences between clouds?", answer: "No, and we do not try to. We standardise the developer experience, guardrails and workflows, while modules still use each provider's native services where they offer clear benefits. The aim is consistency in how teams work, not a lowest-common-denominator abstraction." },
    ],
    businessChallenges: ["Slow path to production", "Inconsistent infrastructure code across clouds", "Ticket-driven environment provisioning"],
    devopstrioSolution: "Managed multi-cloud platform engineering delivering a Backstage portal, golden paths, reusable Terraform, OpenTofu and Crossplane modules, and self-service environments run as a product.",
    scopeOfServices: [{ title: "Platform Build", description: "Portal, golden paths, module library and self-service workflows." }, { title: "Platform Operations", description: "Maintenance, upgrades, incident response and product management." }],
    keyCapabilities: ["Backstage Developer Portal", "Golden Path Templates", "Terraform and OpenTofu Modules", "Crossplane Self-Service"],
    technologies: ["Backstage", "Terraform", "OpenTofu", "Crossplane", "Argo CD"],
    businessBenefits: [{ metric: "Self-Service", label: "Developer Autonomy", description: "Approved environments on any cloud without ticket queues." }],
    relatedServices: ["kubernetes-management", "architecture", "governance", "observability"],
  },

  {
    id: "multi-cloud-monitoring-observability",
    slug: "monitoring-observability",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Monitoring",
    category: "devops",
    badge: "SRE Practice",
    iconName: "Activity",
    shortDescription:
      "Enterprise observability across Azure, AWS, and Google Cloud, OpenTelemetry standardization, Datadog/Prometheus consolidation, SLO tracking, and 24/7 SRE response.",
    slaTier: "Enterprise Observability - P1 < 15 min",
    seoTitle: "Multi-Cloud Monitoring Services UK | Devopstrio",
    seoDescription:
      "Enterprise multi-cloud monitoring & observability services UK. Datadog, OpenTelemetry, Prometheus & Grafana consolidation with guaranteed 24/7 SRE SLAs.",
    heroHeadline: "Multi-Cloud Monitoring Services",
    heroSubheadline:
      "Consolidate telemetry across Azure, AWS, and GCP with OpenTelemetry standardization, centralized Datadog dashboards, SLO error budgeting, and 24/7 SRE incident response.",
    heroCtas: {
      primary: { label: "Request Observability Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule SRE Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "Single Pane", label: "End-to-End Visibility", classification: "operational", disclaimer: "Unified telemetry tracing across all cloud providers and microservices.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "24/7 follow-the-sun SRE team monitoring production alerts.", approved: true },
    ],
    overviewParagraphs: [
      "In a distributed multi-cloud architecture, diagnosing application performance bottlenecks and tracing distributed transactions is impossible when relying on isolated provider monitoring tools (Azure Monitor, CloudWatch, GCP Monitoring). Alert fatigue and blind spots cause prolonged outages.",
      "Devopstrio establishes enterprise-grade multi-cloud observability. We standardize telemetry collection using vendor-neutral OpenTelemetry agents, consolidate metrics, logs, and distributed traces into a centralized platform (such as Datadog or Prometheus/Grafana), implement Service Level Objectives (SLOs), and provide 24/7 incident response.",
    ],
    challenges: [
      "Engineers switching between three different cloud consoles to troubleshoot a single user transaction failure.",
      "High alert noise and duplicate notifications obscuring real customer-impacting production incidents.",
      "Lack of end-to-end distributed tracing across microservices hosted in different cloud providers.",
    ],
    solutionHeading: "Unified Multi-Cloud Observability",
    solutionDescription:
      "We provide centralized telemetry ingestion, automated anomaly detection, and contractual 24/7 SRE incident response across your entire multi-cloud estate.",
    differentiatorBullets: [
      "Vendor-neutral OpenTelemetry instrumentation preventing proprietary APM lock-in",
      "Consolidated Datadog or Prometheus/Grafana dashboards providing real-time system health",
      "SLO/SLI error budgeting aligning engineering priorities with actual user experience",
    ],
    capabilities: [
      { number: "01", title: "OpenTelemetry Standardization & Ingestion", description: "Deploying OpenTelemetry collectors across Azure, AWS, and GCP to gather metrics, logs, and traces universally.", deliverables: ["OpenTelemetry collector architecture", "Standardized logging formats", "Trace context propagation"] },
      { number: "02", title: "Consolidated APM & Real-Time Dashboards", description: "Configuring unified dashboards in Datadog or Grafana visualizing infrastructure health, latency, and throughput.", deliverables: ["Executive service health dashboards", "Cross-cloud metric correlation", "Synthetics and real-user monitoring (RUM)"] },
      { number: "03", title: "SLO Engineering & 24/7 Incident Triage", description: "Defining Service Level Indicators (SLIs) and error budgets, backed by our 24/7 SRE incident response.", deliverables: ["SLO definition documentation", "Error budget alerting rules", "Blameless post-mortem analysis"] },
    ],
    inclusions: [
      { title: "Observability Deliverables", description: "Complete monitoring coverage.", items: ["24/7 SRE metric and alert monitoring", "Monthly SLO error budget reporting", "APM trace optimization workshops", "Quarterly monitoring health reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Observability Audit", description: "Auditing existing monitoring tools, alert fatigue, and tracing gaps.", outcome: "Observability Maturity Report." },
      { step: "02", title: "Standardization & Ingestion", description: "Deploying OpenTelemetry and configuring centralized dashboards and alert deduplication.", outcome: "Single pane of glass observability." },
      { step: "03", title: "Continuous 24/7 SRE", description: "Real-time alert triage, automated incident response, and continuous tuning.", outcome: "99.99% system availability." },
    ],
    techGroups: [
      { groupName: "Observability Platforms", technologies: ["Datadog", "Prometheus", "Grafana", "OpenTelemetry", "Dynatrace"] },
      { groupName: "Cloud Monitoring", technologies: ["Azure Monitor", "Amazon CloudWatch", "Google Cloud Monitoring"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Triage SLA", description: "Immediate senior engineer response to critical alerts.", classification: "contractual" },
      { metric: "70%", label: "Less Alert Noise", description: "Intelligent correlation and threshold deduplication.", classification: "representative" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "High-scale platforms requiring sub-second distributed transaction observability.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Why is OpenTelemetry preferred over vendor-specific monitoring agents?", answer: "OpenTelemetry is a CNCF open-source standard. Instrumenting your applications with OpenTelemetry decouples your code from any single monitoring vendor, allowing you to stream telemetry to Datadog, Grafana, or cloud-native tools without changing your application code." },
    ],
    businessChallenges: ["Monitoring silos", "Alert fatigue", "Prolonged mean time to resolution (MTTR)"],
    devopstrioSolution: "Enterprise multi-cloud observability consolidating OpenTelemetry, Datadog, and 24/7 SRE response.",
    scopeOfServices: [{ title: "Observability Management", description: "Unified telemetry and 24/7 incident response." }],
    keyCapabilities: ["OpenTelemetry", "Datadog / Grafana", "SLO Error Budgeting", "24/7 Incident Response"],
    technologies: ["OpenTelemetry", "Datadog", "Prometheus", "Grafana"],
    businessBenefits: [{ metric: "< 15m", label: "Triage SLA", description: "Rapid incident resolution." }],
    relatedServices: ["observability", "managed-services", "kubernetes-management", "security-management"],
  },

  {
    id: "multi-cloud-observability",
    slug: "observability",
    providerId: "multi-cloud",
    providerSlug: "multi-cloud",
    providerName: "Multi-Cloud",
    title: "Multi-Cloud Observability",
    category: "infrastructure",
    badge: "SRE Practice",
    iconName: "ScanSearch",
    shortDescription:
      "OpenTelemetry instrumentation, distributed tracing across clouds, SLOs and error budgets, and correlated logs, metrics and traces for services spanning Azure, AWS and Google Cloud.",
    slaTier: "Managed Observability - P1 < 15 min",
    seoTitle: "Multi-Cloud Observability Services UK | Devopstrio",
    seoDescription:
      "Multi-cloud observability UK. OpenTelemetry, distributed tracing, SLOs, error budgets and correlated telemetry in Grafana, Datadog, Dynatrace or New Relic.",
    heroHeadline: "Multi-Cloud Observability: Follow Every Request Across Every Cloud",
    heroSubheadline:
      "We instrument your services with OpenTelemetry, trace requests end to end across Azure, AWS and Google Cloud, and define SLOs so engineers can find the cause of a problem, not just the symptom.",
    heroCtas: {
      primary: { label: "Request an Observability Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an SRE Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "End-to-End", label: "Cross-Cloud Tracing", classification: "operational", disclaimer: "Trace context propagated across services hosted on Azure, AWS and Google Cloud where instrumented.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual response for managed observability platforms and SLO breach alerts.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "OpenTelemetry instrumentation lets you change observability backends without re-instrumenting code.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client owns all telemetry data, observability accounts, dashboards and SLO definitions.", approved: true },
    ],
    overviewParagraphs: [
      "Monitoring tells you that something is wrong. Observability helps you understand why. When one user request passes through an API gateway on AWS, a service on Azure and a data store on Google Cloud, provider dashboards each show part of the picture, and engineers lose time joining the pieces together during an incident.",
      "Devopstrio builds observability that follows the request rather than the provider. We instrument applications with OpenTelemetry, propagate trace context across clouds, correlate logs, metrics and traces in a single backend such as Grafana, Datadog, Dynatrace or New Relic, and define service level objectives with error budgets that reflect user experience. Infrastructure alerting, uptime checks and 24/7 alert response sit with our Multi-Cloud Monitoring service.",
    ],
    challenges: [
      "Traces stop at cloud boundaries, so engineers cannot see where time is spent in a request that crosses providers.",
      "Logs, metrics and traces sit in different tools with no shared identifiers, making correlation slow and manual.",
      "Applications use a mix of proprietary agents, making it costly to change observability vendor.",
      "Reliability targets are informal, so teams cannot agree when to prioritise reliability work over new features.",
    ],
    solutionHeading: "Understand Behaviour, Not Just Uptime",
    solutionDescription:
      "We combine open instrumentation standards, cross-cloud tracing and SLO engineering so your teams can explain how services behave, find root causes quickly and make reliability decisions on agreed data.",
    differentiatorBullets: [
      "OpenTelemetry SDKs and Collectors as the single instrumentation standard across all clouds",
      "W3C Trace Context propagation so traces continue across provider and service boundaries",
      "Logs, metrics and traces linked by shared trace and resource attributes for one-click correlation",
      "SLOs and error budgets defined with product owners and reviewed on a regular cadence",
    ],
    capabilities: [
      {
        number: "01",
        title: "OpenTelemetry Instrumentation",
        description: "Instrumenting services with OpenTelemetry SDKs and auto-instrumentation, and deploying Collectors on each cloud to process and route telemetry.",
        deliverables: ["Instrumentation standards and semantic conventions guide", "OpenTelemetry Collector deployment per cloud", "Migration plan from proprietary agents"],
      },
      {
        number: "02",
        title: "Distributed Tracing Across Clouds",
        description: "Propagating trace context through gateways, queues and services on Azure, AWS and Google Cloud, with sampling tuned for cost and diagnostic value.",
        deliverables: ["End-to-end trace coverage for critical user journeys", "Tail-based sampling configuration", "Service dependency maps"],
      },
      {
        number: "03",
        title: "Telemetry Correlation and Analysis",
        description: "Linking logs, metrics and traces through shared attributes and exemplars so engineers move from a symptom to the responsible span and log line.",
        deliverables: ["Correlated log, metric and trace views", "Structured logging standards", "Investigation dashboards for each critical service"],
      },
      {
        number: "04",
        title: "SLOs and Error Budgets",
        description: "Defining service level indicators and objectives with product owners, implementing burn-rate alerting and reporting error budget consumption.",
        deliverables: ["SLO catalogue for critical services", "Multi-window burn-rate alert rules", "Monthly error budget report"],
      },
    ],
    inclusions: [
      { title: "Instrumentation", description: "Consistent telemetry from every service.", items: ["OpenTelemetry SDK and auto-instrumentation roll-out", "Collector pipelines on Azure, AWS and Google Cloud", "Semantic conventions and resource attributes", "Telemetry volume and cost controls"] },
      { title: "Analysis", description: "Turning telemetry into understanding.", items: ["Cross-cloud distributed tracing", "Log, metric and trace correlation", "Service dependency mapping", "Root-cause investigation support"] },
      { title: "Reliability", description: "Agreed targets that guide engineering priorities.", items: ["SLO and SLI definition workshops", "Burn-rate alerting", "Monthly error budget reviews", "Post-incident review support"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Observability Baseline", description: "Assessing current instrumentation, tracing coverage, tooling and reliability targets for critical user journeys across clouds.", outcome: "Observability maturity report and prioritised instrumentation plan." },
      { step: "02", title: "Instrument and Correlate", description: "Rolling out OpenTelemetry, deploying Collectors, enabling cross-cloud tracing and linking logs, metrics and traces in the chosen backend.", outcome: "End-to-end visibility of critical journeys across providers." },
      { step: "03", title: "SLO-Driven Operations", description: "Defining SLOs and error budgets, running regular reliability reviews and extending instrumentation to further services.", outcome: "Reliability decisions made on agreed, user-focused data." },
    ],
    techGroups: [
      { groupName: "Instrumentation", technologies: ["OpenTelemetry SDKs", "OpenTelemetry Collector", "W3C Trace Context", "eBPF auto-instrumentation"] },
      { groupName: "Observability Backends", technologies: ["Grafana (Tempo, Loki, Mimir)", "Datadog", "Dynatrace", "New Relic"] },
      { groupName: "Cloud-Native Telemetry", technologies: ["Azure Monitor Application Insights", "AWS X-Ray", "Google Cloud Trace", "Prometheus"] },
    ],
    benefits: [
      { metric: "End-to-End", label: "Request Visibility", description: "Follow a single request across Azure, AWS and Google Cloud in one trace.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "OpenTelemetry lets you switch or combine backends without changing application code.", classification: "operational" },
      { metric: "Monthly", label: "Error Budget Review", description: "Regular review of SLO performance to balance reliability and feature work.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Traceable payment and transaction journeys across providers, supporting operational resilience testing and impact tolerance reporting.", complianceTags: ["FCA", "DORA", "PRA SS1/21"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Visibility of clinical and patient-facing service performance, with telemetry pipelines that filter personal data before it leaves each cloud.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "SLOs tied to customer-facing journeys and tenant-level tracing for platforms running across more than one cloud.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is observability different from your Multi-Cloud Monitoring service?", answer: "Monitoring focuses on known conditions: infrastructure health, uptime checks, alert thresholds and 24/7 alert response. Observability focuses on understanding behaviour you did not predict, using OpenTelemetry instrumentation, distributed tracing, correlated telemetry and SLOs to find root causes. Many clients use both." },
      { question: "Which observability backend do you recommend?", answer: "It depends on your existing tooling, budget and team skills. We work with Grafana (Tempo, Loki and Mimir), Datadog, Dynatrace and New Relic. Because we instrument with OpenTelemetry, the choice of backend can change later without re-instrumenting your applications." },
      { question: "How do traces continue across different clouds?", answer: "OpenTelemetry propagates trace context using the W3C Trace Context standard in request headers and message metadata. As long as each service is instrumented and gateways pass the headers through, a single trace spans services on Azure, AWS and Google Cloud." },
      { question: "How do you control telemetry costs?", answer: "We use Collector processing to filter, sample and aggregate data before it is sent to the backend, apply tail-based sampling to keep the traces that matter, and set retention by data type. Telemetry volume is reviewed regularly alongside the value it provides." },
    ],
    businessChallenges: ["Traces broken at cloud boundaries", "Uncorrelated logs, metrics and traces", "No agreed reliability targets"],
    devopstrioSolution: "Multi-cloud observability delivering OpenTelemetry instrumentation, cross-cloud distributed tracing, correlated telemetry and SLO engineering with error budgets.",
    scopeOfServices: [{ title: "Instrumentation and Tracing", description: "OpenTelemetry roll-out, Collectors and end-to-end cross-cloud traces." }, { title: "SLO Engineering", description: "SLIs, SLOs, burn-rate alerting and error budget reviews." }],
    keyCapabilities: ["OpenTelemetry Instrumentation", "Cross-Cloud Distributed Tracing", "Telemetry Correlation", "SLOs and Error Budgets"],
    technologies: ["OpenTelemetry", "Grafana", "Datadog", "Dynatrace", "New Relic"],
    businessBenefits: [{ metric: "End-to-End", label: "Request Visibility", description: "One trace for every request across all clouds." }],
    relatedServices: ["monitoring-observability", "platform-engineering", "kubernetes-management", "managed-services"],
  },
];
