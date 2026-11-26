import { CloudServiceItem } from "./types";

export const awsServices: CloudServiceItem[] = [
  {
    id: "aws-managed-services",
    slug: "managed-services",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Managed Services",
    category: "cloud",
    badge: "AWS Certified Operations",
    iconName: "Cloud",
    shortDescription:
      "Enterprise 24/7 Amazon Web Services infrastructure management, EC2 fleet operations, multi-AZ resilience, automated CloudWatch monitoring, and contractual financial SLAs.",
    slaTier: "Enterprise Cloud - P1 < 15 min",
    seoTitle: "AWS Managed Services Provider UK | 24/7 AWS MSP | Devopstrio",
    seoDescription:
      "Certified AWS managed service provider UK. 24/7 AWS cloud infrastructure monitoring, EC2 fleet management, automated patching, cost control, and SLA.",
    heroHeadline: "Enterprise Amazon Web Services (AWS) Managed Operations",
    heroSubheadline:
      "Certified 24/7 AWS infrastructure management, high-availability architecture, and continuous platform stewardship delivered by principal AWS engineers.",
    heroCtas: {
      primary: { label: "Request Free AWS Infrastructure Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule AWS Architecture Discovery", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for production infrastructure outages.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Measured across managed multi-AZ AWS enterprise VPCs.", approved: true },
      { value: "24/7/365", label: "Certified AWS SysOps", classification: "operational", disclaimer: "Follow-the-sun monitoring across London, US, and India SOC hubs.", approved: true },
      { value: "100%", label: "Direct Client Ownership", classification: "operational", disclaimer: "Client retains direct AWS account ownership and enterprise discounts.", approved: true },
    ],
    overviewParagraphs: [
      "Amazon Web Services powers modern digital businesses with unparalleled scalability and service breadth. However, operating an enterprise AWS estate requires round-the-clock SysOps vigilance—from managing EC2 auto-scaling groups and VPC route tables to monitoring CloudWatch alarms and executing security patch baselines.",
      "Devopstrio acts as your dedicated AWS operations team. We build and maintain Well-Architected VPC environments, automate infrastructure with Terraform and CloudFormation, safeguard accounts with AWS Security Hub and GuardDuty, and resolve incidents with guaranteed sub-15-minute response times.",
    ],
    challenges: [
      "Unplanned EC2 outages, EBS capacity bottlenecks, and delayed incident escalation.",
      "Fragmented multi-account management lacking AWS Organizations and Control Tower guardrails.",
      "Inconsistent OS patch cycles exposing Linux and Windows instances to critical CVEs.",
      "Rapidly accumulating AWS spend from unattached EBS volumes, idle NAT gateways, and unoptimized instances.",
    ],
    solutionHeading: "Certified AWS Stewardship",
    solutionDescription:
      "We provide end-to-end administration of your AWS cloud environment using Infrastructure as Code, AWS Systems Manager, and multi-region observability platforms.",
    differentiatorBullets: [
      "Zero billing markups—you retain direct billing relationships and all enterprise discounts with AWS",
      "Automated patch management using AWS Systems Manager Patch Manager with rollback verification",
      "Contractual under 15-minute response time for critical production outages",
      "Full alignment with the 6 pillars of the AWS Well-Architected Framework",
    ],
    capabilities: [
      {
        number: "01",
        title: "24/7 AWS CloudWatch Monitoring & Rapid Triage",
        description: "Continuous telemetry tracking across Amazon CloudWatch, CloudTrail, and OpenTelemetry with immediate senior engineer response.",
        deliverables: ["Custom CloudWatch metric alarms", "Automated EventBridge remediation", "24/7 critical incident response"],
      },
      {
        number: "02",
        title: "EC2 Fleet & Systems Manager Patching",
        description: "Automated patch baselines, maintenance windows, and AMI lifecycle management across Windows and Linux fleets via AWS Systems Manager.",
        deliverables: ["Automated Systems Manager patch baselines", "Pre- and post-patch reboot testing", "Zero-day vulnerability remediation"],
      },
      {
        number: "03",
        title: "VPC Networking & Traffic Routing",
        description: "Management of Amazon VPCs, Transit Gateways, Route 53, Application Load Balancers, and AWS Direct Connect links.",
        deliverables: ["Multi-AZ transit gateway peering", "Security group & NACL rule optimization", "Direct Connect and VPN tunnel management"],
      },
      {
        number: "04",
        title: "AWS Organizations & Control Tower Governance",
        description: "Establishing multi-account governance, Service Control Policies (SCPs), and automated account vending machines.",
        deliverables: ["AWS Control Tower guardrails", "Organizational SCP enforcement", "Centralized CloudTrail log consolidation"],
      },
    ],
    inclusions: [
      { title: "Compute & Storage", description: "Operations of core AWS resources.", items: ["Amazon EC2 fleet management", "EBS volume lifecycle & IOPS tuning", "S3 lifecycle policies and replication", "Auto Scaling Group configuration"] },
      { title: "Networking & Security", description: "Perimeter and traffic management.", items: ["VPC & Route 53 administration", "ALB / NLB SSL certificate rotation", "Security Group microsegmentation", "AWS WAF rule tuning"] },
      { title: "Operational Continuity", description: "Backups and health governance.", items: ["AWS Backup cross-region policies", "Disaster recovery readiness audits", "Monthly executive operational reporting", "Quarterly Well-Architected reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Account Discovery & Security Baseline", description: "Reviewing existing AWS accounts, IAM roles, and infrastructure topologies.", outcome: "AWS Architecture & Security Scorecard." },
      { step: "02", title: "Landing Zone Standardization", description: "Implementing AWS Control Tower, transit gateways, and centralized logging.", outcome: "Secure, Well-Architected AWS foundation." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Real-time CloudWatch telemetry monitoring, patching, and capacity management.", outcome: "99.99% infrastructure availability and guaranteed SLAs." },
    ],
    techGroups: [
      { groupName: "Compute & Storage", technologies: ["Amazon EC2", "Amazon S3", "Amazon EBS", "AWS Lambda", "Auto Scaling"] },
      { groupName: "Networking", technologies: ["Amazon VPC", "AWS Transit Gateway", "Application Load Balancer", "Amazon Route 53", "Direct Connect"] },
      { groupName: "Management & Tools", technologies: ["AWS Systems Manager", "Amazon CloudWatch", "AWS CloudTrail", "Terraform", "CloudFormation"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Multi-AZ architectures and automated failover.", classification: "contractual" },
      { metric: "< 15 min", label: "P1 Incident SLA", description: "Direct access to senior AWS certified engineers.", classification: "contractual" },
      { metric: "Zero", label: "Account Lock-in", description: "You maintain full direct root ownership of your AWS accounts.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services & Fintech", description: "High-security AWS environments compliant with FCA and PCI-DSS.", complianceTags: ["FCA", "PCI-DSS", "ISO 27001"], iconType: "finance" },
      { name: "Technology & SaaS", description: "Scalable, high-throughput cloud-native architectures with automated CI/CD.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
      { name: "Retail & E-commerce", description: "Elastic auto-scaling infrastructure ensuring zero downtime during sales surges.", complianceTags: ["PCI-DSS", "Cyber Essentials Plus"], iconType: "legal" },
    ],
    faqs: [
      { question: "How does Devopstrio connect to our AWS environment?", answer: "We connect using cross-account AWS IAM roles with least-privilege permissions and external IDs, backed by MFA and conditional session policies. You maintain full CloudTrail audit visibility." },
      { question: "Can you assist with multi-region AWS architectures for disaster recovery?", answer: "Yes. We design and manage multi-region architectures utilizing Amazon Route 53 latency routing, cross-region S3 replication, and DynamoDB Global Tables." },
    ],
    businessChallenges: ["Unpredictable downtime", "AWS skill gaps", "Patch management delays"],
    devopstrioSolution: "24/7 certified AWS SysOps management offering proactive monitoring, automated patching, and contractual SLAs.",
    scopeOfServices: [{ title: "Infrastructure Operations", description: "24/7 monitoring, incident response, and patching." }],
    keyCapabilities: ["24/7 CloudWatch Monitoring", "Systems Manager Patching", "Transit Gateway VPCs", "AWS Control Tower"],
    technologies: ["Amazon EC2", "Amazon VPC", "AWS Systems Manager", "Terraform"],
    businessBenefits: [{ metric: "99.99%", label: "Target Availability", description: "Ensured by certified AWS engineers." }],
    relatedServices: ["consulting-services", "cost-optimization", "security-management", "kubernetes-management"],
  },

  {
    id: "aws-consulting-services",
    slug: "consulting-services",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Consulting Services",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic AWS cloud architecture design, AWS Well-Architected Framework reviews, enterprise migration planning, and infrastructure modernization.",
    slaTier: "Enterprise Advisory",
    seoTitle: "AWS Consulting Services UK | Devopstrio",
    seoDescription:
      "Independent AWS consulting services UK. Expert AWS cloud architecture design, Well-Architected reviews, migration roadmaps, and modernization advisory.",
    heroHeadline: "AWS Consulting Services",
    heroSubheadline:
      "Principal-led AWS architecture design, Well-Architected assessments, and cloud transformation roadmaps aligned to your business objectives.",
    heroCtas: {
      primary: { label: "Schedule 30-Min Architecture Discovery", href: "/request-consultation" },
      secondary: { label: "Request AWS Well-Architected Review", href: "/request-it-assessment" },
    },
    claims: [
      { value: "100%", label: "Independent Guidance", classification: "operational", disclaimer: "Zero proprietary software vendor lock-in.", approved: true },
      { value: "6 Pillars", label: "Well-Architected Alignment", classification: "operational", disclaimer: "Rigorous evaluation across all 6 AWS WAF pillars.", approved: true },
      { value: "30-50%", label: "Faster Deployment", classification: "representative", disclaimer: "Using production-tested Terraform blueprints.", approved: true },
    ],
    overviewParagraphs: [
      "Deploying applications on AWS without strategic architecture leads to technical debt, security gaps, and runaway costs. Navigating over 200 AWS services requires deep architectural expertise to select the optimal combination of compute, networking, and managed services.",
      "Devopstrio's AWS Consulting Practice provides independent, senior-led guidance. We conduct comprehensive Well-Architected Framework reviews, design multi-account Control Tower landing zones, plan legacy migrations to AWS, and refactor monolithic applications into containerized microservices.",
    ],
    challenges: [
      "Uncertainty around optimal AWS service selection, leading to over-engineered architectures.",
      "Lack of compliance documentation and security baselines required by enterprise clients.",
      "Difficulty decomposing monolithic applications into scalable, decoupled cloud services.",
    ],
    solutionHeading: "Strategic AWS Engineering",
    solutionDescription:
      "We partner with your engineering leadership to create scalable, secure, and cost-efficient AWS architectures backed by Infrastructure as Code deliverables.",
    differentiatorBullets: [
      "Principal AWS architects lead every engagement—no junior consultants",
      "Production-ready Terraform or CloudFormation blueprints delivered alongside architecture diagrams",
      "Comprehensive evaluation across all 6 AWS Well-Architected pillars",
    ],
    capabilities: [
      { number: "01", title: "AWS Well-Architected Framework Reviews", description: "In-depth assessments evaluating workloads against Security, Reliability, Performance, Cost, Operational Excellence, and Sustainability.", deliverables: ["Detailed WAF scorecard", "High-priority remediation matrix", "Executive briefing"] },
      { number: "02", title: "Control Tower & Multi-Account Architecture", description: "Designing secure enterprise landing zones using AWS Control Tower, Organizations, and automated account factories.", deliverables: ["Account topology blueprint", "Service Control Policy (SCP) catalog", "Terraform landing zone repository"] },
      { number: "03", title: "Cloud Migration Strategy & TCO Modeling", description: "Comprehensive discovery, dependency mapping, and business case justification for migrating to AWS.", deliverables: ["Application dependency map", "AWS Total Cost of Ownership (TCO) model", "Migration wave playbook"] },
    ],
    inclusions: [
      { title: "Consulting Deliverables", description: "Tangible architecture assets.", items: ["High-Level Design (HLD) & Low-Level Design (LLD)", "Production-ready Terraform modules", "Security & compliance documentation", "Staff enablement workshops"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Discovery & Requirements", description: "Evaluating business objectives, performance needs, and regulatory constraints.", outcome: "Architecture Discovery Document." },
      { step: "02", title: "Architectural Modeling", description: "Conducting WAF review, designing multi-account topologies, and modeling TCO.", outcome: "Comprehensive AWS Architecture Blueprint." },
      { step: "03", title: "Roadmap & Handover", description: "Delivering implementation wave plans and knowledge transfer to internal teams.", outcome: "Actionable Modernization Roadmap." },
    ],
    techGroups: [
      { groupName: "Architecture & Frameworks", technologies: ["AWS Well-Architected Framework", "AWS Control Tower", "AWS Organizations", "AWS Service Catalog"] },
      { groupName: "Infrastructure as Code", technologies: ["Terraform", "Terragrunt", "AWS CDK", "CloudFormation"] },
    ],
    benefits: [
      { metric: "100%", label: "WAF Alignment", description: "Infrastructure designed according to AWS best practices.", classification: "operational" },
      { metric: "40%", label: "Lower Risk", description: "Eliminate architectural vulnerabilities prior to launch.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA and PCI-DSS compliant AWS architectures.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How long does an AWS Well-Architected Review take?", answer: "A focused WAF assessment takes 1 to 2 weeks, resulting in an executive summary and a prioritized technical remediation plan." },
    ],
    businessChallenges: ["Architectural uncertainty", "Cloud sprawl", "Migration risk"],
    devopstrioSolution: "Principal-led AWS advisory delivering Well-Architected reviews and production-ready IaC.",
    scopeOfServices: [{ title: "WAF Reviews", description: "6-pillar architectural assessment." }],
    keyCapabilities: ["Well-Architected Reviews", "Control Tower", "Terraform IaC", "TCO Modeling"],
    technologies: ["AWS Control Tower", "Terraform", "AWS Organizations"],
    businessBenefits: [{ metric: "100%", label: "WAF Compliant", description: "Aligned to AWS standards." }],
    relatedServices: ["architecture-advisory", "managed-services", "cost-optimization", "cloud-migration"],
  },

  {
    id: "aws-architecture-advisory",
    slug: "architecture-advisory",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Architecture Advisory",
    category: "cloud",
    badge: "Well-Architected Reviews",
    iconName: "Compass",
    shortDescription:
      "AWS Well-Architected Framework reviews across all six pillars, with prioritised high-risk issue remediation, reference architectures and architecture decision records your teams can build on.",
    slaTier: "Architecture Advisory - Quarterly Review Cadence",
    seoTitle: "AWS Well-Architected Reviews UK | Devopstrio",
    seoDescription:
      "AWS architecture advisory UK. Well-Architected Framework reviews across six pillars, high-risk issue remediation, reference architectures and decision records.",
    heroHeadline: "AWS Architecture Advisory Built on the Well-Architected Framework",
    heroSubheadline:
      "We review your AWS workloads against all six Well-Architected pillars, turn high-risk issues into a funded remediation plan, and keep design decisions documented as your estate changes.",
    heroCtas: {
      primary: { label: "Request a Well-Architected Review", href: "/request-it-assessment" },
      secondary: { label: "Talk to an AWS Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "6 Pillars", label: "Well-Architected Coverage", classification: "operational", disclaimer: "Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimisation and Sustainability.", approved: true },
      { value: "Quarterly", label: "Workload Re-review Cadence", classification: "operational", disclaimer: "Milestones recorded in the AWS Well-Architected Tool so progress is measurable between reviews, where agreed.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Reviews run in your own AWS Well-Architected Tool; designs use open, documented patterns.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all review data, decision records and architecture artefacts.", approved: true },
    ],
    overviewParagraphs: [
      "Most AWS estates grow one decision at a time. Without a consistent way to test those decisions, risks build up quietly: single-AZ databases, over-broad IAM roles, untested recovery paths and designs nobody remembers the reasons for. A Well-Architected review makes those risks visible and gives each one an owner.",
      "Devopstrio runs structured reviews against the AWS Well-Architected Framework using the Well-Architected Tool in your own accounts, adding relevant lenses such as Serverless, SaaS or Financial Services. We prioritise high-risk issues into a remediation plan, publish reference architectures for repeatable patterns, and maintain architecture decision records so design intent is not lost. Broader consulting engagements such as landing zone builds and migration business cases sit with our AWS consulting service.",
    ],
    challenges: [
      "Workloads have never been formally reviewed, so architectural risk is unknown until an outage exposes it.",
      "Previous reviews produced long reports with no prioritisation, owners or follow-up.",
      "Teams build the same patterns differently, making support, security and cost harder to manage.",
      "Key design decisions live in people's heads and are lost when engineers move on.",
    ],
    solutionHeading: "Architecture Assurance, Not a One-Off Report",
    solutionDescription:
      "We combine Well-Architected reviews, prioritised remediation, reference architectures and documented decisions into a repeatable cycle, so architectural quality is measured and improved over time rather than checked once.",
    differentiatorBullets: [
      "Reviews recorded in your own AWS Well-Architected Tool, with milestones to track improvement",
      "Industry and technology lenses applied where relevant, including custom lenses for your internal standards",
      "High-risk issues converted into an owned, sequenced remediation backlog rather than a static report",
      "Architecture decision records kept alongside your code so design intent stays with the workload",
    ],
    capabilities: [
      {
        number: "01",
        title: "Well-Architected Framework Reviews",
        description: "Facilitated workload reviews across all six pillars using the AWS Well-Architected Tool, with Serverless, SaaS, Container Build or Financial Services lenses applied where they fit.",
        deliverables: ["Pillar-by-pillar risk summary", "High-risk and medium-risk issue register", "Well-Architected Tool milestone baseline"],
      },
      {
        number: "02",
        title: "High-Risk Issue Remediation Planning",
        description: "Prioritising findings by business impact and effort, assigning owners and sequencing fixes into delivery backlogs, then re-reviewing to confirm closure.",
        deliverables: ["Prioritised remediation roadmap", "Backlog items with acceptance criteria", "Re-review milestone report"],
      },
      {
        number: "03",
        title: "Reference Architectures",
        description: "Documenting approved patterns for common workload types, such as three-tier web, serverless API and data pipeline, aligned to AWS Prescriptive Guidance.",
        deliverables: ["Reference architecture diagrams", "Pattern design notes and guardrails", "Infrastructure as code starter modules"],
      },
      {
        number: "04",
        title: "Architecture Decision Records and Design Authority",
        description: "Establishing a lightweight design authority and recording significant decisions as architecture decision records (ADRs) in your repositories.",
        deliverables: ["ADR template and repository structure", "Design authority terms of reference", "Custom Well-Architected lens for internal standards"],
      },
    ],
    inclusions: [
      { title: "Review", description: "Measuring the current state.", items: ["Six-pillar Well-Architected workload reviews", "Industry and technology lens selection", "Stakeholder interviews with workload owners", "Risk register in the Well-Architected Tool"] },
      { title: "Remediate", description: "Turning findings into action.", items: ["Impact and effort prioritisation", "Owned remediation backlog", "Hand-off to delivery or managed services teams", "Re-review to confirm closure"] },
      { title: "Govern", description: "Keeping architecture consistent.", items: ["Reference architectures for repeatable patterns", "Architecture decision records", "Design authority sessions", "Custom lenses for internal standards"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Workload Selection and Review", description: "Agreeing priority workloads and running facilitated Well-Architected reviews with their owners.", outcome: "Baseline risk profile for each reviewed workload." },
      { step: "02", title: "Remediation Planning", description: "Prioritising high-risk issues, assigning owners and building a sequenced remediation roadmap.", outcome: "Funded, owned plan to close the most significant risks." },
      { step: "03", title: "Continuous Architecture Assurance", description: "Re-reviewing workloads, maintaining reference architectures and recording decisions through the design authority.", outcome: "Measurable improvement tracked through Well-Architected milestones." },
    ],
    techGroups: [
      { groupName: "Review Tooling", technologies: ["AWS Well-Architected Tool", "Well-Architected Lenses", "Custom Lenses", "AWS Trusted Advisor"] },
      { groupName: "Architecture Guidance", technologies: ["AWS Prescriptive Guidance", "AWS Architecture Center", "AWS Solutions Library", "AWS Resilience Hub"] },
      { groupName: "Documentation and Delivery", technologies: ["Architecture Decision Records", "Terraform", "AWS CloudFormation", "Jira Integration for Well-Architected"] },
    ],
    benefits: [
      { metric: "6 Pillars", label: "Complete Review Coverage", description: "Every reviewed workload is assessed against the full Well-Architected Framework, including sustainability.", classification: "operational" },
      { metric: "Tracked", label: "Risk Reduction", description: "Milestones in the Well-Architected Tool show which high-risk issues have been closed between reviews.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Review data, decision records and reference architectures stay in your accounts and repositories.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Reviews using the Financial Services Industry Lens, with resilience and recovery findings mapped to operational resilience expectations.", complianceTags: ["FCA", "PRA SS1/21"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Security and reliability reviews for workloads handling patient and research data, with decisions documented for audit and assurance.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "SaaS Lens reviews covering tenant isolation, noisy-neighbour risk and per-tenant cost, plus reference architectures for new services.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is architecture advisory different from your AWS consulting service?", answer: "Our AWS consulting service covers broader engagements such as landing zone design, migration business cases and project delivery. Architecture advisory focuses on assuring the quality of your workloads: Well-Architected reviews, high-risk issue remediation planning, reference architectures and decision records, repeated on a regular cycle." },
      { question: "Which Well-Architected lenses do you use?", answer: "We always review against the six-pillar framework, then add lenses that fit the workload, such as the Serverless, SaaS, Container Build or Financial Services Industry lenses. We can also build a custom lens so your internal standards are checked in the same tool." },
      { question: "What is an architecture decision record?", answer: "An ADR is a short document that records a significant design decision, the options considered and the reasons for the choice. Kept in the workload's repository, ADRs help new engineers understand why the system is built the way it is." },
      { question: "Do the reviews happen in our AWS accounts?", answer: "Yes. We run reviews in the AWS Well-Architected Tool in your own accounts, so the risk register, milestones and improvement plans remain yours." },
    ],
    businessChallenges: ["Unknown architectural risk", "Inconsistent design patterns", "Undocumented design decisions"],
    devopstrioSolution: "AWS architecture advisory delivering six-pillar Well-Architected reviews, prioritised high-risk issue remediation, reference architectures and architecture decision records.",
    scopeOfServices: [{ title: "Well-Architected Reviews", description: "Six-pillar workload reviews with relevant lenses." }, { title: "Architecture Governance", description: "Reference architectures, ADRs and design authority." }],
    keyCapabilities: ["Well-Architected Reviews", "High-Risk Issue Remediation", "Reference Architectures", "Architecture Decision Records"],
    technologies: ["AWS Well-Architected Tool", "Well-Architected Lenses", "AWS Prescriptive Guidance", "AWS Trusted Advisor", "Terraform"],
    businessBenefits: [{ metric: "6 Pillars", label: "Review Coverage", description: "Workloads assessed against the full Well-Architected Framework." }],
    relatedServices: ["consulting-services", "governance", "infrastructure-as-code", "security-management"],
  },

  {
    id: "aws-cost-optimization",
    slug: "cost-optimization",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Cost Optimization",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Data-driven AWS cost reduction, Savings Plans optimization, Reserved Instance management, Graviton migration, and automated idle waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "AWS Cost Optimization Services UK | Devopstrio",
    seoDescription:
      "Slash AWS cloud spend by 25-45% with certified AWS FinOps consultants. Reserved Instances, Savings Plans, and continuous automated compute rightsizing.",
    heroHeadline: "AWS Cost Optimization",
    heroSubheadline:
      "Eliminate AWS cloud waste, optimize Savings Plans commitments, and establish continuous financial governance across your AWS accounts.",
    heroCtas: {
      primary: { label: "Request Free AWS Cost Audit", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "25-45%", label: "Average Cost Reduction", classification: "representative", disclaimer: "Achieved across client production AWS environments.", approved: true },
      { value: "100%", label: "Zero Disruption", classification: "operational", disclaimer: "Rightsizing executed without degrading application performance.", approved: true },
    ],
    overviewParagraphs: [
      "AWS provides immense agility, but without proactive financial controls, costs grow uncontrollably. Over-provisioned EC2 instances, forgotten EBS snapshots, unattached Elastic IPs, and idle RDS staging databases quietly drain capital every month.",
      "Devopstrio delivers an ongoing AWS FinOps partnership. We analyze your telemetry with AWS Cost Explorer and Compute Optimizer, rightsize instances safely, migrate workloads to cost-efficient AWS Graviton processors, and manage 1-year and 3-year Compute Savings Plans.",
    ],
    challenges: [
      "Rapidly escalating monthly AWS bills without clear business attribution.",
      "Over-provisioned compute and memory running at less than 15% average utilization.",
      "Unmanaged data transfer and NAT Gateway egress costs inflating overall spend.",
    ],
    solutionHeading: "Proactive AWS FinOps",
    solutionDescription:
      "We combine automated telemetry analysis with senior engineering oversight to systematically identify waste, execute rightsizing, and secure commitment discounts.",
    differentiatorBullets: [
      "Performance-guaranteed rightsizing based on 30-day P95/P99 CPU and memory metrics",
      "Strategic Savings Plans and Reserved Instance portfolio modeling securing up to 72% discounts",
      "AWS Graviton processor migration advisory delivering up to 40% better price-performance",
    ],
    capabilities: [
      { number: "01", title: "Compute Rightsizing & Idle Elimination", description: "Analyzing EC2, ECS, and Lambda telemetry to safely rightsize over-provisioned instances and terminate orphaned resources.", deliverables: ["Rightsizing execution matrix", "Orphaned EBS and IP cleanup", "Automated non-prod shutdown scripts"] },
      { number: "02", title: "Savings Plans & Reserved Instance Management", description: "Modeling historical baseline usage to orchestrate Compute Savings Plans and EC2 Instance Savings Plans.", deliverables: ["Commitment portfolio modeling", "Break-even risk analysis", "Automated coverage tracking"] },
      { number: "03", title: "Storage Optimization & S3 Lifecycle Policies", description: "Automating transitions from S3 Standard to S3 Intelligent-Tiering, Glacier Flexible, and Glacier Deep Archive.", deliverables: ["S3 lifecycle rule automation", "EBS gp2 to gp3 migration", "Snapshot retention optimization"] },
    ],
    inclusions: [
      { title: "Optimization Deliverables", description: "Direct actions to reduce monthly spend.", items: ["Monthly cost reduction audits", "Savings Plans portfolio management", "EBS gp3 migration execution", "Automated non-prod scheduling"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cost & Telemetry Audit", description: "Connecting to AWS Cost Explorer to identify immediate quick-win savings.", outcome: "AWS Cost Optimization Report." },
      { step: "02", title: "Immediate Waste Remediation", description: "Deleting orphaned disks, adjusting over-provisioning, and migrating to gp3.", outcome: "15-25% immediate reduction in first billing cycle." },
      { step: "03", title: "Strategic Commitment Governance", description: "Procuring Savings Plans and enforcing tagging policies for continuous control.", outcome: "Sustained long-term cost efficiency." },
    ],
    techGroups: [
      { groupName: "Cost Tools", technologies: ["AWS Cost Explorer", "AWS Compute Optimizer", "AWS Budgets", "Cost and Usage Report (CUR)"] },
      { groupName: "Compute & Storage", technologies: ["AWS Graviton", "EBS gp3", "S3 Intelligent-Tiering", "Compute Savings Plans"] },
    ],
    benefits: [
      { metric: "35%+", label: "Average Bill Savings", description: "Direct reduction in monthly AWS expenditure.", classification: "representative" },
      { metric: "100%", label: "Cost Transparency", description: "Accurate cost attribution by department and environment.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Lowering cloud infrastructure COGS to maximize gross margins.", complianceTags: ["FinOps Foundation"], iconType: "tech" },
    ],
    faqs: [
      { question: "What is the difference between Compute Savings Plans and EC2 Instance Savings Plans?", answer: "Compute Savings Plans offer the highest flexibility, applying automatically across EC2, Fargate, and Lambda regardless of region or instance family. EC2 Instance Savings Plans offer deeper discounts (up to 72%) but require committing to a specific instance family in a region." },
    ],
    businessChallenges: ["Runaway cloud spend", "Lack of cost visibility", "Underutilized commitments"],
    devopstrioSolution: "Managed AWS FinOps providing continuous rightsizing, Graviton adoption, and Savings Plans management.",
    scopeOfServices: [{ title: "Cost Audits", description: "Telemetry-driven waste identification." }],
    keyCapabilities: ["Compute Rightsizing", "Savings Plans", "Graviton Migration", "S3 Lifecycle"],
    technologies: ["AWS Cost Explorer", "Compute Optimizer", "AWS Budgets"],
    businessBenefits: [{ metric: "35%", label: "Average Savings", description: "Achieved across enterprise clients." }],
    relatedServices: ["finops-services", "managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "aws-finops-services",
    slug: "finops-services",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS FinOps Services",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "PieChart",
    shortDescription:
      "An ongoing AWS FinOps practice: cost allocation, showback and chargeback, budgets, anomaly detection, forecasting and unit economics, run on a regular cadence with your finance and engineering teams.",
    slaTier: "Managed FinOps - Monthly Cadence",
    seoTitle: "AWS FinOps Services UK | Managed FinOps | Devopstrio",
    seoDescription:
      "Managed AWS FinOps UK. Cost allocation tags, Cost Categories, showback and chargeback, AWS Budgets, anomaly detection, forecasting and unit economics.",
    heroHeadline: "AWS FinOps Services: Shared Accountability for Cloud Spend",
    heroSubheadline:
      "We build and run a FinOps practice across your AWS Organization, giving finance, engineering and product owners trusted, allocated cost data and a regular rhythm for acting on it.",
    heroCtas: {
      primary: { label: "Request a FinOps Maturity Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a FinOps Practice Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Monthly", label: "FinOps Reporting Cadence", classification: "operational", disclaimer: "Monthly cost, forecast and allocation reporting, with weekly anomaly review where agreed.", approved: true },
      { value: "Inform / Optimise / Operate", label: "FinOps Lifecycle", classification: "operational", disclaimer: "Practice structured around the FinOps Foundation framework phases.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on native AWS Billing and Cost Management and open FOCUS data; no proprietary billing platform.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of the management account, cost data and all reports.", approved: true },
    ],
    overviewParagraphs: [
      "A one-off cost review delivers a quick reduction, then spend drifts back. Lasting control needs a FinOps practice: accurate allocation, budgets that teams own, forecasts finance can rely on, and a regular forum where engineering and finance make cost decisions together.",
      "Devopstrio runs that practice for you on AWS. Following the FinOps Foundation framework, we establish allocation with cost allocation tags, AWS Cost Categories and split cost allocation data for containers, deliver showback and chargeback, configure AWS Budgets and Cost Anomaly Detection, maintain forecasts and track unit economics. Rightsizing, waste removal and Savings Plans purchasing sit with our AWS cost optimisation service.",
    ],
    challenges: [
      "Shared accounts and untagged resources leave much of the AWS bill unattributed to any team or product.",
      "Finance sees one consolidated invoice while engineering owns the decisions that drive it.",
      "Forecasts miss by wide margins and unexpected spikes are only found when the invoice arrives.",
      "No way to tell whether rising AWS cost reflects business growth or inefficiency.",
    ],
    solutionHeading: "A FinOps Practice, Not a Project",
    solutionDescription:
      "We embed the people, process and data needed for continuous cloud financial management, so cost accountability sits with the teams that consume AWS and decisions are made on shared, trusted data.",
    differentiatorBullets: [
      "Practice structured on the FinOps Foundation framework: Inform, Optimise and Operate",
      "Cost and Usage Report 2.0 and FOCUS exports through AWS Data Exports for portable, detailed cost data",
      "Showback and chargeback models agreed with finance, using Cost Categories and AWS Billing Conductor where needed",
      "Unit economics that relate AWS spend to business measures such as cost per customer or transaction",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cost Allocation and Tagging Strategy",
        description: "Designing a tagging taxonomy, enforcing it with tag policies and Service Control Policies, activating cost allocation tags and building Cost Categories to group spend by team, product and environment.",
        deliverables: ["Tagging taxonomy and tag policies", "Cost Categories and split charge rules", "Monthly allocation coverage report"],
      },
      {
        number: "02",
        title: "Showback, Chargeback and Reporting",
        description: "Building cost views for each audience using Cost and Usage Reports, Amazon Athena and the Cloud Intelligence Dashboards in Amazon QuickSight, with split cost allocation data for shared ECS and EKS clusters.",
        deliverables: ["Showback or chargeback model agreed with finance", "Role-based cost dashboards", "Monthly FinOps report pack"],
      },
      {
        number: "03",
        title: "Budgets, Forecasting and Anomaly Detection",
        description: "Setting AWS Budgets by account, Cost Category and team, configuring Cost Anomaly Detection monitors and maintaining a rolling forecast reconciled against actuals.",
        deliverables: ["Budget hierarchy with alert thresholds and actions", "Rolling 12-month forecast", "Anomaly triage and root-cause notes"],
      },
      {
        number: "04",
        title: "Unit Economics and FinOps Governance",
        description: "Defining unit cost metrics, running the FinOps cadence and tracking practice maturity against the FinOps Foundation capability model.",
        deliverables: ["Unit cost metrics and trend reporting", "FinOps forum terms of reference", "Quarterly FinOps maturity assessment"],
      },
    ],
    inclusions: [
      { title: "Inform", description: "Visibility and allocation.", items: ["Tag and Cost Category coverage tracking", "CUR 2.0 and FOCUS exports via AWS Data Exports", "Showback and chargeback reporting", "Cloud Intelligence Dashboards"] },
      { title: "Optimise", description: "Turning insight into decisions.", items: ["Prioritised optimisation backlog for engineering teams", "Savings Plans coverage and utilisation tracking", "Unit cost trend analysis", "Hand-off to cost optimisation delivery"] },
      { title: "Operate", description: "Running the practice.", items: ["Monthly FinOps review with finance and engineering", "Budget and forecast management", "Cost anomaly response", "Quarterly maturity review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "FinOps Maturity Baseline", description: "Assessing allocation coverage, reporting, forecasting and stakeholder engagement against the FinOps Foundation capabilities.", outcome: "FinOps maturity scorecard and practice roadmap." },
      { step: "02", title: "Practice Foundations", description: "Implementing tag policies, cost allocation tags, Cost Categories, data exports, budgets, anomaly monitors, dashboards and the showback or chargeback model.", outcome: "Trusted, allocated cost data for every stakeholder." },
      { step: "03", title: "Continuous FinOps Operations", description: "Running the monthly cadence, managing forecasts and anomalies, and tracking unit economics and maturity.", outcome: "Cost accountability embedded in day-to-day decisions." },
    ],
    techGroups: [
      { groupName: "Cost Data and Reporting", technologies: ["AWS Data Exports (CUR 2.0 and FOCUS)", "AWS Cost Explorer", "Amazon Athena", "Cloud Intelligence Dashboards (Amazon QuickSight)"] },
      { groupName: "Allocation and Governance", technologies: ["Cost Allocation Tags", "AWS Cost Categories", "AWS Organizations Tag Policies", "AWS Billing Conductor"] },
      { groupName: "Budgets and Alerts", technologies: ["AWS Budgets", "AWS Cost Anomaly Detection", "AWS Cost Optimization Hub", "Amazon SNS"] },
    ],
    benefits: [
      { metric: "Monthly", label: "Decision Cadence", description: "A regular forum where finance and engineering review spend, forecasts and actions together.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native AWS tooling and open FOCUS data you can take anywhere.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Your management account, exports and reports remain under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Chargeback models and cost controls that satisfy internal audit and support FCA expectations on third-party cost transparency.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Allocation of shared AWS costs across programmes, research grants and departments with clear, auditable reporting.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Unit economics that link AWS spend to cost per tenant, customer or transaction, including container costs split by workload.", complianceTags: ["SOC 2 Type II", "FinOps Foundation"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is FinOps different from your AWS cost optimisation service?", answer: "Cost optimisation focuses on direct savings actions such as rightsizing, waste removal and Savings Plans purchasing. FinOps is the ongoing practice around it: allocation, showback and chargeback, budgets, anomaly detection, forecasting, unit economics and the regular cadence that keeps cost decisions with the teams who drive spend." },
      { question: "How do you allocate shared costs such as networking or support?", answer: "We use AWS Cost Categories with split charge rules to distribute shared costs, such as Transit Gateway, central security tooling or AWS Support, across consuming teams using agreed proportions. For shared ECS and EKS clusters we enable split cost allocation data so container costs are attributed to individual workloads." },
      { question: "What is the difference between showback and chargeback?", answer: "Showback reports each team's AWS costs back to them for visibility. Chargeback bills those costs to the team's budget or cost centre. Many organisations start with showback and move to chargeback once allocation is accurate and trusted." },
      { question: "Do we need a third-party FinOps platform?", answer: "Not usually. We build on AWS Billing and Cost Management, Data Exports, Athena and the Cloud Intelligence Dashboards. If you already use a third-party platform, we can work with it." },
    ],
    businessChallenges: ["Unallocated cloud spend", "Inaccurate forecasts", "No shared cost accountability"],
    devopstrioSolution: "Managed AWS FinOps practice delivering cost allocation, showback and chargeback, budgets, anomaly detection, forecasting and unit economics on a monthly cadence.",
    scopeOfServices: [{ title: "Cost Allocation and Reporting", description: "Tags, Cost Categories, showback and chargeback." }, { title: "FinOps Operations", description: "Budgets, forecasts, anomalies and monthly reviews." }],
    keyCapabilities: ["Showback and Chargeback", "Cost Categories", "Budgets and Anomaly Detection", "Unit Economics"],
    technologies: ["AWS Data Exports", "AWS Cost Categories", "AWS Budgets", "AWS Cost Anomaly Detection", "Amazon QuickSight"],
    businessBenefits: [{ metric: "Monthly", label: "FinOps Cadence", description: "Regular, data-led cost decisions shared by finance and engineering." }],
    relatedServices: ["cost-optimization", "governance", "architecture-advisory", "managed-services"],
  },

  {
    id: "aws-infrastructure-management",
    slug: "infrastructure-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Infrastructure Management",
    category: "infrastructure",
    badge: "Core Infrastructure",
    iconName: "Server",
    shortDescription:
      "Enterprise management of Amazon VPCs, Transit Gateways, Route 53, Application Load Balancers, Security Groups, and multi-region network infrastructure.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "AWS Infrastructure Management UK | Devopstrio",
    seoDescription:
      "Comprehensive Amazon Web Services (AWS) infrastructure and network operations. Amazon VPC routing, Transit Gateway, Route 53, and 24/7 EC2 management.",
    heroHeadline: "AWS Infrastructure Management",
    heroSubheadline:
      "Resilient multi-AZ VPC architectures, high-performance load balancing, and continuous capacity management engineered for mission-critical AWS workloads.",
    heroCtas: {
      primary: { label: "Request Infrastructure Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak with an AWS Network Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-AZ AWS network and compute architecture.", approved: true },
      { value: "< 15 min", label: "Critical Incident Response", classification: "contractual", disclaimer: "Direct senior SRE network and compute triage.", approved: true },
    ],
    overviewParagraphs: [
      "A scalable AWS cloud environment requires a resilient, secure network and compute foundation. Suboptimal VPC peering, misconfigured route tables, and improperly tuned load balancers introduce latency and compromise reliability.",
      "Devopstrio manages the complete lifecycle of your AWS infrastructure. We engineer and operate Transit Gateway network hubs, manage Application and Network Load Balancers, oversee Direct Connect connections, and optimize EC2 and EBS fleets.",
    ],
    challenges: [
      "Complex network topologies causing routing bottlenecks and latency across AWS accounts.",
      "Overly permissive Security Group rules exposing internal databases to the public internet.",
      "Difficulty sizing and scaling storage accounts and compute instances for dynamic workloads.",
    ],
    solutionHeading: "Enterprise AWS Infrastructure Stewardship",
    solutionDescription:
      "We provide 24/7 proactive monitoring, configuration management, and architectural refinement across your entire AWS infrastructure stack.",
    differentiatorBullets: [
      "Transit Gateway hub-and-spoke architectures with centralized traffic inspection",
      "Automated ACM SSL/TLS certificate renewal across Application Load Balancers",
      "Proactive EBS capacity forecasting preventing disk exhaustion and I/O bottlenecks",
    ],
    capabilities: [
      { number: "01", title: "Amazon VPC & Transit Gateway Administration", description: "Design, deployment, and operation of multi-VPC networks, transit gateways, and route tables.", deliverables: ["VPC network topology documentation", "Transit Gateway routing optimization", "VPC endpoint (PrivateLink) setup"] },
      { number: "02", title: "Load Balancing & Traffic Distribution", description: "Managing Application Load Balancers (ALB), Network Load Balancers (NLB), and Route 53 DNS.", deliverables: ["Health check configuration", "SSL offloading and cert renewal", "Latency and failover routing policies"] },
      { number: "03", title: "Security Group & WAF Protection", description: "Microsegmenting instance traffic with strict Security Groups and shielding web apps with AWS WAF.", deliverables: ["Security group auditing", "AWS WAF managed rule deployment", "DDoS mitigation via AWS Shield"] },
    ],
    inclusions: [
      { title: "Core Infrastructure Management", description: "Daily operations of foundational components.", items: ["VPC and subnet routing maintenance", "Direct Connect and VPN tunnel monitoring", "EBS volume and snapshot lifecycle", "EC2 capacity planning"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network & Compute Audit", description: "Assessing routing tables, Security Group rules, and compute utilization.", outcome: "Infrastructure baseline report." },
      { step: "02", title: "Topology Hardening", description: "Standardizing VPCs with private endpoints and Transit Gateways.", outcome: "Secure, segmented AWS network foundation." },
      { step: "03", title: "Continuous Operations", description: "24/7 monitoring, capacity alerts, and configuration management.", outcome: "99.99% infrastructure availability." },
    ],
    techGroups: [
      { groupName: "Networking", technologies: ["Amazon VPC", "AWS Transit Gateway", "Application Load Balancer", "Amazon Route 53", "AWS Direct Connect"] },
      { groupName: "Compute & Storage", technologies: ["Amazon EC2", "Amazon EBS", "Amazon S3", "AWS Systems Manager"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "High availability across availability zones.", classification: "contractual" },
      { metric: "100%", label: "Private Connectivity", description: "Secure access without public internet exposure.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Isolated network perimeters meeting strict regulatory requirements.", complianceTags: ["PCI-DSS", "FCA"], iconType: "finance" },
    ],
    faqs: [
      { question: "Do you manage AWS Direct Connect and VPN connections?", answer: "Yes. We configure and manage AWS Direct Connect circuits, partner interconnects, and redundant IPsec VPN failovers." },
    ],
    businessChallenges: ["Network complexity", "Routing failures", "Security misconfigurations"],
    devopstrioSolution: "24/7 AWS VPC, Direct Connect, Transit Gateway, and EC2 fleet operations engineered for 99.99% availability with CloudWatch and Systems Manager.",
    scopeOfServices: [{ title: "Network Operations", description: "VPC, Transit Gateway, and routing management." }],
    keyCapabilities: ["Amazon VPC", "Transit Gateway", "Application Load Balancer", "Route 53"],
    technologies: ["Amazon VPC", "Transit Gateway", "Route 53", "ALB"],
    businessBenefits: [{ metric: "99.99%", label: "Target Uptime", description: "Multi-AZ resilience." }],
    relatedServices: ["network-management", "managed-services", "security-management", "backup-disaster-recovery"],
  },

  {
    id: "aws-network-management",
    slug: "network-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Network Management",
    category: "infrastructure",
    badge: "24/7 Network Operations",
    iconName: "Network",
    shortDescription:
      "Design and 24/7 operation of AWS networks: VPCs, Transit Gateway, Direct Connect, Site-to-Site VPN, Route 53, CloudFront and AWS Network Firewall, under controlled change.",
    slaTier: "Enterprise Network - P1 < 15 min",
    seoTitle: "AWS Network Management UK | Managed VPC | Devopstrio",
    seoDescription:
      "Managed AWS networking UK. VPC design, Transit Gateway, Direct Connect, VPN, Route 53, CloudFront and Network Firewall with 24/7 monitoring and change control.",
    heroHeadline: "AWS Network Management for Connected, Controlled Estates",
    heroSubheadline:
      "We design, operate and monitor your AWS network around the clock, from VPC addressing and Transit Gateway routing to hybrid connectivity, DNS and edge delivery.",
    heroCtas: {
      primary: { label: "Request an AWS Network Assessment", href: "/request-it-assessment" },
      secondary: { label: "Speak to a Network Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Network Incident Response", classification: "contractual", disclaimer: "Senior network engineer engagement on priority 1 connectivity incidents.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Target for network services designed with redundant Direct Connect, VPN and multi-AZ architecture.", approved: true },
      { value: "24/7/365", label: "Network Monitoring", classification: "operational", disclaimer: "Continuous monitoring of connectivity, routing, DNS and firewall health.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all accounts, network resources and configuration.", approved: true },
    ],
    overviewParagraphs: [
      "As AWS estates grow across accounts and Regions, the network becomes the part everything depends on and few people fully understand. Overlapping CIDR ranges, sprawling peering, single-path Direct Connect circuits and undocumented firewall rules turn routine changes into outage risks.",
      "Devopstrio designs and runs your AWS network as a managed service. We plan addressing with VPC IP Address Manager, build hub-and-spoke routing on Transit Gateway or AWS Cloud WAN, operate Direct Connect and Site-to-Site VPN, manage Route 53 DNS and CloudFront distributions, and inspect traffic with AWS Network Firewall. Every change goes through change control, and the network is monitored 24/7. Compute, storage and load-balancer operations sit with our AWS infrastructure management service.",
    ],
    challenges: [
      "VPC peering meshes and overlapping CIDR ranges block new accounts and acquisitions from connecting cleanly.",
      "Hybrid connectivity relies on a single Direct Connect or VPN path with no tested failover.",
      "Hybrid DNS resolution between on-premises and AWS is fragile and poorly documented.",
      "Network changes are made by hand without peer review, and problems are found only when users report them.",
    ],
    solutionHeading: "A Managed AWS Network, Designed and Operated as One",
    solutionDescription:
      "We bring network design, connectivity, DNS, edge and inspection under a single managed service with documented standards, controlled change and continuous monitoring, so the network scales with your organisation without becoming a source of risk.",
    differentiatorBullets: [
      "Centralised IP address planning with VPC IPAM to prevent overlap as accounts and Regions grow",
      "Redundant Direct Connect and VPN designs aligned to AWS resiliency recommendations, with failover tested",
      "Network configuration defined as code and changed through peer-reviewed pull requests",
      "Centralised traffic inspection with AWS Network Firewall and Route 53 Resolver DNS Firewall",
    ],
    capabilities: [
      {
        number: "01",
        title: "VPC Design and Transit Routing",
        description: "Designing multi-account VPC topologies, planning addressing with VPC IPAM and building hub-and-spoke routing using Transit Gateway or AWS Cloud WAN with segmented route tables.",
        deliverables: ["Network topology and IP addressing plan", "Transit Gateway or Cloud WAN segmentation design", "Shared VPC and PrivateLink endpoint strategy"],
      },
      {
        number: "02",
        title: "Hybrid Connectivity",
        description: "Provisioning and operating Direct Connect connections and gateways, Site-to-Site VPN with BGP, and resilient failover between on-premises sites and AWS.",
        deliverables: ["Direct Connect resiliency design", "Site-to-Site VPN with BGP failover", "Failover test plan and results"],
      },
      {
        number: "03",
        title: "DNS and Edge Delivery",
        description: "Managing Route 53 public and private hosted zones, Route 53 Resolver endpoints and rules for hybrid DNS, and CloudFront distributions for content delivery.",
        deliverables: ["Hybrid DNS resolution design", "Route 53 routing and health check policies", "CloudFront distribution and cache configuration"],
      },
      {
        number: "04",
        title: "Network Inspection and Monitoring",
        description: "Deploying AWS Network Firewall in centralised inspection VPCs, analysing VPC Flow Logs and running 24/7 monitoring with CloudWatch Network Monitor and Reachability Analyzer.",
        deliverables: ["Network Firewall policy and rule groups", "VPC Flow Logs analysis and alerting", "24/7 network health dashboards"],
      },
    ],
    inclusions: [
      { title: "Design", description: "A network built to scale.", items: ["Multi-account VPC architecture", "IP address management with VPC IPAM", "Transit Gateway or Cloud WAN routing", "Network standards documentation"] },
      { title: "Operate", description: "Day-to-day network running.", items: ["Direct Connect and VPN management", "Route 53 and Resolver administration", "CloudFront distribution management", "Peer-reviewed change control"] },
      { title: "Protect and Monitor", description: "Visibility and inspection.", items: ["AWS Network Firewall management", "Route 53 Resolver DNS Firewall", "VPC Flow Logs analysis", "24/7/365 connectivity monitoring"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Network Discovery and Assessment", description: "Mapping VPCs, routing, connectivity, DNS and firewall rules, and identifying single points of failure and overlapping address ranges.", outcome: "Network baseline report and risk register." },
      { step: "02", title: "Design and Remediation", description: "Implementing target topology, IP address plan, redundant connectivity and centralised inspection as code.", outcome: "Resilient, documented AWS network foundation." },
      { step: "03", title: "24/7 Network Operations", description: "Continuous monitoring, incident response, controlled change and periodic failover testing.", outcome: "Stable network operated against a 99.99% availability target." },
    ],
    techGroups: [
      { groupName: "Core Networking", technologies: ["Amazon VPC", "VPC IP Address Manager (IPAM)", "AWS Transit Gateway", "AWS Cloud WAN"] },
      { groupName: "Connectivity, DNS and Edge", technologies: ["AWS Direct Connect", "AWS Site-to-Site VPN", "Amazon Route 53 and Route 53 Resolver", "Amazon CloudFront"] },
      { groupName: "Inspection and Monitoring", technologies: ["AWS Network Firewall", "VPC Flow Logs", "Amazon CloudWatch Network Monitor", "VPC Reachability Analyzer"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Response", description: "Senior network engineers engaged quickly on priority 1 connectivity incidents.", classification: "contractual" },
      { metric: "24/7/365", label: "Network Monitoring", description: "Connectivity, routing, DNS and firewall health watched around the clock.", classification: "operational" },
      { metric: "Tested", label: "Hybrid Failover", description: "Direct Connect and VPN failover paths exercised on a scheduled basis, not assumed.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Segmented networks, centralised inspection and redundant connectivity supporting operational resilience and payment card segmentation requirements.", complianceTags: ["FCA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Private connectivity between AWS and clinical or research sites, with traffic inspection and flow logging for assurance.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Multi-Region network design, PrivateLink for customer connectivity and CloudFront delivery for global users.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is network management different from your AWS infrastructure management service?", answer: "Infrastructure management covers compute, storage, load balancers and day-to-day platform operations. Network management focuses on the network itself: VPC design and addressing, Transit Gateway routing, Direct Connect and VPN, Route 53 DNS, CloudFront and AWS Network Firewall." },
      { question: "Should we use Transit Gateway or AWS Cloud WAN?", answer: "Transit Gateway suits most single-Region and modest multi-Region estates. Cloud WAN adds a central policy-based way to build and segment a global network across many Regions and sites. We recommend one based on your Region footprint, segmentation needs and operating model." },
      { question: "How do you make Direct Connect resilient?", answer: "We design to AWS Direct Connect resiliency recommendations, typically using connections at more than one Direct Connect location, with Site-to-Site VPN as a backup path where appropriate, and test failover on a schedule." },
      { question: "How are network changes controlled?", answer: "Network configuration is held as infrastructure as code. Changes are raised as pull requests, peer reviewed, checked with tools such as Reachability Analyzer, and applied in agreed change windows with a rollback plan." },
    ],
    businessChallenges: ["Overlapping and unplanned IP addressing", "Single-path hybrid connectivity", "Uncontrolled network changes"],
    devopstrioSolution: "Managed AWS network design and 24/7 operations covering VPC, Transit Gateway, Direct Connect, VPN, Route 53, CloudFront and AWS Network Firewall under change control.",
    scopeOfServices: [{ title: "Network Design", description: "VPC topology, IPAM and transit routing." }, { title: "Network Operations", description: "Connectivity, DNS, edge, inspection and 24/7 monitoring." }],
    keyCapabilities: ["VPC and Transit Gateway Design", "Direct Connect and VPN", "Route 53 and CloudFront", "AWS Network Firewall"],
    technologies: ["Amazon VPC", "AWS Transit Gateway", "AWS Direct Connect", "Amazon Route 53", "AWS Network Firewall"],
    businessBenefits: [{ metric: "24/7/365", label: "Network Monitoring", description: "Continuous visibility of connectivity, routing and DNS health." }],
    relatedServices: ["infrastructure-management", "security-management", "threat-detection", "hybrid-cloud-management"],
  },

  {
    id: "aws-cloud-migration",
    slug: "cloud-migration",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Cloud Migration",
    category: "cloud",
    badge: "Cloud Migration Practice",
    iconName: "Workflow",
    shortDescription:
      "Structured migration from on-premises VMware/Hyper-V, physical servers, and other clouds to AWS using AWS Application Migration Service (MGN) with zero data loss.",
    slaTier: "Enterprise Migration",
    seoTitle: "AWS Cloud Migration Services UK | Data Centre | Devopstrio",
    seoDescription:
      "Enterprise AWS cloud migration services UK. Seamless migration from on-premise data centres, VMware, and Azure to AWS with zero data loss and fast cutover.",
    heroHeadline: "Enterprise AWS Cloud Migration Services",
    heroSubheadline:
      "De-risk your digital transformation with structured wave migrations, automated block-level replication, and zero-downtime cutover execution.",
    heroCtas: {
      primary: { label: "Request Cloud Migration Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Migration Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero", label: "Data Loss Target (RPO = 0)", classification: "operational", disclaimer: "Continuous block-level replication, pre-cutover testing, and transactional rollback protection.", approved: true },
      { value: "< 2 hrs", label: "Average Cutover Window", classification: "representative", disclaimer: "Scheduled out-of-hours delta sync minimizing business interruption.", approved: true },
    ],
    overviewParagraphs: [
      "Migrating enterprise workloads to AWS delivers agility, global reach, and reduced data centre overhead. However, without rigorous discovery and migration tooling, cutovers risk business disruption and unexpected architectural rework.",
      "Devopstrio executes structured, low-risk AWS migrations following the AWS Migration Acceleration Program (MAP) methodology. We utilize AWS Application Migration Service (MGN) and Database Migration Service (DMS) to replicate workloads continuously, conducting non-disruptive test failovers before final production cutover.",
    ],
    challenges: [
      "Hidden application dependencies risking service outages during cloud transition.",
      "Fear of lengthy cutover windows disrupting revenue-generating business operations.",
      "Complex database migrations requiring zero transactional data loss.",
    ],
    solutionHeading: "Methodical AWS Migration Framework",
    solutionDescription:
      "We provide end-to-end migration management across discovery, landing zone preparation, continuous replication, and cutover execution.",
    differentiatorBullets: [
      "Continuous block-level replication using AWS MGN with zero impact on running source systems",
      "Automated test cutovers validating network connectivity, application performance, and data integrity",
      "Database migration with continuous replication using AWS Database Migration Service (DMS)",
    ],
    capabilities: [
      { number: "01", title: "Discovery & Wave Planning", description: "Agentless discovery of server inventory, utilization metrics, and application dependencies.", deliverables: ["Application dependency map", "Migration readiness assessment", "Wave planning schedule"] },
      { number: "02", title: "Landing Zone Preparation", description: "Deploying secure AWS Control Tower landing zones with VPC networking and IAM controls prior to migration.", deliverables: ["Multi-account structure", "Direct Connect / VPN connectivity", "Security guardrails setup"] },
      { number: "03", title: "Replication & Cutover Execution", description: "Continuous background data replication and scheduled out-of-hours cutovers.", deliverables: ["Test failover validation", "Zero-data-loss production cutover", "30-day post-migration hypercare"] },
    ],
    inclusions: [
      { title: "Migration Phases", description: "Comprehensive transition coverage.", items: ["Inventory discovery & TCO modeling", "Pilot wave execution", "Production wave migrations", "Post-migration hypercare support"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess & Mobilize", description: "Discovery, dependency mapping, and business case justification.", outcome: "Detailed Migration Strategy & Waves." },
      { step: "02", title: "Ready & Pilot", description: "Landing zone deployment and pilot workload migration.", outcome: "Validated AWS operational foundation." },
      { step: "03", title: "Migrate & Modernize", description: "Production wave execution and handoff to 24/7 managed operations.", outcome: "Fully migrated, resilient AWS estate." },
    ],
    techGroups: [
      { groupName: "Migration Tools", technologies: ["AWS Application Migration Service (MGN)", "AWS Database Migration Service (DMS)", "AWS Application Discovery Service"] },
      { groupName: "Automation", technologies: ["Terraform", "CloudFormation", "Python", "AWS CLI"] },
    ],
    benefits: [
      { metric: "Zero", label: "Data Loss", description: "Continuous replication safeguards all transaction logs.", classification: "contractual" },
      { metric: "100%", label: "Rollback Ready", description: "Proven rollback procedures for every cutover wave.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Low-risk migration of core financial systems under strict regulatory audit.", complianceTags: ["FCA", "ISO 27001"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does AWS Application Migration Service (MGN) minimize downtime?", answer: "AWS MGN performs continuous block-level data replication in the background while your source servers remain live. The final cutover takes only minutes to shut down the source, sync final delta changes, and launch the AWS instances." },
    ],
    businessChallenges: ["Downtime risks", "Legacy hardware dependency", "Cloud skill gaps"],
    devopstrioSolution: "Structured AWS MGN framework ensuring zero data loss and minimal cutover windows.",
    scopeOfServices: [{ title: "Discovery & Planning", description: "Estate inventory and wave scheduling." }],
    keyCapabilities: ["AWS MGN", "Continuous Data Sync", "Rollback Playbooks"],
    technologies: ["AWS MGN", "AWS DMS", "Terraform"],
    businessBenefits: [{ metric: "Zero", label: "Data Loss", description: "Ensured through continuous replication." }],
    relatedServices: ["application-modernisation", "managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "aws-application-modernisation",
    slug: "application-modernisation",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Application Modernisation",
    category: "cloud",
    badge: "Cloud-Native Refactoring",
    iconName: "Layers",
    shortDescription:
      "Refactoring applications for AWS using containers on ECS and EKS, Lambda, API Gateway, Step Functions, event-driven messaging and managed databases, one service at a time.",
    slaTier: "Modernisation Programme - Iterative Delivery",
    seoTitle: "AWS Application Modernisation UK | Devopstrio",
    seoDescription:
      "AWS application modernisation UK. Refactor to containers, Lambda and event-driven services with ECS, EKS, Step Functions, EventBridge and managed databases.",
    heroHeadline: "AWS Application Modernisation, One Service at a Time",
    heroSubheadline:
      "We refactor applications into containers, serverless functions and event-driven services on AWS, using the strangler fig pattern so the business keeps running while the architecture changes.",
    heroCtas: {
      primary: { label: "Request a Modernisation Assessment", href: "/request-it-assessment" },
      secondary: { label: "Discuss Your Application Portfolio", href: "/request-consultation" },
    },
    claims: [
      { value: "Incremental", label: "Strangler Fig Delivery", classification: "operational", disclaimer: "Functionality moved service by service behind a routing layer, avoiding big-bang rewrites.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Open container standards, infrastructure as code and documented designs you own.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all source code, pipelines and AWS accounts.", approved: true },
      { value: "24/7/365", label: "Post-Release Support", classification: "operational", disclaimer: "Modernised services can be handed to our 24/7 AWS managed operations.", approved: true },
    ],
    overviewParagraphs: [
      "Moving an application to EC2 unchanged is often the right first step, but it does not change how the application scales, deploys or fails. Monoliths on virtual machines still need large release windows, scale as one unit and tie teams together. Modernisation changes the application itself so it can take advantage of managed AWS services.",
      "Devopstrio refactors applications after or instead of a rehost. We break monoliths into services running on Amazon ECS, Amazon EKS or AWS Fargate, move suitable workloads to AWS Lambda, expose them through Amazon API Gateway, coordinate processes with AWS Step Functions and decouple them with Amazon EventBridge, SQS and SNS. Data moves to managed databases such as Amazon Aurora and DynamoDB. Discovery, wave planning and data-centre exit sit with our AWS cloud migration service.",
    ],
    challenges: [
      "Monolithic applications need long release windows, so small changes wait weeks to reach production.",
      "The whole application must scale together, wasting capacity on components that are rarely busy.",
      "Tightly coupled components mean one failure or slow dependency takes down the entire service.",
      "Commercial database licensing and self-managed servers consume budget and engineering time.",
    ],
    solutionHeading: "Modernise Incrementally, Without a Big-Bang Rewrite",
    solutionDescription:
      "We choose the right target for each component, containers, serverless or managed service, and move functionality gradually behind a routing layer, so value is delivered early and risk stays contained throughout the programme.",
    differentiatorBullets: [
      "Strangler fig delivery behind API Gateway or an Application Load Balancer, retiring the monolith piece by piece",
      "Compute choice made per component: ECS, EKS, Fargate or Lambda, based on runtime, scale and team skills",
      "Event-driven designs with EventBridge, SQS and SNS to decouple services and absorb load spikes",
      "Database modernisation to Aurora or DynamoDB, using AWS DMS and Babelfish for Aurora PostgreSQL where they fit",
    ],
    capabilities: [
      {
        number: "01",
        title: "Portfolio Assessment and Decomposition",
        description: "Analysing application code, dependencies and domains to identify service boundaries, choose modernisation targets and sequence the work, using tools such as AWS Transform where appropriate.",
        deliverables: ["Application modernisation scorecard", "Domain and service boundary map", "Sequenced modernisation roadmap"],
      },
      {
        number: "02",
        title: "Containerisation on ECS and EKS",
        description: "Packaging services as containers and running them on Amazon ECS or Amazon EKS, with AWS Fargate for serverless capacity, Amazon ECR for images and CI/CD pipelines for automated release.",
        deliverables: ["Container images and task or pod definitions", "ECS or EKS service configuration as code", "Automated build and deployment pipeline"],
      },
      {
        number: "03",
        title: "Serverless and Event-Driven Design",
        description: "Building APIs with Amazon API Gateway and AWS Lambda, orchestrating workflows with AWS Step Functions and decoupling services through Amazon EventBridge, SQS and SNS.",
        deliverables: ["Serverless API and function code", "Step Functions workflow definitions", "Event schema and messaging design"],
      },
      {
        number: "04",
        title: "Managed Database Modernisation",
        description: "Moving data from self-managed or commercial databases to Amazon Aurora, Amazon RDS or Amazon DynamoDB, using AWS DMS and DMS Schema Conversion for migration and schema change.",
        deliverables: ["Target data model and engine selection", "Schema conversion and migration runbook", "Data validation and cutover plan"],
      },
    ],
    inclusions: [
      { title: "Assess", description: "Choosing what to modernise and how.", items: ["Application and dependency analysis", "Domain-driven service boundaries", "Target compute and data selection", "Business case and sequencing"] },
      { title: "Refactor", description: "Building the modern architecture.", items: ["Containers on ECS, EKS or Fargate", "Lambda functions behind API Gateway", "Step Functions orchestration", "EventBridge, SQS and SNS messaging"] },
      { title: "Run", description: "Operating what has been built.", items: ["CI/CD pipelines and infrastructure as code", "Observability with CloudWatch and AWS X-Ray", "Monolith retirement plan", "Hand-off to 24/7 managed operations"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Assess and Prioritise", description: "Analysing the application portfolio, identifying service boundaries and selecting the first components to extract.", outcome: "Modernisation roadmap with an agreed first slice." },
      { step: "02", title: "Strangle and Refactor", description: "Routing traffic through a facade, building new services on containers or serverless, and moving functionality from the monolith in increments.", outcome: "Production services delivered early and expanded iteratively." },
      { step: "03", title: "Retire and Operate", description: "Decommissioning replaced monolith components and legacy databases, and moving services into managed operations.", outcome: "Cloud-native application with independent releases and scaling." },
    ],
    techGroups: [
      { groupName: "Containers and Compute", technologies: ["Amazon ECS", "Amazon EKS", "AWS Fargate", "AWS Lambda"] },
      { groupName: "Integration and Orchestration", technologies: ["Amazon API Gateway", "AWS Step Functions", "Amazon EventBridge", "Amazon SQS and Amazon SNS"] },
      { groupName: "Data and Modernisation Tooling", technologies: ["Amazon Aurora", "Amazon DynamoDB", "AWS DMS and DMS Schema Conversion", "AWS Transform"] },
    ],
    benefits: [
      { metric: "Independent", label: "Service Releases", description: "Teams deploy their own services through automated pipelines without coordinating a full-application release.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open container standards and infrastructure as code that your teams own and can maintain.", classification: "operational" },
      { metric: "100%", label: "Code Ownership", description: "All source code, pipelines and designs are delivered into your repositories and accounts.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Incremental modernisation of core and customer-facing systems, keeping services available and changes auditable throughout.", complianceTags: ["FCA", "PCI DSS"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Refactoring clinical and research applications into event-driven services that integrate cleanly with other systems.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Breaking monoliths into services that scale per tenant and release independently, using containers and serverless.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is application modernisation different from your AWS cloud migration service?", answer: "Cloud migration moves workloads to AWS, typically by rehosting or replatforming them in planned waves out of a data centre. Application modernisation changes the application itself, refactoring it into containers, serverless functions and event-driven services, either after a migration or as the migration route for a specific application." },
      { question: "What is the strangler fig pattern?", answer: "It is a way to replace a legacy application gradually. A routing layer, such as Amazon API Gateway or an Application Load Balancer, sits in front of the monolith. New services take over individual functions one at a time until the old application can be retired, avoiding a risky big-bang rewrite." },
      { question: "Should we use containers or Lambda?", answer: "It depends on the component. Lambda suits event-driven, short-running and spiky workloads. Containers on ECS, EKS or Fargate suit long-running services, steady traffic and applications with specific runtime needs. Most modernised applications use both." },
      { question: "Can you help us move off a commercial database?", answer: "Yes. We assess each database and, where it makes sense, migrate it to Amazon Aurora or Amazon RDS using AWS DMS and DMS Schema Conversion. For SQL Server applications, Babelfish for Aurora PostgreSQL can reduce the code changes needed." },
    ],
    businessChallenges: ["Slow monolithic releases", "Inefficient whole-application scaling", "Tightly coupled, fragile components"],
    devopstrioSolution: "Incremental AWS application modernisation using containers on ECS and EKS, Lambda, API Gateway, Step Functions, event-driven messaging and managed databases.",
    scopeOfServices: [{ title: "Application Refactoring", description: "Containers, serverless and event-driven services." }, { title: "Data Modernisation", description: "Migration to Aurora, RDS and DynamoDB." }],
    keyCapabilities: ["Containerisation on ECS and EKS", "Serverless with Lambda", "Event-Driven Architecture", "Strangler Fig Delivery"],
    technologies: ["Amazon ECS", "Amazon EKS", "AWS Lambda", "AWS Step Functions", "Amazon EventBridge"],
    businessBenefits: [{ metric: "Independent", label: "Service Releases", description: "Services deployed and scaled on their own schedule." }],
    relatedServices: ["cloud-migration", "container-management", "ci-cd-pipelines", "aurora-management"],
  },

  {
    id: "aws-security-management",
    slug: "security-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Security Management",
    category: "cybersecurity",
    badge: "Cloud Security Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "Enterprise AWS Security Hub management, Amazon GuardDuty threat detection, AWS WAF, IAM Identity Center governance, and 24/7 SOC surveillance.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "AWS Security Management UK | Devopstrio",
    seoDescription:
      "Managed AWS security services UK. 24/7 Amazon GuardDuty threat detection, AWS Security Hub, IAM governance, AWS WAF, and automated compliance posture.",
    heroHeadline: "AWS Security Management",
    heroSubheadline:
      "Continuous threat intelligence, Amazon GuardDuty surveillance, and Zero-Trust identity governance engineered by certified cloud security architects.",
    heroCtas: {
      primary: { label: "Request AWS Security Posture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule SOC Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Critical Threat Triage SLA", classification: "contractual", disclaimer: "24/7 continuous SOC surveillance and automated containment.", approved: true },
      { value: "100%", label: "Zero-Trust Alignment", classification: "operational", disclaimer: "IAM identity center, endpoint, and network access validation.", approved: true },
    ],
    overviewParagraphs: [
      "Securing Amazon Web Services requires deep visibility into API calls, identity entitlements, and network traffic. Cloud misconfigurations and exposed credentials can lead to data breaches within minutes if not continuously monitored.",
      "Devopstrio delivers 24/7 managed AWS security. We operate AWS Security Hub as a centralized posture dashboard, monitor threats with Amazon GuardDuty (including EKS, RDS, and S3 protection), deploy AWS WAF rules, and enforce least-privilege access using IAM Identity Center.",
    ],
    challenges: [
      "Inability to detect compromised AWS IAM credentials or anomalous API calls in real time.",
      "Overly broad IAM policies granting excessive permissions to users and service roles.",
      "Compliance audit failures due to unencrypted S3 buckets and unmanaged Security Groups.",
    ],
    solutionHeading: "24/7 Managed AWS Threat Defense",
    solutionDescription:
      "We deliver unified Cloud Security Posture Management (CSPM) and threat detection backed by our 24/7 Security Operations Centre.",
    differentiatorBullets: [
      "Turnkey Amazon GuardDuty threat monitoring covering EC2, S3, RDS, and EKS workloads",
      "Automated incident containment playbooks isolating compromised instances and revoking IAM sessions",
      "Continuous compliance mapping against CIS AWS Foundations Benchmark and ISO 27001",
    ],
    capabilities: [
      { number: "01", title: "Amazon GuardDuty & Security Hub Operations", description: "Continuous intelligent threat detection analyzing VPC Flow Logs, CloudTrail, and DNS logs.", deliverables: ["Automated GuardDuty threat triage", "Security Hub consolidated findings", "24/7 SOC incident escalation"] },
      { number: "02", title: "IAM Governance & Least Privilege Access", description: "Enforcing IAM Identity Center (SSO), temporary credentials, and automated permission boundary audits.", deliverables: ["IAM credential rotation automation", "Permission boundary enforcement", "Access Analyzer auditing"] },
      { number: "03", title: "AWS WAF & Perimeter Shielding", description: "Deploying and managing AWS WAF web ACLs, rate limiting, and bot control across CloudFront and ALBs.", deliverables: ["Custom WAF rate-limiting rules", "Managed threat intelligence rulesets", "Automated IP blocking"] },
    ],
    inclusions: [
      { title: "Managed Security Services", description: "Core security operational deliverables.", items: ["Amazon GuardDuty 24/7 monitoring", "AWS Security Hub administration", "Weekly vulnerability reports", "Monthly executive compliance reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Security Baseline Audit", description: "Assessing current IAM roles, S3 bucket permissions, and Security Hub findings.", outcome: "AWS Security Posture & Gap Report." },
      { step: "02", title: "GuardDuty & WAF Deployment", description: "Enabling multi-account GuardDuty and deploying managed WAF rule sets.", outcome: "Fully operational cloud threat detection." },
      { step: "03", title: "24/7 SOC Surveillance", description: "Continuous monitoring, threat hunting, and automated containment.", outcome: "Rapid threat mitigation and audit readiness." },
    ],
    techGroups: [
      { groupName: "SIEM & Detection", technologies: ["Amazon GuardDuty", "AWS Security Hub", "AWS CloudTrail", "Amazon Detective"] },
      { groupName: "Identity & Perimeter", technologies: ["AWS IAM Identity Center", "AWS WAF", "AWS Shield", "AWS KMS"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Threat Triage SLA", description: "Rapid response to critical cloud alerts.", classification: "contractual" },
      { metric: "100%", label: "CIS Benchmark", description: "Compliance with CIS AWS Foundations.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "FCA and PCI-DSS compliant cloud security monitoring.", complianceTags: ["FCA", "ISO 27001", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does Devopstrio contain active threats detected by Amazon GuardDuty?", answer: "When GuardDuty detects high-severity events (such as cryptocurrency mining or credential exfiltration), our automated EventBridge playbooks isolate the affected EC2 instance or revoke the IAM session within seconds." },
    ],
    businessChallenges: ["Cloud breaches", "IAM sprawl", "Compliance audit failures"],
    devopstrioSolution: "24/7 GuardDuty and Security Hub management providing continuous threat containment.",
    scopeOfServices: [{ title: "Threat Detection", description: "24/7 GuardDuty alert surveillance." }],
    keyCapabilities: ["Amazon GuardDuty", "AWS Security Hub", "AWS WAF", "IAM Identity Center"],
    technologies: ["Amazon GuardDuty", "AWS Security Hub", "AWS WAF", "AWS KMS"],
    businessBenefits: [{ metric: "< 15m", label: "Triage SLA", description: "Immediate threat containment." }],
    relatedServices: ["threat-detection", "governance", "managed-services", "consulting-services", "devops-management"],
  },

  {
    id: "aws-threat-detection",
    slug: "threat-detection",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Threat Detection",
    category: "cybersecurity",
    badge: "Managed Detection and Response",
    iconName: "Radar",
    shortDescription:
      "24/7 managed detection and response on AWS: GuardDuty, Amazon Detective, Security Hub triage, Security Lake and automated containment with EventBridge and Lambda.",
    slaTier: "Managed Detection - P1 < 15 min",
    seoTitle: "AWS Threat Detection and MDR Services UK | Devopstrio",
    seoDescription:
      "Managed AWS threat detection UK. 24/7 GuardDuty monitoring, Amazon Detective investigations, Security Hub triage, Security Lake and automated response.",
    heroHeadline: "AWS Threat Detection: 24/7 Managed Detection and Response",
    heroSubheadline:
      "Our SOC analysts monitor GuardDuty, Inspector and Security Hub findings around the clock, investigate them with Amazon Detective and contain confirmed threats through tested, automated playbooks.",
    heroCtas: {
      primary: { label: "Request an AWS Detection Coverage Review", href: "/request-it-assessment" },
      secondary: { label: "Book an MDR Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Threat Triage SLA", classification: "contractual", disclaimer: "Contractual response time for critical-severity findings, measured from alert to analyst engagement.", approved: true },
      { value: "24/7/365", label: "SOC Coverage", classification: "operational", disclaimer: "Continuous monitoring and triage by the Devopstrio Security Operations Centre.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Detection tooling, findings and logs remain in AWS accounts you own.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Built on native AWS security services and open OCSF data in Security Lake.", approved: true },
    ],
    overviewParagraphs: [
      "Enabling GuardDuty and Security Hub is straightforward. Acting on what they report is not. Most AWS estates generate a steady stream of findings, and without trained analysts watching them around the clock, real compromises such as leaked access keys, crypto-mining or data exfiltration from S3 sit unnoticed among low-value alerts.",
      "Devopstrio provides managed detection and response for AWS. We configure GuardDuty across your organisation, including Runtime Monitoring and Malware Protection, centralise findings in Security Hub, retain security telemetry in Amazon Security Lake, investigate with Amazon Detective and run automated containment through EventBridge and Lambda. Posture, identity governance and compliance controls sit with our AWS governance and security management services.",
    ],
    challenges: [
      "Security Hub and GuardDuty findings pile up with no one triaging them out of hours.",
      "Analysts lack the context to tell a real credential compromise from benign automation.",
      "Response to confirmed incidents relies on manual console work, wasting critical minutes.",
      "Security logs are scattered across accounts and Regions, making investigations slow and incomplete.",
    ],
    solutionHeading: "Detection, Investigation and Response as a Managed Service",
    solutionDescription:
      "We tune AWS-native detection to your environment, triage every relevant finding with a human analyst and execute agreed response playbooks, so threats are contained quickly and every action is recorded.",
    differentiatorBullets: [
      "Organisation-wide GuardDuty with Runtime Monitoring for EC2, ECS and EKS, plus Malware Protection for EC2 and S3",
      "Analyst-led triage and investigation using Amazon Detective behaviour graphs and CloudTrail evidence",
      "Pre-approved containment playbooks built on EventBridge, Lambda and Systems Manager",
      "Security telemetry normalised to OCSF in Amazon Security Lake, queryable for threat hunting and retained in your accounts",
    ],
    capabilities: [
      {
        number: "01",
        title: "GuardDuty Deployment and Tuning",
        description: "Enabling GuardDuty through a delegated administrator account across all accounts and Regions, with protection plans selected for your workloads and suppression rules to cut noise.",
        deliverables: ["Organisation-wide GuardDuty configuration", "Runtime Monitoring and Malware Protection coverage map", "Suppression and trusted IP list tuning"],
      },
      {
        number: "02",
        title: "24/7 Findings Triage and Investigation",
        description: "SOC analysts triage GuardDuty, Inspector and Security Hub findings, then use Amazon Detective and CloudTrail Lake to establish scope, root cause and affected resources.",
        deliverables: ["Severity-based triage against agreed SLAs", "Incident investigation reports", "Escalation to your nominated contacts"],
      },
      {
        number: "03",
        title: "Automated Response Playbooks",
        description: "Codified containment actions triggered by EventBridge rules and executed by Lambda or Systems Manager Automation, such as isolating instances, revoking sessions and quarantining S3 objects.",
        deliverables: ["Response playbook library agreed with your team", "Infrastructure-as-code deployment of playbooks", "Quarterly playbook testing"],
      },
      {
        number: "04",
        title: "Security Lake and Threat Hunting",
        description: "Centralising CloudTrail, VPC Flow Logs, Route 53 resolver logs and Security Hub findings in Amazon Security Lake, and running hypothesis-led hunts with Amazon Athena or your SIEM.",
        deliverables: ["Security Lake configuration and retention policy", "Monthly threat hunt summary", "SIEM integration where required"],
      },
    ],
    inclusions: [
      { title: "Detect", description: "Coverage across the AWS estate.", items: ["GuardDuty with Runtime Monitoring and Malware Protection", "Amazon Inspector vulnerability findings for EC2, ECR and Lambda", "Security Hub finding aggregation across accounts and Regions", "Amazon Security Lake log collection"] },
      { title: "Respond", description: "Analyst-led triage and containment.", items: ["24/7/365 SOC triage", "Amazon Detective investigations", "Automated containment via EventBridge and Lambda", "Incident reports with root cause and remediation steps"] },
      { title: "Improve", description: "Reducing noise and closing gaps.", items: ["Monthly detection and incident review", "Suppression and tuning updates", "Quarterly playbook tests", "Detection coverage gap reporting"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Detection Coverage Assessment", description: "Reviewing GuardDuty, Inspector, Security Hub and logging coverage across every account and Region, and mapping gaps to MITRE ATT&CK for Cloud.", outcome: "Detection coverage report and onboarding plan." },
      { step: "02", title: "Onboarding and Playbook Build", description: "Enabling delegated administration, configuring Security Lake, agreeing escalation paths and deploying response playbooks as code.", outcome: "Live detection pipeline with tested response actions." },
      { step: "03", title: "24/7 Managed Detection and Response", description: "Continuous triage, investigation, containment and monthly tuning of detections and playbooks.", outcome: "Threats contained quickly with a full audit trail." },
    ],
    techGroups: [
      { groupName: "Detection", technologies: ["Amazon GuardDuty", "Amazon Inspector", "AWS Security Hub", "Amazon Macie"] },
      { groupName: "Investigation and Telemetry", technologies: ["Amazon Detective", "Amazon Security Lake", "AWS CloudTrail Lake", "Amazon Athena"] },
      { groupName: "Automated Response", technologies: ["Amazon EventBridge", "AWS Lambda", "AWS Systems Manager Automation", "AWS Step Functions"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Triage SLA", description: "Critical findings are picked up by an analyst within contractual response times, day or night.", classification: "contractual" },
      { metric: "24/7/365", label: "Analyst Coverage", description: "Findings are triaged by people around the clock, not left in a dashboard.", classification: "operational" },
      { metric: "Tested", label: "Response Playbooks", description: "Containment actions are exercised quarterly so they work when needed.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Round-the-clock detection and documented incident handling that support FCA operational resilience and PCI DSS monitoring requirements on AWS.", complianceTags: ["FCA", "PCI DSS", "DORA"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Monitoring for unauthorised access to patient and research data in S3 and RDS, with Macie and GuardDuty findings triaged and reported.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Runtime threat detection for EKS and ECS workloads and fast containment that protects multi-tenant platforms and customer trust.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your AWS security management service?", answer: "Security management covers the broader security programme, including posture, IAM and perimeter controls. Threat detection is focused on managed detection and response: watching GuardDuty, Inspector and Security Hub findings 24/7, investigating them and containing confirmed threats." },
      { question: "Which GuardDuty protection plans do you enable?", answer: "We select plans based on your workloads. Typically this includes S3 Protection, EKS Protection, Runtime Monitoring for EC2, ECS and EKS, Malware Protection for EC2 and S3, RDS Protection for Aurora, and Lambda Protection. We review cost and coverage with you before enabling each." },
      { question: "Will automated response actions affect production without our approval?", answer: "Only where you have pre-approved them. We agree each playbook with you and set whether it runs automatically, for example revoking an exposed access key, or waits for analyst or client approval, for example isolating a production instance." },
      { question: "Can you work with our existing SIEM?", answer: "Yes. Amazon Security Lake stores data in the open OCSF format, so findings and logs can be shared with SIEM tools such as Microsoft Sentinel, Splunk or Google Security Operations through subscriber access." },
    ],
    businessChallenges: ["Untriaged security findings", "Slow manual incident response", "Fragmented security logs"],
    devopstrioSolution: "24/7 managed detection and response on AWS using GuardDuty, Inspector, Security Hub, Amazon Detective, Security Lake and automated EventBridge and Lambda containment.",
    scopeOfServices: [{ title: "Detection and Triage", description: "24/7 analyst triage of GuardDuty, Inspector and Security Hub findings." }, { title: "Investigation and Response", description: "Amazon Detective investigations and automated containment playbooks." }],
    keyCapabilities: ["GuardDuty Runtime Monitoring", "Amazon Detective Investigations", "Automated Containment", "Security Lake Threat Hunting"],
    technologies: ["Amazon GuardDuty", "Amazon Detective", "AWS Security Hub", "Amazon Security Lake", "Amazon EventBridge"],
    businessBenefits: [{ metric: "< 15 min", label: "P1 Triage SLA", description: "Contractual analyst response to critical threats." }],
    relatedServices: ["security-management", "governance", "managed-services", "container-management"],
  },

  {
    id: "aws-governance",
    slug: "governance",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Governance",
    category: "cybersecurity",
    badge: "Multi-Account Governance",
    iconName: "Landmark",
    shortDescription:
      "Multi-account AWS governance with Organizations, Control Tower, Service Control Policies, IAM Identity Center, AWS Config and Audit Manager for audit-ready compliance.",
    slaTier: "Managed Governance - Monthly Reporting",
    seoTitle: "AWS Governance and Control Tower Services UK | Devopstrio",
    seoDescription:
      "Managed AWS governance UK. Control Tower landing zones, Service Control Policies, IAM Identity Center, AWS Config conformance packs and audit evidence.",
    heroHeadline: "AWS Governance: Guardrails for Every Account",
    heroSubheadline:
      "We design and operate the AWS Organizations structure, landing zone, preventive policies and continuous compliance checks that keep a growing estate controlled and audit-ready.",
    heroCtas: {
      primary: { label: "Request an AWS Governance Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a Landing Zone Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "Audit-ready", label: "Compliance Evidence", classification: "operational", disclaimer: "Continuous evidence collection through AWS Config and Audit Manager mapped to agreed frameworks.", approved: true },
      { value: "Monthly", label: "Governance Reporting", classification: "operational", disclaimer: "Monthly compliance, policy exception and account inventory reporting.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "You own the AWS Organization, management account and all governance configuration.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Governance defined as code using native AWS services; no proprietary control plane.", approved: true },
    ],
    overviewParagraphs: [
      "AWS estates rarely stay small. New teams, products and environments each want their own accounts, and without a deliberate structure that growth produces inconsistent controls, unmanaged root users, untagged resources and audit findings that take weeks to answer.",
      "Devopstrio designs and runs governance for multi-account AWS. We build the AWS Organizations hierarchy and Control Tower landing zone, apply Service Control Policies and Resource Control Policies, centralise access through IAM Identity Center, enforce tagging policies, and run AWS Config rules, conformance packs and Audit Manager to produce evidence for ISO 27001, CIS and NCSC Cloud Security Principles. Threat monitoring and incident response sit with our AWS threat detection service.",
    ],
    challenges: [
      "Accounts created ad hoc, with inconsistent baselines, logging and network configuration.",
      "No preventive controls to stop teams disabling CloudTrail, leaving approved Regions or creating public resources.",
      "Long-lived IAM users and access keys scattered across accounts instead of federated access.",
      "Audit evidence gathered manually from screenshots each year, with gaps discovered late.",
    ],
    solutionHeading: "Governance by Design, Enforced as Code",
    solutionDescription:
      "We put preventive, detective and proactive controls in place at the organisation level and manage them as code, so every new account starts compliant and drift is detected and reported continuously.",
    differentiatorBullets: [
      "Control Tower landing zone with Account Factory, centralised logging and a security tooling account",
      "Service Control Policies and Resource Control Policies version-controlled and deployed through pipelines",
      "Federated, short-lived access through IAM Identity Center with permission sets mapped to roles",
      "AWS Config conformance packs and Audit Manager assessments mapped to ISO 27001, CIS AWS Foundations and NCSC principles",
    ],
    capabilities: [
      {
        number: "01",
        title: "Landing Zone and Account Structure",
        description: "Designing the AWS Organizations OU hierarchy and deploying or remediating a Control Tower landing zone, with Account Factory for consistent, automated account vending.",
        deliverables: ["OU and account strategy document", "Control Tower landing zone configuration", "Account Factory or AFT account vending"],
      },
      {
        number: "02",
        title: "Preventive Guardrails and Policy Management",
        description: "Authoring and maintaining Service Control Policies, Resource Control Policies, declarative policies and tag policies, with Control Tower controls enabled per OU.",
        deliverables: ["Policy library in version control", "Region and service allow-lists", "Tag policy and tagging standard"],
      },
      {
        number: "03",
        title: "Identity and Access Governance",
        description: "Centralising workforce access in IAM Identity Center with your identity provider, defining permission sets, and running access reviews with IAM Access Analyzer.",
        deliverables: ["Permission set catalogue mapped to job roles", "Identity provider federation and SCIM provisioning", "Quarterly access review report"],
      },
      {
        number: "04",
        title: "Continuous Compliance and Audit Evidence",
        description: "Running AWS Config rules and conformance packs across the organisation, aggregating results, and using Audit Manager to collect evidence against your chosen frameworks.",
        deliverables: ["Organisation-wide Config aggregator", "Conformance packs mapped to ISO 27001, CIS and NCSC", "Audit Manager assessment reports"],
      },
    ],
    inclusions: [
      { title: "Structure", description: "A controlled account foundation.", items: ["AWS Organizations OU design", "Control Tower landing zone operations", "Account vending and baseline", "Centralised CloudTrail and Config logging"] },
      { title: "Control", description: "Preventive and access guardrails.", items: ["Service and Resource Control Policy management", "Tag policies and tagging enforcement", "IAM Identity Center permission sets", "Root user and break-glass access controls"] },
      { title: "Assure", description: "Evidence and reporting.", items: ["AWS Config rules and conformance packs", "Audit Manager framework assessments", "Monthly compliance and exception report", "Audit support for ISO 27001 and Cyber Essentials Plus"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Governance Baseline Review", description: "Assessing your Organizations structure, existing guardrails, identity model, logging and compliance posture against AWS best practice and your target frameworks.", outcome: "Governance gap analysis and target-state design." },
      { step: "02", title: "Landing Zone and Guardrail Rollout", description: "Deploying or remediating Control Tower, migrating accounts into the new OU structure, and enabling policies, Identity Center and Config conformance packs as code.", outcome: "Every account governed by consistent, enforced controls." },
      { step: "03", title: "Ongoing Governance Operations", description: "Managing account requests, policy changes and exceptions, reviewing access and compliance drift, and preparing audit evidence.", outcome: "A controlled estate with evidence available on demand." },
    ],
    techGroups: [
      { groupName: "Account Structure", technologies: ["AWS Organizations", "AWS Control Tower", "Account Factory for Terraform", "AWS Service Catalog"] },
      { groupName: "Policy and Identity", technologies: ["Service Control Policies", "Resource Control Policies", "AWS IAM Identity Center", "IAM Access Analyzer"] },
      { groupName: "Compliance and Evidence", technologies: ["AWS Config", "Config Conformance Packs", "AWS Audit Manager", "AWS Artifact"] },
    ],
    benefits: [
      { metric: "Audit-ready", label: "Compliance Posture", description: "Evidence for ISO 27001, CIS and NCSC is collected continuously rather than assembled before each audit.", classification: "operational" },
      { metric: "Monthly", label: "Governance Reporting", description: "Regular visibility of compliance status, policy exceptions and account inventory.", classification: "operational" },
      { metric: "100%", label: "Account Ownership", description: "Your organisation, management account and policies remain fully under your control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Segregated account structures, preventive controls and documented evidence that support FCA, PRA and DORA expectations for cloud governance.", complianceTags: ["FCA", "DORA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Region restrictions and encryption guardrails that keep patient and research data in approved UK locations, with evidence for DSPT submissions.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Automated account vending and consistent guardrails so engineering teams can move quickly while meeting SOC 2 and customer security questionnaires.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "We already have AWS accounts without Control Tower. Can you bring them under governance?", answer: "Yes. Control Tower can be set up in an existing organisation and existing accounts can be enrolled. We assess each account first, resolve conflicts such as existing Config recorders or CloudTrail trails, and enrol accounts in planned waves." },
      { question: "What is the difference between Service Control Policies and Resource Control Policies?", answer: "Service Control Policies limit what principals in your accounts can do. Resource Control Policies limit what can be done to resources in your accounts, including by principals outside your organisation. Using both creates a data perimeter around your estate." },
      { question: "Which compliance frameworks can you report against?", answer: "Commonly ISO 27001, the CIS AWS Foundations Benchmark, the AWS Foundational Security Best Practices standard and the NCSC Cloud Security Principles. Audit Manager and Config conformance packs can be extended with custom controls for internal policies." },
      { question: "Do you manage governance through the console or as code?", answer: "As code. Policies, permission sets, Config rules and account baselines are kept in version control and deployed through pipelines, so every change is reviewed and auditable." },
    ],
    businessChallenges: ["Uncontrolled account sprawl", "Inconsistent guardrails", "Manual audit evidence"],
    devopstrioSolution: "Managed AWS governance using Organizations, Control Tower, Service and Resource Control Policies, IAM Identity Center, AWS Config and Audit Manager, all defined as code.",
    scopeOfServices: [{ title: "Landing Zone and Guardrails", description: "Control Tower, OU structure, SCPs, RCPs and tag policies." }, { title: "Compliance and Access Governance", description: "Identity Center, Config conformance packs and Audit Manager evidence." }],
    keyCapabilities: ["Control Tower Landing Zones", "Service Control Policies", "IAM Identity Center", "Config Conformance Packs"],
    technologies: ["AWS Organizations", "AWS Control Tower", "AWS IAM Identity Center", "AWS Config", "AWS Audit Manager"],
    businessBenefits: [{ metric: "Audit-ready", label: "Compliance Evidence", description: "Continuous evidence collection across every account." }],
    relatedServices: ["security-management", "threat-detection", "infrastructure-as-code", "finops-services"],
  },

  {
    id: "aws-devops-management",
    slug: "devops-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS DevOps Services",
    category: "devops",
    badge: "Platform Engineering",
    iconName: "Terminal",
    shortDescription:
      "Enterprise AWS CodePipeline automation, GitHub Actions, Terraform & AWS CDK infrastructure automation, and developer platform engineering.",
    slaTier: "Platform Engineering",
    seoTitle: "AWS DevOps Services UK | Devopstrio",
    seoDescription:
      "Enterprise AWS DevOps management UK. Production CI/CD pipelines, Terraform and CloudFormation automation, ECS and EKS GitOps, and internal platforms.",
    heroHeadline: "AWS DevOps Services",
    heroSubheadline:
      "Accelerate release velocity, automate deployment governance, and standardize infrastructure with modern GitOps and Terraform automation.",
    heroCtas: {
      primary: { label: "Request DevOps Assessment", href: "/request-it-assessment" },
      secondary: { label: "Schedule Platform Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "10x", label: "Deployment Frequency", classification: "representative", disclaimer: "Enabled via standardized automated CI/CD release pipelines.", approved: true },
      { value: "100%", label: "Infrastructure as Code", classification: "operational", disclaimer: "Zero manual console changes; all resources declared in code.", approved: true },
    ],
    overviewParagraphs: [
      "Modern engineering organizations require automated, reliable deployment pipelines to deliver software at speed. Manual console edits, fragile build scripts, and unversioned infrastructure configs create bottlenecks and introduce production outages.",
      "Devopstrio manages and modernizes your AWS DevOps workflows. We build self-healing CI/CD pipelines, implement secure container registries (ECR), automate Infrastructure as Code with Terraform and AWS CDK, and manage auto-scaling build runners.",
    ],
    challenges: [
      "Slow, manual deployment processes delaying feature delivery to customers.",
      "Configuration drift caused by developers making direct AWS console edits.",
      "Lack of automated security scanning (SAST/DAST) in deployment pipelines.",
    ],
    solutionHeading: "Turnkey Platform Engineering",
    solutionDescription:
      "We establish secure, scalable developer platforms that empower your engineers to deploy safely with automated governance.",
    differentiatorBullets: [
      "Standardized multi-stage pipelines with automated approval gates and canary rollouts",
      "GitOps-driven infrastructure management using Terraform and AWS CDK",
      "Integrated pipeline security scanning using Amazon Inspector and Trivy",
    ],
    capabilities: [
      { number: "01", title: "CI/CD Pipeline Engineering", description: "Designing and maintaining production pipelines in AWS CodePipeline and GitHub Actions with automated testing.", deliverables: ["Multi-stage pipeline templates", "Automated artifact publishing", "Zero-downtime release strategies"] },
      { number: "02", title: "Infrastructure as Code (IaC) Automation", description: "Modular Terraform and AWS CDK architectures with automated state management and drift detection.", deliverables: ["Modular IaC component libraries", "Automated plan/apply pipelines", "Drift detection reporting"] },
      { number: "03", title: "DevSecOps & Supply Chain Security", description: "Embedding secret scanning, dependency analysis, and container vulnerability scanning into the build lifecycle.", deliverables: ["Automated SAST/SCA gate enforcement", "Container image signing (Cosign)", "AWS Secrets Manager integration"] },
    ],
    inclusions: [
      { title: "Platform Management", description: "Comprehensive DevOps operations.", items: ["AWS CodePipeline/GitHub Actions administration", "Build runner pool management", "Pipeline troubleshooting support", "IaC repository maintenance"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "DevOps Maturity Assessment", description: "Auditing release frequency, pipeline reliability, and security gates.", outcome: "DevOps Modernization Roadmap." },
      { step: "02", title: "Pipeline Standardization", description: "Implementing modular IaC and reusable CI/CD pipeline templates.", outcome: "Automated, secure build and deployment workflows." },
      { step: "03", title: "Ongoing Platform SRE", description: "Managing runner infrastructure, pipeline monitoring, and continuous optimization.", outcome: "Rapid, zero-friction software delivery." },
    ],
    techGroups: [
      { groupName: "DevOps & CI/CD", technologies: ["AWS CodePipeline", "AWS CodeBuild", "GitHub Actions", "GitLab CI"] },
      { groupName: "IaC & Automation", technologies: ["Terraform", "Terragrunt", "AWS CDK", "CloudFormation"] },
      { groupName: "Containers & Registries", technologies: ["Amazon ECR", "Docker", "Helm"] },
    ],
    benefits: [
      { metric: "10x", label: "Release Velocity", description: "Accelerate software delivery to production.", classification: "representative" },
      { metric: "Zero", label: "Configuration Drift", description: "100% Infrastructure as Code enforcement.", classification: "operational" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Continuous delivery architectures for high-velocity software engineering.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Do you support GitHub Actions as well as native AWS CodePipeline?", answer: "Yes. We support both AWS native tools (CodePipeline, CodeBuild) and modern Git-native platforms like GitHub Actions and GitLab CI." },
    ],
    businessChallenges: ["Manual releases", "Deployment failures", "Inconsistent infrastructure"],
    devopstrioSolution: "Managed platform engineering delivering automated AWS CodePipeline, GitHub Actions, and production-ready Terraform and AWS CDK IaC.",
    scopeOfServices: [{ title: "Pipeline Management", description: "CI/CD build and release automation." }],
    keyCapabilities: ["AWS CodePipeline", "GitHub Actions", "Terraform / CDK", "DevSecOps"],
    technologies: ["CodePipeline", "Terraform", "AWS CDK", "GitHub Actions"],
    businessBenefits: [{ metric: "10x", label: "Release Speed", description: "Automated delivery pipelines." }],
    relatedServices: ["ci-cd-pipelines", "infrastructure-as-code", "kubernetes-management", "managed-services", "security-management"],
  },

  {
    id: "aws-ci-cd-pipelines",
    slug: "ci-cd-pipelines",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS CI/CD Pipelines",
    category: "devops",
    badge: "Release Engineering",
    iconName: "GitBranch",
    shortDescription:
      "Build, test and release pipelines for AWS using CodePipeline, CodeBuild, CodeDeploy or GitHub Actions and GitLab with OIDC, plus blue/green and canary deployments.",
    slaTier: "Platform Engineering - Business Hours and On-call",
    seoTitle: "AWS CI/CD Pipeline Services UK | Devopstrio",
    seoDescription:
      "Managed AWS CI/CD UK. CodePipeline, CodeBuild and GitHub Actions with OIDC, blue/green and canary releases, ECR, CodeArtifact and DORA metrics.",
    heroHeadline: "AWS CI/CD Pipelines: Safer, More Frequent Releases",
    heroSubheadline:
      "We build and run the pipelines that take code from commit to production on AWS, with security scanning, progressive delivery and automatic rollback built in.",
    heroCtas: {
      primary: { label: "Request a Pipeline Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a Release Engineering Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero", label: "Long-lived Cloud Keys in CI", classification: "operational", disclaimer: "Pipelines authenticate to AWS with OIDC federation and short-lived role credentials.", approved: true },
      { value: "Monthly", label: "DORA Metrics Reporting", classification: "operational", disclaimer: "Deployment frequency, lead time, change failure rate and recovery time reported monthly.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Pipelines, artefacts and repositories remain in accounts and organisations you own.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Pipeline definitions held in your repositories using AWS-native or Git-native tooling.", approved: true },
    ],
    overviewParagraphs: [
      "Releasing software to AWS often depends on a handful of hand-built pipelines, static access keys stored as CI secrets and deployment steps that only one engineer understands. Releases become infrequent and risky, and when a deployment fails, rolling back is manual and slow.",
      "Devopstrio designs, builds and operates CI/CD pipelines for AWS workloads. We work with CodePipeline, CodeBuild and CodeDeploy or with GitHub Actions and GitLab CI connected to AWS through OIDC, implement blue/green and canary releases for ECS, EKS, Lambda and EC2, manage artefacts in ECR and CodeArtifact, embed security scanning and report DORA metrics. Infrastructure provisioning code and its workflows sit with our AWS infrastructure as code service.",
    ],
    challenges: [
      "Static AWS access keys stored in CI systems, creating a standing credential exposure risk.",
      "All-at-once deployments with no automated rollback, so failed releases cause outages.",
      "Each team maintains its own pipeline scripts, with no shared templates or standards.",
      "No reliable measure of delivery performance to show whether changes are improving it.",
    ],
    solutionHeading: "Standardised Pipelines with Progressive Delivery",
    solutionDescription:
      "We provide reusable, secure pipeline templates and deployment strategies that teams adopt quickly, then operate and improve them with you based on measured delivery performance.",
    differentiatorBullets: [
      "OIDC federation from GitHub Actions and GitLab to scoped IAM roles, removing static keys from CI",
      "Blue/green and canary deployments with CloudWatch alarm-based automatic rollback",
      "Signed, scanned artefacts in Amazon ECR and AWS CodeArtifact with retention and promotion policies",
      "DORA metrics captured from pipeline data and reviewed with engineering leads",
    ],
    capabilities: [
      {
        number: "01",
        title: "Pipeline Design and Templates",
        description: "Building reusable pipeline templates in CodePipeline V2, GitHub Actions reusable workflows or GitLab CI components, covering build, test, packaging and promotion across environments.",
        deliverables: ["Reusable pipeline template library", "Environment promotion and approval model", "Pipeline onboarding guide for teams"],
      },
      {
        number: "02",
        title: "Progressive Deployment Strategies",
        description: "Implementing blue/green and canary releases with CodeDeploy, ECS native blue/green, Argo Rollouts on EKS and Lambda traffic shifting, with automated rollback on alarm.",
        deliverables: ["Deployment strategy per workload type", "CloudWatch alarm-driven rollback configuration", "Feature flag integration with AWS AppConfig"],
      },
      {
        number: "03",
        title: "Artefact and Supply Chain Security",
        description: "Managing container images in ECR and packages in CodeArtifact, with SAST, dependency and image scanning, SBOM generation and image signing gating each release.",
        deliverables: ["ECR and CodeArtifact repository policies", "Security scanning gates in every pipeline", "Image signing and SBOM generation"],
      },
      {
        number: "04",
        title: "Pipeline Operations and DORA Metrics",
        description: "Operating runners and build infrastructure, resolving pipeline failures and reporting the four DORA metrics to track delivery performance over time.",
        deliverables: ["Managed CodeBuild and self-hosted runner fleets", "Pipeline failure triage and fixes", "Monthly DORA metrics report"],
      },
    ],
    inclusions: [
      { title: "Build", description: "Consistent, secure build stages.", items: ["CodeBuild or GitHub Actions and GitLab runners", "OIDC federation to IAM roles", "Unit, integration and security test stages", "Artefact publishing to ECR and CodeArtifact"] },
      { title: "Release", description: "Controlled promotion to production.", items: ["Environment promotion with approval gates", "Blue/green and canary deployments", "Automated rollback on CloudWatch alarms", "Release notes and change records"] },
      { title: "Operate", description: "Running and improving pipelines.", items: ["Pipeline monitoring and failure triage", "Runner capacity and cost management", "Template updates and version management", "Monthly DORA metrics review"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Delivery Pipeline Assessment", description: "Reviewing existing pipelines, credentials, deployment methods, test coverage and current delivery performance.", outcome: "Pipeline assessment with baseline DORA metrics and a prioritised plan." },
      { step: "02", title: "Template Build and Team Onboarding", description: "Building secure pipeline templates and deployment strategies, then migrating services onto them team by team.", outcome: "Standardised pipelines with OIDC, scanning and progressive delivery." },
      { step: "03", title: "Managed Pipeline Operations", description: "Operating runners and pipelines, fixing failures, maintaining templates and reviewing DORA metrics with engineering leads.", outcome: "Reliable releases and measurable delivery improvement." },
    ],
    techGroups: [
      { groupName: "CI/CD Platforms", technologies: ["AWS CodePipeline", "AWS CodeBuild", "GitHub Actions", "GitLab CI/CD"] },
      { groupName: "Deployment", technologies: ["AWS CodeDeploy", "Amazon ECS Blue/Green", "Argo Rollouts", "AWS AppConfig"] },
      { groupName: "Artefacts and Security", technologies: ["Amazon ECR", "AWS CodeArtifact", "Amazon Inspector", "Trivy", "Sigstore Cosign"] },
    ],
    benefits: [
      { metric: "Zero", label: "Static CI Credentials", description: "OIDC federation removes long-lived AWS access keys from your CI systems.", classification: "operational" },
      { metric: "Monthly", label: "DORA Reporting", description: "Delivery performance is measured and reviewed rather than assumed.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Pipeline code lives in your repositories using tools you can operate yourselves.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Approval gates, segregation of duties and auditable release records that support FCA change management and operational resilience expectations.", complianceTags: ["FCA", "DORA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Controlled, traceable releases for clinical and research applications, with scanning and change records that support DSPT and validation requirements.", complianceTags: ["NHS DSPT", "DCB0129"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Frequent, low-risk releases with canary deployments and automatic rollback that protect customer-facing SLAs.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Should we use CodePipeline or GitHub Actions?", answer: "Both work well on AWS. CodePipeline suits teams that want everything inside AWS accounts with IAM-based access. GitHub Actions or GitLab CI suit teams already working in those platforms. We often use Git-native CI for build and test, with OIDC to AWS for deployment." },
      { question: "How does OIDC remove the need for AWS access keys in CI?", answer: "The CI platform issues a short-lived identity token for each job. AWS trusts that token through an IAM OIDC identity provider and lets the job assume a narrowly scoped role, conditioned on the repository and branch, so no static keys are stored." },
      { question: "How do automated rollbacks work?", answer: "During a blue/green or canary deployment, CloudWatch alarms on error rate, latency or custom metrics are monitored. If an alarm fires, CodeDeploy, ECS or Argo Rollouts shifts traffic back to the previous version automatically." },
      { question: "Does this service include Terraform and infrastructure pipelines?", answer: "Infrastructure code, state management and plan and apply workflows are covered by our AWS infrastructure as code service. This service focuses on application build, test and release pipelines, and the two are designed to work together." },
    ],
    businessChallenges: ["Static CI credentials", "Risky manual releases", "Inconsistent pipelines"],
    devopstrioSolution: "Managed AWS CI/CD pipelines using CodePipeline, CodeBuild or GitHub Actions and GitLab with OIDC, progressive delivery, artefact security and DORA metrics.",
    scopeOfServices: [{ title: "Pipeline Engineering", description: "Reusable build, test and release templates with OIDC and scanning." }, { title: "Release Operations", description: "Blue/green and canary deployments, rollback and DORA reporting." }],
    keyCapabilities: ["OIDC Federation to AWS", "Blue/Green and Canary Releases", "Artefact Management", "DORA Metrics"],
    technologies: ["AWS CodePipeline", "AWS CodeBuild", "AWS CodeDeploy", "GitHub Actions", "Amazon ECR"],
    businessBenefits: [{ metric: "Monthly", label: "DORA Metrics", description: "Measured, reviewed delivery performance." }],
    relatedServices: ["devops-management", "infrastructure-as-code", "container-management", "kubernetes-management"],
  },

  {
    id: "aws-infrastructure-as-code",
    slug: "infrastructure-as-code",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Infrastructure as Code",
    category: "devops",
    badge: "IaC Engineering",
    iconName: "FileCode",
    shortDescription:
      "Terraform, OpenTofu, AWS CDK and CloudFormation for AWS: reusable modules, remote state, drift detection, policy as code and GitOps workflows for infrastructure change.",
    slaTier: "Platform Engineering - Business Hours and On-call",
    seoTitle: "AWS Infrastructure as Code Services UK | Devopstrio",
    seoDescription:
      "Managed AWS infrastructure as code UK. Terraform, OpenTofu, AWS CDK and CloudFormation modules, state management, drift detection and policy as code.",
    heroHeadline: "AWS Infrastructure as Code: Every Resource Defined, Reviewed and Versioned",
    heroSubheadline:
      "We build the modules, state management, policy checks and review workflows that make AWS infrastructure change predictable, repeatable and auditable.",
    heroCtas: {
      primary: { label: "Request an IaC Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book an IaC Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "100%", label: "Infrastructure as Code", classification: "operational", disclaimer: "All managed resources declared in code; console changes detected as drift. Figure as used on our AWS DevOps service.", approved: true },
      { value: "Monthly", label: "Drift Reporting", classification: "operational", disclaimer: "Scheduled drift detection with monthly reporting and remediation tracking.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "State, modules and repositories are held in accounts and organisations you own.", approved: true },
      { value: "Zero", label: "Vendor Lock-in", classification: "operational", disclaimer: "Open tooling such as Terraform, OpenTofu and AWS CDK, with code you keep.", approved: true },
    ],
    overviewParagraphs: [
      "Many AWS estates are only partly in code. Some resources were built in the console, others by scripts, and Terraform state files are shared by hand or stored on laptops. Changes are hard to review, environments drift apart and nobody is sure whether the code still matches what is running.",
      "Devopstrio builds and maintains infrastructure as code for AWS. We work in Terraform, OpenTofu, AWS CDK and CloudFormation, creating versioned module libraries, secure remote state, scheduled drift detection and policy-as-code checks with OPA and Checkov, all delivered through pull request review and GitOps workflows. Application build and release pipelines sit with our AWS CI/CD pipelines service.",
    ],
    challenges: [
      "Resources created in the console with no code, making environments impossible to reproduce.",
      "Terraform state stored inconsistently, with lock conflicts and the risk of corruption or loss.",
      "Copy-pasted code across teams instead of shared, versioned modules.",
      "Insecure or non-compliant configurations reaching production because nothing checks plans before apply.",
    ],
    solutionHeading: "Infrastructure Change Through Code Review",
    solutionDescription:
      "We make code the single route for infrastructure change: shared modules, protected state, automated policy checks on every plan and a reviewed, auditable apply process.",
    differentiatorBullets: [
      "Versioned module libraries for Terraform, OpenTofu and AWS CDK published to a private registry",
      "Remote state in S3 with native locking, encryption, versioning and least-privilege access",
      "Policy as code with OPA and Checkov evaluated on every plan before apply",
      "Scheduled drift detection with reporting and controlled remediation",
    ],
    capabilities: [
      {
        number: "01",
        title: "Module Engineering and Registries",
        description: "Designing reusable Terraform and OpenTofu modules, AWS CDK constructs and CloudFormation templates for common patterns, published to a private module registry with semantic versioning.",
        deliverables: ["Module library for networking, compute, data and security", "Private module registry and versioning policy", "Module documentation and usage examples"],
      },
      {
        number: "02",
        title: "State Management and Import",
        description: "Moving state to secure remote backends, splitting oversized state, and importing console-built resources into code with Terraform import blocks or CloudFormation resource import.",
        deliverables: ["S3 remote state with locking and encryption", "State structure per account and environment", "Import of unmanaged resources into code"],
      },
      {
        number: "03",
        title: "Policy as Code and IaC Review",
        description: "Running Checkov, OPA and tflint on every pull request, with peer review of plans by our engineers and enforcement of security, cost and tagging rules before apply.",
        deliverables: ["Policy library for security, tagging and cost", "Automated plan checks on pull requests", "IaC code review standards"],
      },
      {
        number: "04",
        title: "GitOps Workflows and Drift Detection",
        description: "Delivering plan and apply through pull request workflows with Atlantis, HCP Terraform or pipeline runners, and running scheduled drift detection with CloudFormation drift detection and Terraform plans.",
        deliverables: ["Pull request plan and apply workflow", "Scheduled drift detection jobs", "Monthly drift and remediation report"],
      },
    ],
    inclusions: [
      { title: "Code", description: "Reusable, versioned infrastructure code.", items: ["Terraform and OpenTofu modules", "AWS CDK constructs and CloudFormation templates", "Private module registry", "Module upgrades and provider version management"] },
      { title: "Control", description: "Safe, checked change.", items: ["Remote state management", "Checkov, OPA and tflint policy checks", "Peer review of infrastructure plans", "Role-based apply permissions"] },
      { title: "Operate", description: "Keeping code and reality aligned.", items: ["Pull request based GitOps workflows", "Scheduled drift detection", "Import of unmanaged resources", "Monthly IaC health report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "IaC Maturity Assessment", description: "Measuring how much of the estate is in code, reviewing state, module structure, tooling choices and change processes.", outcome: "IaC coverage report and target-state roadmap." },
      { step: "02", title: "Foundations and Codification", description: "Setting up remote state, module registry, policy checks and GitOps workflows, then importing priority unmanaged resources.", outcome: "A governed IaC platform with growing coverage." },
      { step: "03", title: "Managed IaC Operations", description: "Maintaining modules and provider versions, reviewing changes, running drift detection and supporting teams adopting the workflow.", outcome: "Predictable, auditable infrastructure change." },
    ],
    techGroups: [
      { groupName: "IaC Languages", technologies: ["Terraform", "OpenTofu", "AWS CDK", "AWS CloudFormation"] },
      { groupName: "Policy and Quality", technologies: ["Checkov", "Open Policy Agent", "tflint", "CloudFormation Guard"] },
      { groupName: "Workflow and State", technologies: ["Atlantis", "HCP Terraform", "Amazon S3 Remote State", "Terragrunt"] },
    ],
    benefits: [
      { metric: "100%", label: "Code-defined Resources", description: "Managed infrastructure is declared in code and changes are reviewed before they reach AWS.", classification: "operational" },
      { metric: "Monthly", label: "Drift Visibility", description: "Differences between code and running infrastructure are reported and resolved.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Open tooling and code that stays in your repositories.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Reviewed, versioned infrastructure change with policy checks that provide a clear audit trail for FCA and DORA change management requirements.", complianceTags: ["FCA", "DORA", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Reproducible, policy-checked environments that keep encryption, logging and UK data residency settings consistent across workloads.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Reusable modules that let teams create new environments or tenant stacks quickly and identically.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Terraform, OpenTofu, AWS CDK or CloudFormation: which should we use?", answer: "It depends on your team and estate. Terraform and OpenTofu suit multi-cloud teams and have a large module ecosystem. AWS CDK suits developers who prefer general-purpose languages. CloudFormation integrates natively with AWS services such as Control Tower and Service Catalog. We work with all four and can help you standardise." },
      { question: "Can you bring resources built in the console under code?", answer: "Yes. We use Terraform import blocks, OpenTofu import and CloudFormation resource import to adopt existing resources without recreating them, prioritising critical infrastructure first." },
      { question: "How do you detect and handle drift?", answer: "We run scheduled Terraform plans and CloudFormation drift detection against each environment. Detected drift is reported, investigated and either reverted to match code or brought into code through a reviewed change." },
      { question: "How is this different from your AWS CI/CD pipelines service?", answer: "This service covers infrastructure code: modules, state, policy checks and the plan and apply workflow. The CI/CD pipelines service covers application build, test and release. Many clients use both, sharing the same OIDC and approval model." },
    ],
    businessChallenges: ["Console-built infrastructure", "Unsafe state management", "Unchecked infrastructure changes"],
    devopstrioSolution: "Managed AWS infrastructure as code using Terraform, OpenTofu, AWS CDK and CloudFormation, with module registries, remote state, policy as code, drift detection and GitOps workflows.",
    scopeOfServices: [{ title: "Module and State Engineering", description: "Reusable modules, private registry and secure remote state." }, { title: "IaC Governance", description: "Policy as code, plan review, GitOps workflows and drift detection." }],
    keyCapabilities: ["Terraform and OpenTofu Modules", "AWS CDK and CloudFormation", "Policy as Code", "Drift Detection"],
    technologies: ["Terraform", "OpenTofu", "AWS CDK", "AWS CloudFormation", "Checkov"],
    businessBenefits: [{ metric: "100%", label: "Infrastructure as Code", description: "All managed resources declared, reviewed and versioned in code." }],
    relatedServices: ["devops-management", "ci-cd-pipelines", "governance", "infrastructure-management"],
  },

  {
    id: "aws-kubernetes-management",
    slug: "kubernetes-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "Amazon EKS Management",
    category: "devops",
    badge: "Cloud-Native Practice",
    iconName: "Boxes",
    shortDescription:
      "Production Amazon Elastic Kubernetes Service (EKS) cluster operations, zero-downtime upgrades, Karpenter intelligent autoscaling, and 24/7 container SRE.",
    slaTier: "Cloud-Native - P1 < 15 min",
    seoTitle: "Amazon EKS Kubernetes Management UK | Devopstrio",
    seoDescription:
      "Production Amazon Elastic Kubernetes Service (EKS) managed operations UK. Zero-downtime cluster upgrades, Karpenter autoscaling, and 24/7 container SRE.",
    heroHeadline: "Amazon EKS Managed Operations",
    heroSubheadline:
      "Production Amazon EKS cluster management, zero-downtime version upgrades, Karpenter autoscaling, and 24/7 container SRE reliability.",
    heroCtas: {
      primary: { label: "Request EKS Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Kubernetes Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "Zero Downtime", label: "Cluster Upgrades", classification: "operational", disclaimer: "Rolling upgrades with automated validation and node cordon/drain.", approved: true },
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for production cluster outages.", approved: true },
    ],
    overviewParagraphs: [
      "Running Kubernetes in production requires deep expertise in cluster networking, storage classes, security policies, and continuous lifecycle maintenance. As Kubernetes releases new versions every four months, falling behind risks end-of-support and security vulnerabilities.",
      "Devopstrio manages mission-critical Amazon EKS clusters. We handle zero-downtime control plane and managed node pool upgrades, optimize cluster autoscaling with Karpenter, enforce network policies (AWS VPC CNI), and secure container workloads with Amazon GuardDuty for EKS.",
    ],
    challenges: [
      "Fear of breaking production workloads during mandatory quarterly EKS version upgrades.",
      "High compute costs caused by inefficient pod resource requests and unoptimized node groups.",
      "Networking bottlenecks and IP exhaustion issues with default AWS VPC CNI configurations.",
    ],
    solutionHeading: "24/7 Production EKS Stewardship",
    solutionDescription:
      "We provide comprehensive operations for your Amazon EKS infrastructure, letting your developers focus entirely on writing application code.",
    differentiatorBullets: [
      "Automated blue/green and canary cluster upgrade validation eliminating downtime",
      "Karpenter intelligent node autoscaling provisioning optimal compute instances in seconds",
      "Integration of GitOps workflows using ArgoCD or Flux for automated application delivery",
    ],
    capabilities: [
      { number: "01", title: "Cluster Lifecycle & Version Upgrades", description: "Automated testing and execution of quarterly Kubernetes minor version upgrades with zero downtime.", deliverables: ["Pre-upgrade API deprecation audits", "Node cordon and drain validation", "Automated cluster rollback capabilities"] },
      { number: "02", title: "Karpenter Autoscaling & Spot Optimization", description: "Configuring Karpenter to provision right-sized compute nodes and leverage Spot instances for up to 70% cost savings.", deliverables: ["Workload rightsizing reports", "Spot instance node configurations", "Autoscaling latency tuning"] },
      { number: "03", title: "AWS Load Balancer Controller & Ingress", description: "Managing AWS Load Balancer Controller for automated ALB/NLB provisioning, cert-manager SSL automation, and external DNS.", deliverables: ["Automated ACM / cert-manager SSL certs", "WAF ingress protection", "Traffic routing rules"] },
    ],
    inclusions: [
      { title: "Managed EKS Deliverables", description: "End-to-end container cluster support.", items: ["24/7 cluster monitoring & alerting", "Node OS security patch management", "Backup & restore via Velero", "Monthly capacity & cost optimization"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Cluster Health Audit", description: "Assessing API deprecations, resource limits, and network architecture.", outcome: "EKS Health Scorecard." },
      { step: "02", title: "Baseline Standardization", description: "Upgrading to latest supported K8s version and hardening network policies.", outcome: "Production-ready, Well-Architected EKS foundation." },
      { step: "03", title: "24/7 Container SRE", description: "Continuous monitoring, automated node maintenance, and incident triage.", outcome: "99.99% container platform availability." },
    ],
    techGroups: [
      { groupName: "Kubernetes & Core", technologies: ["Amazon EKS", "Karpenter", "AWS VPC CNI", "Helm"] },
      { groupName: "GitOps & Ingress", technologies: ["ArgoCD", "Flux", "AWS Load Balancer Controller", "cert-manager"] },
      { groupName: "Observability & Security", technologies: ["Prometheus", "Grafana", "GuardDuty for EKS", "Velero"] },
    ],
    benefits: [
      { metric: "Zero", label: "Upgrade Downtime", description: "Rolling maintenance cycles with health verification.", classification: "operational" },
      { metric: "45%", label: "Compute Savings", description: "Karpenter intelligent autoscaling and Spot instances.", classification: "representative" },
    ],
    industries: [
      { name: "Technology & SaaS", description: "Scalable microservices infrastructure for cloud-native software products.", complianceTags: ["SOC 2", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How does Karpenter improve on traditional Cluster Autoscaler?", answer: "Karpenter observes unscheduled pods, evaluates their specific resource requirements, and bypasses node groups to launch the exact right-sized EC2 instance directly in under 45 seconds." },
    ],
    businessChallenges: ["Kubernetes complexity", "Version deprecations", "Runaway cluster costs"],
    devopstrioSolution: "Managed EKS operations ensuring zero-downtime upgrades and optimized cluster scaling.",
    scopeOfServices: [{ title: "Cluster Lifecycle", description: "Quarterly zero-downtime upgrades." }],
    keyCapabilities: ["Zero-Downtime Upgrades", "Karpenter Autoscaling", "GitOps", "GuardDuty for EKS"],
    technologies: ["Amazon EKS", "Karpenter", "ArgoCD", "Helm", "Prometheus"],
    businessBenefits: [{ metric: "Zero", label: "Downtime Upgrades", description: "Ensured by proven SRE processes." }],
    relatedServices: ["container-management", "devops-management", "managed-services", "security-management"],
  },

  {
    id: "aws-container-management",
    slug: "container-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Container Management",
    category: "devops",
    badge: "Managed Container Operations",
    iconName: "Container",
    shortDescription:
      "Managed Amazon ECS on EC2 and Fargate, App Runner and Amazon ECR: task definitions, service auto scaling, capacity providers, image scanning and Container Insights monitoring.",
    slaTier: "Container Platform - P1 < 15 min",
    seoTitle: "AWS Container Management UK | Amazon ECS | Devopstrio",
    seoDescription:
      "Managed AWS container operations UK. Amazon ECS on EC2 and Fargate, App Runner, ECR image scanning, service auto scaling and Container Insights.",
    heroHeadline: "Managed Amazon ECS, Fargate and Container Operations",
    heroSubheadline:
      "Run containers on AWS without operating Kubernetes. We manage your ECS clusters, Fargate services, container registries and scaling policies, with 24/7 monitoring and contractual P1 response.",
    heroCtas: {
      primary: { label: "Request an ECS Platform Review", href: "/request-it-assessment" },
      secondary: { label: "Speak with a Container Engineer", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for production container service outages under signed Enterprise SLA.", approved: true },
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Measured across managed multi-AZ ECS services and load balancers.", approved: true },
      { value: "24/7/365", label: "Container Operations Coverage", classification: "operational", disclaimer: "Continuous monitoring across London, US and India operations hubs.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all AWS accounts, clusters, registries and images.", approved: true },
    ],
    overviewParagraphs: [
      "Not every containerised workload needs Kubernetes. Amazon ECS, with EC2 or AWS Fargate capacity, runs production services with far less platform overhead, and AWS App Runner covers simple web services. But these platforms still need operating: task definitions drift, images go unscanned, scaling policies lag behind demand and capacity providers are left on defaults that waste money.",
      "Devopstrio runs your non-Kubernetes container estate on AWS. We manage ECS clusters on EC2 and Fargate, capacity providers and service auto scaling, Amazon ECR repositories with lifecycle policies and vulnerability scanning, App Runner services, and CloudWatch Container Insights monitoring. Amazon EKS clusters are covered by our Amazon EKS management service.",
    ],
    challenges: [
      "Task definitions copied by hand between environments, with inconsistent CPU, memory and IAM role settings.",
      "Amazon ECR repositories growing without lifecycle rules, holding unscanned and vulnerable images.",
      "ECS services that scale too slowly under load or stay over-provisioned overnight.",
      "Limited visibility into task-level CPU, memory and restart behaviour when incidents occur.",
    ],
    solutionHeading: "Container Operations Without the Kubernetes Overhead",
    solutionDescription:
      "We operate Amazon ECS, Fargate, App Runner and ECR as a managed platform, defined in code, monitored around the clock and tuned for both reliability and cost.",
    differentiatorBullets: [
      "Task definitions, services and capacity providers managed as Terraform or AWS CDK, not console changes",
      "Capacity provider strategies that blend Fargate, Fargate Spot and EC2 Auto Scaling groups per service",
      "Amazon ECR enhanced scanning with Amazon Inspector and lifecycle policies that keep registries clean",
      "Rolling and blue/green ECS deployments with deployment circuit breaker and automatic rollback",
    ],
    capabilities: [
      {
        number: "01",
        title: "Amazon ECS Cluster and Service Operations",
        description: "Running ECS clusters on EC2 and Fargate, maintaining task definitions, service configuration, ECS Service Connect and load balancer integration.",
        deliverables: ["Task definition standards and revision control", "Service Connect and ALB target group configuration", "ECS-optimised AMI patching for EC2 capacity"],
      },
      {
        number: "02",
        title: "Capacity Providers and Service Auto Scaling",
        description: "Designing capacity provider strategies and target tracking or step scaling policies so services meet demand without idle capacity.",
        deliverables: ["Fargate, Fargate Spot and EC2 capacity provider strategy", "Service auto scaling policies and thresholds", "Monthly utilisation and rightsizing report"],
      },
      {
        number: "03",
        title: "Amazon ECR Image Lifecycle and Scanning",
        description: "Managing repositories, lifecycle rules, cross-region replication and vulnerability scanning so only approved images reach production.",
        deliverables: ["ECR lifecycle policies per repository", "Amazon Inspector enhanced scanning and findings triage", "Image tag immutability and replication rules"],
      },
      {
        number: "04",
        title: "Container Observability and App Runner Services",
        description: "Instrumenting services with CloudWatch Container Insights, FireLens log routing and AWS X-Ray, and operating App Runner services where they fit.",
        deliverables: ["Container Insights dashboards and alarms", "FireLens log routing configuration", "App Runner service configuration and review"],
      },
    ],
    inclusions: [
      { title: "Platform Operations", description: "Day-to-day running of the container estate.", items: ["ECS cluster and service management", "EC2 container instance patching", "Task definition and IAM task role review", "App Runner service operations"] },
      { title: "Registry and Supply Chain", description: "Keeping images clean and current.", items: ["Amazon ECR repository management", "Lifecycle and retention policies", "Vulnerability scanning and remediation tickets", "Base image update cadence"] },
      { title: "Scaling and Monitoring", description: "Reliability and cost control.", items: ["Service auto scaling tuning", "Capacity provider optimisation", "Container Insights alarms and dashboards", "24/7 incident response"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Container Estate Assessment", description: "Reviewing ECS clusters, task definitions, ECR repositories, scaling policies and monitoring coverage.", outcome: "Container platform scorecard and remediation plan." },
      { step: "02", title: "Standardisation in Code", description: "Bringing clusters, services, capacity providers and registries under Infrastructure as Code with agreed standards.", outcome: "Consistent, version-controlled container platform." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Monitoring, patching, scaling reviews, image scanning triage and incident response.", outcome: "Reliable, cost-aware container services." },
    ],
    techGroups: [
      { groupName: "Container Platforms", technologies: ["Amazon ECS", "AWS Fargate", "AWS App Runner", "ECS Service Connect"] },
      { groupName: "Registry and Security", technologies: ["Amazon ECR", "Amazon Inspector", "AWS IAM Task Roles", "AWS Secrets Manager"] },
      { groupName: "Observability and Delivery", technologies: ["CloudWatch Container Insights", "AWS X-Ray", "FireLens", "Terraform / AWS CDK"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "P1 Incident SLA", description: "Senior container engineers respond to production service outages.", classification: "contractual" },
      { metric: "24/7/365", label: "Operational Coverage", description: "Continuous monitoring of tasks, services and deployments.", classification: "operational" },
      { metric: "Zero", label: "Vendor Lock-in", description: "Native AWS services and open container images, defined in code you own.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Scanned, immutable container images and least-privilege task roles that support FCA operational resilience and audit requirements.", complianceTags: ["FCA", "PCI-DSS", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Fargate-based services that isolate patient-data workloads per task, with logging and image provenance for assurance reviews.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "ECS services that scale with customer demand and use Fargate Spot where interruption is acceptable to protect margin.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Should we run Amazon ECS or Amazon EKS?", answer: "ECS suits teams that want a simpler, AWS-native container platform without managing Kubernetes. EKS suits teams that need the Kubernetes API, its ecosystem or portability across clouds. We assess your workloads and skills and can operate either; EKS is covered by our Amazon EKS management service." },
      { question: "When do you recommend Fargate over EC2 capacity?", answer: "Fargate removes host management and suits most services. EC2 capacity can be better for steady, high-utilisation workloads, GPU tasks or specific instance requirements. Many clients use a capacity provider strategy that mixes Fargate, Fargate Spot and EC2." },
      { question: "How do you keep container images secure?", answer: "We enable Amazon ECR enhanced scanning with Amazon Inspector, triage findings by severity, enforce tag immutability and lifecycle rules, and agree a cadence for rebuilding images on updated base images." },
      { question: "Do you support AWS App Runner?", answer: "Yes. We operate existing App Runner services and review whether each one is still the best fit, moving services to ECS on Fargate where they need more control over networking, scaling or deployment." },
    ],
    businessChallenges: ["Inconsistent task definitions", "Unscanned container images", "Poorly tuned service scaling"],
    devopstrioSolution: "Managed Amazon ECS, Fargate, App Runner and ECR operations with capacity provider tuning, image scanning and 24/7 Container Insights monitoring.",
    scopeOfServices: [{ title: "Container Platform Operations", description: "ECS, Fargate and App Runner service management." }, { title: "Registry Management", description: "ECR lifecycle policies and vulnerability scanning." }],
    keyCapabilities: ["Amazon ECS on EC2 and Fargate", "Capacity Providers", "ECR Image Scanning", "Container Insights"],
    technologies: ["Amazon ECS", "AWS Fargate", "Amazon ECR", "AWS App Runner", "CloudWatch Container Insights"],
    businessBenefits: [{ metric: "24/7/365", label: "Container Operations", description: "Continuous monitoring and incident response for container services." }],
    relatedServices: ["kubernetes-management", "ci-cd-pipelines", "devops-management", "application-modernisation"],
  },

  {
    id: "aws-database-management",
    slug: "database-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "Amazon RDS Management",
    category: "infrastructure",
    badge: "Database Operations",
    iconName: "Activity",
    shortDescription:
      "24/7 database administration for Amazon RDS, Aurora (PostgreSQL/MySQL), DynamoDB, automated performance tuning, index optimization, and multi-AZ failover.",
    slaTier: "Enterprise DBA - P1 < 15 min",
    seoTitle: "Amazon RDS Database Management UK | Devopstrio",
    seoDescription:
      "Managed AWS database administration UK. 24/7 DBA support for Amazon RDS, Aurora, DynamoDB, PostgreSQL, MySQL, automated backups, and read-replica tuning.",
    heroHeadline: "Amazon RDS Management",
    heroSubheadline:
      "24/7 DBA operations, automated performance tuning, query optimization, and multi-AZ high availability for Amazon RDS, Aurora, and DynamoDB.",
    heroCtas: {
      primary: { label: "Request Database Performance Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule DBA Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-AZ Aurora clusters and read replica auto-failover.", approved: true },
      { value: "< 15 min", label: "Critical DBA Triage", classification: "contractual", disclaimer: "Direct intervention by certified AWS Database Specialists.", approved: true },
    ],
    overviewParagraphs: [
      "Enterprise applications require fast, reliable database performance. Slow queries, unindexed tables, and locking bottlenecks degrade user experience and inflate cloud compute costs.",
      "Devopstrio provides dedicated 24/7 AWS database administration. We manage Amazon Aurora, Amazon RDS (PostgreSQL, MySQL, SQL Server, Oracle), and Amazon DynamoDB, handling index maintenance, read replica tuning, automated snapshots, and security hardening.",
    ],
    challenges: [
      "Frequent query timeouts and database deadlocks during peak business transactions.",
      "Lack of internal DBA specialists to monitor Performance Insights and optimize execution plans.",
      "Unverified snapshot restores risking data loss during outages.",
    ],
    solutionHeading: "24/7 Proactive Database Stewardship",
    solutionDescription:
      "We provide continuous telemetry monitoring, query performance insights, and automated maintenance to keep your databases operating at peak efficiency.",
    differentiatorBullets: [
      "Continuous query execution plan analysis via Amazon RDS Performance Insights",
      "Automated point-in-time restore (PITR) testing validating recovery capabilities",
      "Aurora Serverless v2 scaling matching compute capacity dynamically to workload demand",
    ],
    capabilities: [
      { number: "01", title: "Query Performance Tuning & Optimization", description: "Analyzing Performance Insights telemetry, eliminating blocking queries, and tuning indexing strategies.", deliverables: ["Performance Insights bottleneck analysis", "Index maintenance automation", "Execution plan optimization"] },
      { number: "02", title: "High Availability & Multi-AZ Failover", description: "Configuring Multi-AZ deployments, Aurora global databases, and read replica auto-failovers.", deliverables: ["Multi-AZ cluster configuration", "Quarterly disaster recovery testing", "Cross-region replication latency monitoring"] },
      { number: "03", title: "Database Security & KMS Encryption", description: "Implementing AWS KMS encryption at rest, IAM database authentication, and PrivateLink connectivity.", deliverables: ["KMS customer-managed keys", "IAM database authentication setup", "Audit logging and compliance export"] },
    ],
    inclusions: [
      { title: "Managed DBA Services", description: "Ongoing operational coverage.", items: ["24/7 database availability monitoring", "Automated point-in-time backups", "Monthly performance & index optimization", "Quarterly DR failover drills"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Database Health Review", description: "Evaluating wait statistics, query bottlenecks, and backup integrity.", outcome: "AWS DBA Health Scorecard." },
      { step: "02", title: "Tuning & Hardening", description: "Optimizing index structures, configuring Multi-AZ failover, and securing private subnets.", outcome: "High-performance, hardened database tier." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Real-time query telemetry tracking and rapid incident resolution.", outcome: "Consistent sub-second query response times." },
    ],
    techGroups: [
      { groupName: "Databases", technologies: ["Amazon Aurora", "Amazon RDS (Postgres/MySQL)", "Amazon DynamoDB", "Amazon DocumentDB"] },
      { groupName: "Performance & Tools", technologies: ["RDS Performance Insights", "Amazon CloudWatch Database Metrics", "pgAdmin / DBeaver"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Ensured by active multi-AZ replication.", classification: "contractual" },
      { metric: "60%", label: "Faster Queries", description: "Systematic index and execution plan tuning.", classification: "representative" },
    ],
    industries: [
      { name: "Financial Services", description: "Ultra-low-latency transaction processing with strict audit logging.", complianceTags: ["PCI-DSS", "FCA"], iconType: "finance" },
    ],
    faqs: [
      { question: "Can you help migrate our self-hosted database to Amazon Aurora?", answer: "Yes. We utilize AWS Database Migration Service (DMS) and Schema Conversion Tool (SCT) to migrate databases to Amazon Aurora with minimal downtime." },
    ],
    businessChallenges: ["Slow queries", "Unverified backups", "High database licensing"],
    devopstrioSolution: "24/7 AWS DBA management providing performance tuning and high-availability operations.",
    scopeOfServices: [{ title: "Query Optimization", description: "Performance tuning and index maintenance." }],
    keyCapabilities: ["Amazon Aurora", "Performance Insights", "Multi-AZ Failover", "Automated PITR Backups"],
    technologies: ["Amazon Aurora", "Amazon RDS", "Performance Insights", "AWS KMS"],
    businessBenefits: [{ metric: "60%", label: "Query Speedup", description: "Measured across client databases." }],
    relatedServices: ["aurora-management", "managed-services", "infrastructure-management", "backup-disaster-recovery"],
  },

  {
    id: "aws-aurora-management",
    slug: "aurora-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "Amazon Aurora Management",
    category: "infrastructure",
    badge: "Aurora Specialist Operations",
    iconName: "Database",
    shortDescription:
      "Managed Amazon Aurora MySQL and PostgreSQL: Serverless v2, Global Database, replica and failover design, performance tuning, I/O-Optimized cost choices and blue/green upgrades.",
    slaTier: "Enterprise DBA - P1 < 15 min",
    seoTitle: "Amazon Aurora Management UK | Aurora DBA | Devopstrio",
    seoDescription:
      "Managed Amazon Aurora UK. Aurora MySQL and PostgreSQL clusters, Serverless v2, Global Database, failover design, tuning and blue/green upgrades.",
    heroHeadline: "Amazon Aurora Management for MySQL and PostgreSQL",
    heroSubheadline:
      "Specialist operation of Aurora clusters, from replica topology and Global Database to Serverless v2 scaling, storage cost choices and low-risk major version upgrades.",
    heroCtas: {
      primary: { label: "Request an Aurora Cluster Review", href: "/request-it-assessment" },
      secondary: { label: "Speak with an Aurora DBA", href: "/request-consultation" },
    },
    claims: [
      { value: "99.99%", label: "Target Availability", classification: "contractual", disclaimer: "Multi-AZ Aurora clusters with Aurora Replicas and tested failover priority.", approved: true },
      { value: "< 15 min", label: "Critical DBA Triage", classification: "contractual", disclaimer: "Contractual commitment for production Aurora incidents under signed Enterprise SLA.", approved: true },
      { value: "24/7/365", label: "Database Monitoring", classification: "operational", disclaimer: "Continuous monitoring across London, US and India operations hubs.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all AWS accounts, clusters, snapshots and encryption keys.", approved: true },
    ],
    overviewParagraphs: [
      "Amazon Aurora is not just a faster RDS engine. Its shared, distributed storage, up to 15 Aurora Replicas, Serverless v2 capacity, Global Database and choice of Standard or I/O-Optimized storage give you design options that standard RDS does not, and each one changes availability, performance and cost in different ways.",
      "Devopstrio operates Aurora MySQL and Aurora PostgreSQL as a specialist service. We design replica and failover topology, size Serverless v2 capacity ranges, run Global Database for cross-region reads and recovery, tune queries with CloudWatch Database Insights, choose the right storage configuration on cost, and use blue/green deployments for upgrades. Amazon RDS for other engines is covered by our Amazon RDS management service.",
    ],
    challenges: [
      "Aurora clusters running as if they were single RDS instances, with no reader endpoint use or failover priority set.",
      "I/O charges rising unpredictably on Aurora Standard storage with no review of I/O-Optimized.",
      "Major version upgrades postponed because in-place upgrades risk long outages.",
      "Serverless v2 capacity ranges set by guesswork, either throttling workloads or overspending.",
    ],
    solutionHeading: "Getting the Most from Aurora's Architecture",
    solutionDescription:
      "We manage Aurora as a cluster platform rather than a single database, using its replica, serverless, global and storage options deliberately and reviewing them as workloads change.",
    differentiatorBullets: [
      "Replica tiers, failover priorities and custom endpoints designed around application read and write patterns",
      "Regular cost review of Aurora Standard against I/O-Optimized using actual I/O spend",
      "Major and minor version upgrades through Aurora blue/green deployments with tested switchover",
      "Query tuning with CloudWatch Database Insights, the successor to Performance Insights",
    ],
    capabilities: [
      {
        number: "01",
        title: "Cluster Topology, Replicas and Failover",
        description: "Designing writer and reader instances, Aurora Replica auto scaling, failover tiers, custom endpoints and RDS Proxy for connection management.",
        deliverables: ["Cluster topology and failover priority design", "Reader endpoint and custom endpoint configuration", "Scheduled failover tests with results"],
      },
      {
        number: "02",
        title: "Aurora Serverless v2 and Global Database",
        description: "Sizing Serverless v2 capacity ranges, mixing serverless and provisioned instances, and running Global Database for cross-region reads and recovery.",
        deliverables: ["Serverless v2 ACU range recommendations", "Global Database replication lag monitoring", "Managed switchover and failover runbooks"],
      },
      {
        number: "03",
        title: "Performance Tuning and Parameter Management",
        description: "Analysing wait events and top SQL in CloudWatch Database Insights, tuning cluster and instance parameter groups and indexing.",
        deliverables: ["Top SQL and wait event analysis", "Parameter group baselines per engine", "Index and query recommendations"],
      },
      {
        number: "04",
        title: "Cost Configuration and Blue/Green Upgrades",
        description: "Choosing Standard or I/O-Optimized storage, right-sizing instances and Reserved Instances, and upgrading engines with blue/green deployments.",
        deliverables: ["Storage configuration cost analysis", "Instance and commitment recommendations", "Blue/green upgrade plan and switchover"],
      },
    ],
    inclusions: [
      { title: "Cluster Operations", description: "Running Aurora day to day.", items: ["24/7 cluster health monitoring", "Replica and failover management", "Parameter group change control", "Snapshot and backtrack or PITR checks"] },
      { title: "Performance and Scale", description: "Keeping response times steady.", items: ["Database Insights review", "Serverless v2 capacity tuning", "Replica auto scaling policies", "RDS Proxy connection management"] },
      { title: "Lifecycle and Cost", description: "Upgrades and spend.", items: ["Engine version roadmap", "Blue/green deployment upgrades", "Standard vs I/O-Optimized review", "Quarterly Aurora cost report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Aurora Cluster Assessment", description: "Reviewing topology, failover settings, storage configuration, engine versions and query performance.", outcome: "Aurora health and cost scorecard." },
      { step: "02", title: "Topology and Configuration Hardening", description: "Setting failover tiers, endpoints, Serverless v2 ranges, parameter baselines and storage configuration.", outcome: "Resilient, right-sized Aurora clusters." },
      { step: "03", title: "Continuous Aurora Operations", description: "24/7 monitoring, tuning, failover testing, cost review and planned blue/green upgrades.", outcome: "Stable performance and predictable Aurora spend." },
    ],
    techGroups: [
      { groupName: "Aurora Engines and Options", technologies: ["Aurora MySQL", "Aurora PostgreSQL", "Aurora Serverless v2", "Aurora Global Database"] },
      { groupName: "Performance and Access", technologies: ["CloudWatch Database Insights", "Amazon RDS Proxy", "Aurora Replica Auto Scaling", "Custom Endpoints"] },
      { groupName: "Lifecycle and Security", technologies: ["RDS Blue/Green Deployments", "Aurora I/O-Optimized", "AWS KMS", "AWS Secrets Manager"] },
    ],
    benefits: [
      { metric: "99.99%", label: "Target Availability", description: "Multi-AZ clusters with tested replica failover.", classification: "contractual" },
      { metric: "60%", label: "Faster Queries", description: "Representative result from systematic index and execution plan tuning; actual results vary by workload.", classification: "representative" },
      { metric: "Tested", label: "Failover and Upgrades", description: "Failover and blue/green switchover rehearsed before they are needed in production.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Aurora Global Database and tested failover supporting FCA operational resilience and impact tolerances for transaction systems.", complianceTags: ["FCA", "PCI-DSS", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Encrypted Aurora PostgreSQL clusters with audit logging and UK-region data residency for clinical and research data.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Serverless v2 and replica auto scaling that follow tenant demand, with storage choices that keep database cost per customer in check.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "When should we choose Aurora I/O-Optimized over Aurora Standard?", answer: "I/O-Optimized removes per-request I/O charges in exchange for higher instance and storage prices. It usually pays off when I/O makes up a large share of your Aurora bill. We review your actual I/O spend and recommend the configuration per cluster; you can switch between them, with limits on how often." },
      { question: "How do you upgrade Aurora with minimal downtime?", answer: "We use Amazon RDS blue/green deployments to create a synchronised green environment on the new version, test it, then switch over. Switchover typically takes around a minute and the blue environment is kept for rollback checks." },
      { question: "Is Aurora Serverless v2 right for production?", answer: "Yes, for many workloads. Serverless v2 scales capacity in fine increments and can be mixed with provisioned instances in the same cluster. We set minimum and maximum capacity based on observed load so performance and cost are both predictable." },
      { question: "How is this different from your Amazon RDS management service?", answer: "Our RDS service covers RDS for PostgreSQL, MySQL, SQL Server, Oracle and MariaDB. This service focuses on Aurora-specific architecture: replica topology, Serverless v2, Global Database, storage configuration and Aurora blue/green upgrades." },
    ],
    businessChallenges: ["Underused Aurora architecture", "Unpredictable I/O costs", "Risky major version upgrades"],
    devopstrioSolution: "Specialist Amazon Aurora operations covering replica and failover design, Serverless v2, Global Database, tuning, storage cost choices and blue/green upgrades.",
    scopeOfServices: [{ title: "Aurora Cluster Operations", description: "Topology, failover, monitoring and tuning." }, { title: "Aurora Lifecycle and Cost", description: "Blue/green upgrades and storage configuration review." }],
    keyCapabilities: ["Aurora Serverless v2", "Aurora Global Database", "Blue/Green Upgrades", "I/O-Optimized Cost Review"],
    technologies: ["Aurora MySQL", "Aurora PostgreSQL", "CloudWatch Database Insights", "Amazon RDS Proxy", "AWS KMS"],
    businessBenefits: [{ metric: "99.99%", label: "Target Availability", description: "Multi-AZ Aurora clusters with tested failover." }],
    relatedServices: ["database-management", "disaster-recovery", "finops-services", "managed-services"],
  },

  {
    id: "aws-backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Backup Services",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "ShieldAlert",
    shortDescription:
      "Enterprise AWS Backup management, cross-region replication, immutable Vault Lock ransomware defense, RPO < 15 min, and automated disaster recovery testing.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "AWS Backup Services UK | Devopstrio",
    seoDescription:
      "Enterprise AWS Backup and disaster recovery managed services UK. Cross-region replication, immutable S3 vaults, RPO under 15 min, and automated DR drills.",
    heroHeadline: "AWS Backup Services",
    heroSubheadline:
      "Immutable ransomware protection, AWS Backup cross-region automation, and guaranteed RTO/RPO SLAs to protect your critical business operations.",
    heroCtas: {
      primary: { label: "Request Disaster Recovery Readiness Audit", href: "/request-it-assessment" },
      secondary: { label: "Schedule DR Strategy Call", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "Target RPO", classification: "contractual", disclaimer: "Continuous replication for critical database and transactional services.", approved: true },
      { value: "< 1 hour", label: "Target RTO", classification: "contractual", disclaimer: "Automated cross-region failover orchestration.", approved: true },
    ],
    overviewParagraphs: [
      "In an era of rising ransomware threats and hardware outages, unverified backups are an existential risk. Many enterprises only discover that their backup snapshots are corrupted or unrecoverable during an actual disaster.",
      "Devopstrio designs, manages, and regularly tests comprehensive AWS Backup and Disaster Recovery solutions. Utilizing AWS Backup Vault Lock, cross-region and cross-account replication, and automated test failovers, we ensure your business can recover rapidly with zero data loss.",
    ],
    challenges: [
      "Uncertainty whether existing snapshots can be restored within acceptable business timeframes.",
      "Vulnerability to ransomware deleting or encrypting backup snapshots stored in the same account.",
      "Lack of automated failover runbooks requiring frantic manual configuration during outages.",
    ],
    solutionHeading: "Guaranteed Business Continuity",
    solutionDescription:
      "We provide immutable, air-gapped backup vaults and automated cross-region recovery orchestration, backed by regular scheduled disaster recovery drills.",
    differentiatorBullets: [
      "AWS Backup Vault Lock enforcing WORM (write once, read many) compliance preventing snapshot deletion",
      "Cross-account backup replication isolating recovery copies from production compromise",
      "Contractual RTO and RPO commitments backed by financial service credits",
    ],
    capabilities: [
      { number: "01", title: "Cross-Region & Cross-Account Replication", description: "Configuring continuous replication between AWS regions and into isolated security accounts.", deliverables: ["Cross-region replication policies", "Isolated backup account topology", "Replication health monitoring"] },
      { number: "02", title: "AWS Backup Vault Lock (WORM)", description: "Deploying compliance-mode Vault Lock preventing anyone—even root users—from deleting backups before expiration.", deliverables: ["Vault Lock policy configuration", "Soft delete guardrails", "Daily backup job verification"] },
      { number: "03", title: "Quarterly Disaster Recovery Drills", description: "Conducting end-to-end simulated disaster recovery tests to validate application integrity and RTO/RPO compliance.", deliverables: ["Isolated test VPC failover", "Executive DR audit report", "Recovery playbook refinement"] },
    ],
    inclusions: [
      { title: "DR Deliverables", description: "Complete continuity coverage.", items: ["Daily backup verification", "Failed backup remediation within 2 hours", "Quarterly non-disruptive test failovers", "Annual DR executive audit report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "BIA & RTO/RPO Definition", description: "Mapping application tiers to business impact and defining recovery objectives.", outcome: "Business Continuity Strategy Document." },
      { step: "02", title: "AWS Backup & Vault Implementation", description: "Configuring replication policies, Vault Lock, and automated failover runbooks.", outcome: "Resilient disaster recovery topology." },
      { step: "03", title: "Continuous Validation", description: "Daily job monitoring and quarterly non-disruptive disaster recovery testing.", outcome: "Guaranteed recovery compliance." },
    ],
    techGroups: [
      { groupName: "Disaster Recovery", technologies: ["AWS Backup", "AWS Elastic Disaster Recovery (DRS)", "S3 Cross-Region Replication"] },
      { groupName: "Security & Storage", technologies: ["AWS Backup Vault Lock", "AWS KMS", "S3 Glacier Flexible Deep Archive"] },
    ],
    benefits: [
      { metric: "< 15 min", label: "Target RPO", description: "Minimal data loss for critical services.", classification: "contractual" },
      { metric: "< 1 hour", label: "Target RTO", classification: "contractual", description: "Rapid service restoration during outages." },
    ],
    industries: [
      { name: "Financial Services", description: "FCA-compliant operational resilience and continuous disaster recovery testing.", complianceTags: ["FCA", "ISO 22301", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "How does AWS Backup Vault Lock protect against ransomware?", answer: "AWS Backup Vault Lock locks your backup vault in compliance mode. Once locked, no user—including the root account—can alter or delete recovery points until the retention period expires." },
    ],
    businessChallenges: ["Ransomware backup deletion", "Unverified recovery", "Lengthy downtime"],
    devopstrioSolution: "Managed AWS Backup with immutable Vault Lock and automated quarterly failover testing.",
    scopeOfServices: [{ title: "Backup Orchestration", description: "Continuous replication and recovery plans." }],
    keyCapabilities: ["RPO < 15m", "RTO < 1h", "Vault Lock", "Quarterly DR Drills"],
    technologies: ["AWS Backup", "AWS DRS", "S3 Replication"],
    businessBenefits: [{ metric: "< 1h", label: "RTO Target", description: "Rapid automated recovery." }],
    relatedServices: ["disaster-recovery", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "aws-disaster-recovery",
    slug: "disaster-recovery",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Disaster Recovery",
    category: "infrastructure",
    badge: "Recovery Engineering",
    iconName: "LifeBuoy",
    shortDescription:
      "Managed AWS disaster recovery: Elastic Disaster Recovery, pilot light, warm standby and multi-site designs, recovery runbooks, scheduled DR drills and ransomware recovery.",
    slaTier: "Business Continuity - Agreed RPO / RTO",
    seoTitle: "AWS Disaster Recovery Services UK | Devopstrio",
    seoDescription:
      "Managed AWS disaster recovery UK. Elastic Disaster Recovery, pilot light and warm standby designs, RPO and RTO definition, DR drills and ransomware recovery.",
    heroHeadline: "AWS Disaster Recovery You Have Actually Tested",
    heroSubheadline:
      "We define recovery objectives with your business, build the right AWS recovery strategy for each workload and prove it works through scheduled drills and documented runbooks.",
    heroCtas: {
      primary: { label: "Request a DR Readiness Assessment", href: "/request-it-assessment" },
      secondary: { label: "Book a DR Strategy Session", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for declared disaster and production outage events under signed Enterprise SLA.", approved: true },
      { value: "24/7/365", label: "Recovery Support", classification: "operational", disclaimer: "Engineers available around the clock to invoke and run recovery plans.", approved: true },
      { value: "Tested", label: "Scheduled DR Drills", classification: "operational", disclaimer: "Recovery drills run on an agreed schedule with written results and remediation actions.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of all production and recovery accounts, replicas and keys.", approved: true },
    ],
    overviewParagraphs: [
      "Backups protect data; disaster recovery restores the service. Recovering an application after a regional outage, a destructive change or a ransomware attack needs compute, networking, DNS, secrets and data brought back in the right order, within a recovery time the business has agreed to. Without a tested plan, that order is worked out under pressure.",
      "Devopstrio designs and runs disaster recovery on AWS. We work with you to set RPO and RTO per workload, choose between backup and restore, pilot light, warm standby and multi-site active/active, implement AWS Elastic Disaster Recovery and cross-region replication, write recovery runbooks and run scheduled drills. Backup vaults, retention and Vault Lock sit with our AWS Backup service.",
    ],
    challenges: [
      "No agreed RPO or RTO per application, so recovery investment is either excessive or inadequate.",
      "Recovery plans that exist on paper but have never been exercised end to end.",
      "Cross-region dependencies such as DNS, IAM, secrets and AMIs missing from the recovery region.",
      "No clean, isolated recovery path if production accounts are compromised by ransomware.",
    ],
    solutionHeading: "Recovery Designed per Workload and Proven by Drills",
    solutionDescription:
      "We match each workload to an AWS recovery strategy its business impact justifies, automate as much of the failover as practical and keep it current through regular testing.",
    differentiatorBullets: [
      "RPO and RTO agreed with business owners through a business impact analysis, not assumed by IT",
      "Strategy chosen per workload: backup and restore, pilot light, warm standby or multi-site",
      "AWS Elastic Disaster Recovery for continuous block-level replication of servers into a recovery region",
      "Isolated recovery account and point-in-time recovery for ransomware scenarios",
    ],
    capabilities: [
      {
        number: "01",
        title: "Business Impact Analysis and Recovery Objectives",
        description: "Mapping applications to business services, dependencies and impact so each has an agreed RPO, RTO and recovery tier.",
        deliverables: ["Application dependency map", "RPO and RTO register per workload", "Recovery tier and strategy matrix"],
      },
      {
        number: "02",
        title: "AWS Elastic Disaster Recovery and Replication",
        description: "Implementing AWS Elastic Disaster Recovery for servers, plus Aurora Global Database, DynamoDB global tables and S3 Cross-Region Replication for data.",
        deliverables: ["DRS replication and launch settings", "Cross-region data replication design", "Replication health monitoring and alerts"],
      },
      {
        number: "03",
        title: "Recovery Runbooks and Failover Automation",
        description: "Writing runbooks and automating failover with Route 53 Application Recovery Controller, Systems Manager Automation and Infrastructure as Code.",
        deliverables: ["Step-by-step recovery runbooks", "Automated failover and failback procedures", "DNS and traffic routing controls"],
      },
      {
        number: "04",
        title: "DR Drills and Ransomware Recovery",
        description: "Running scheduled drills, including non-disruptive DRS test launches, and rehearsing recovery into an isolated, clean account.",
        deliverables: ["Scheduled drill plan and reports", "Isolated recovery account design", "Post-drill remediation tracking"],
      },
    ],
    inclusions: [
      { title: "Recovery Strategy", description: "Deciding what to recover and how fast.", items: ["Business impact analysis", "RPO and RTO definition", "Strategy selection per workload", "Recovery cost modelling"] },
      { title: "Recovery Implementation", description: "Building the recovery capability.", items: ["AWS Elastic Disaster Recovery setup", "Cross-region data replication", "Recovery region landing zone readiness", "Failover automation and runbooks"] },
      { title: "Recovery Assurance", description: "Proving it works.", items: ["Scheduled DR drills", "Replication and readiness monitoring", "Ransomware recovery rehearsal", "Drill reports for audit and the board"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Impact Analysis and Objectives", description: "Working with business owners to map critical services, dependencies and acceptable data loss and downtime.", outcome: "Agreed RPO and RTO register and recovery strategy." },
      { step: "02", title: "Recovery Build", description: "Implementing DRS, cross-region replication, recovery-region foundations, failover automation and runbooks.", outcome: "Working recovery capability for each tier." },
      { step: "03", title: "Drills and Continuous Readiness", description: "Running scheduled drills, monitoring replication and updating runbooks as applications change.", outcome: "Tested, documented recovery you can rely on." },
    ],
    techGroups: [
      { groupName: "Recovery and Replication", technologies: ["AWS Elastic Disaster Recovery", "Aurora Global Database", "DynamoDB Global Tables", "S3 Cross-Region Replication"] },
      { groupName: "Failover and Orchestration", technologies: ["Route 53 Application Recovery Controller", "AWS Systems Manager Automation", "Terraform / CloudFormation", "AWS Resilience Hub"] },
      { groupName: "Testing and Isolation", technologies: ["AWS Fault Injection Service", "AWS Organizations", "AWS KMS Multi-Region Keys", "Amazon CloudWatch"] },
    ],
    benefits: [
      { metric: "Tested", label: "Recovery Plans", description: "Drills on an agreed schedule show recovery works before you need it.", classification: "operational" },
      { metric: "< 15 min", label: "P1 Incident SLA", description: "Senior engineers engaged quickly when a disaster is declared.", classification: "contractual" },
      { metric: "Audit-ready", label: "DR Evidence", description: "Drill reports and runbooks that support regulators, auditors and insurers.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Recovery testing aligned to FCA and PRA operational resilience rules, with evidence that important business services stay within impact tolerances.", complianceTags: ["FCA", "PRA", "DORA", "ISO 22301"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "Recovery plans for clinical and patient-facing systems, including ransomware scenarios, supporting NHS DSPT business continuity requirements.", complianceTags: ["NHS DSPT", "UK GDPR", "ISO 22301"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Warm standby and multi-site designs that protect customer SLAs and give enterprise buyers evidence of tested recovery.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "How is this different from your AWS Backup service?", answer: "Our AWS Backup service manages backup policies, vaults, retention and Vault Lock. Disaster recovery covers restoring whole services: recovery objectives, strategy, replication of running workloads, failover automation, runbooks and drills." },
      { question: "Which DR strategy do we need?", answer: "It depends on each workload's RPO, RTO and budget. Backup and restore is cheapest but slowest. Pilot light keeps core data replicated with minimal compute. Warm standby runs a scaled-down copy. Multi-site active/active serves traffic from more than one region. Most estates use a mix." },
      { question: "What does AWS Elastic Disaster Recovery do?", answer: "AWS Elastic Disaster Recovery continuously replicates servers, from on-premises, other clouds or another AWS Region, into a low-cost staging area. During a drill or disaster it launches recovery instances, and its point-in-time recovery helps restore to a state before an attack." },
      { question: "How often should we run DR drills?", answer: "We agree a schedule based on criticality and regulatory needs, typically at least annually for each tier and more often for critical services. DRS test launches let us run drills without affecting production." },
    ],
    businessChallenges: ["Undefined RPO and RTO", "Untested recovery plans", "No ransomware recovery path"],
    devopstrioSolution: "Managed AWS disaster recovery: business impact analysis, strategy per workload, Elastic Disaster Recovery, failover automation, runbooks and scheduled drills.",
    scopeOfServices: [{ title: "Recovery Strategy", description: "Impact analysis, RPO and RTO, and strategy selection." }, { title: "Recovery Operations", description: "Replication, runbooks, failover automation and drills." }],
    keyCapabilities: ["AWS Elastic Disaster Recovery", "Pilot Light and Warm Standby", "Recovery Runbooks", "Scheduled DR Drills"],
    technologies: ["AWS Elastic Disaster Recovery", "Route 53 Application Recovery Controller", "Aurora Global Database", "S3 Cross-Region Replication"],
    businessBenefits: [{ metric: "Tested", label: "Recovery Readiness", description: "Scheduled drills prove recovery plans work." }],
    relatedServices: ["backup-disaster-recovery", "aurora-management", "architecture-advisory", "managed-services"],
  },

  {
    id: "aws-hybrid-cloud-management",
    slug: "hybrid-cloud-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Hybrid Cloud Management",
    category: "cloud",
    badge: "Hybrid Practice",
    iconName: "Layers",
    shortDescription:
      "Enterprise AWS Outposts management, on-premises VMware integration, AWS Direct Connect management, and unified hybrid cloud governance.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "AWS Hybrid Cloud Management UK | Devopstrio",
    seoDescription:
      "Enterprise AWS Hybrid Cloud and AWS Outposts managed services UK. Extend AWS infrastructure and APIs to on-premises data centres with 24/7 SRE support.",
    heroHeadline: "AWS Hybrid Cloud Management",
    heroSubheadline:
      "Extend AWS services, APIs, and operating models to your on-premises data centres and edge locations with enterprise AWS Outposts stewardship.",
    heroCtas: {
      primary: { label: "Request Hybrid Architecture Review", href: "/request-it-assessment" },
      secondary: { label: "Schedule Outposts Consultation", href: "/request-consultation" },
    },
    claims: [
      { value: "100%", label: "Consistent AWS APIs", classification: "operational", disclaimer: "Identical infrastructure management across on-prem and cloud.", approved: true },
      { value: "< 5ms", label: "Ultra-Low Latency", classification: "operational", disclaimer: "On-premises processing for manufacturing and trading systems.", approved: true },
    ],
    overviewParagraphs: [
      "Enterprises with strict data residency requirements or ultra-low-latency manufacturing and trading systems require cloud services running directly inside their own data centres. AWS Outposts provides identical AWS hardware and services on-premises.",
      "Devopstrio manages AWS Outposts and hybrid connectivity from end to end. We configure local gateway networking, manage on-premises EC2 and EBS instances, oversee AWS Direct Connect circuits, and ensure unified CloudWatch monitoring across your entire hybrid estate.",
    ],
    challenges: [
      "Operational friction between on-premises legacy hardware and public cloud APIs.",
      "Latency bottlenecks when applications require local processing near on-site equipment.",
      "Regulatory requirements demanding that sensitive data never leave specific physical locations.",
    ],
    solutionHeading: "Unified AWS Hybrid Operations",
    solutionDescription:
      "We implement and operate AWS Outposts and hybrid connectivity to provide a seamless AWS experience across physical and cloud locations.",
    differentiatorBullets: [
      "Turnkey AWS Outposts rack and server lifecycle management",
      "Redundant AWS Direct Connect and transit gateway hybrid networking",
      "Single pane of glass CloudWatch observability across on-prem Outposts and cloud regions",
    ],
    capabilities: [
      { number: "01", title: "AWS Outposts Deployment & Operations", description: "Managing on-premises Outposts hardware, local gateway routing, and instance provisioning.", deliverables: ["Local gateway network configuration", "On-prem EC2/EBS capacity tracking", "Automated maintenance orchestration"] },
      { number: "02", title: "AWS Direct Connect & Hybrid Networking", description: "Configuring high-speed Direct Connect circuits, private virtual interfaces, and redundant IPsec VPNs.", deliverables: ["Direct Connect link monitoring", "BGP routing optimization", "Automated failover testing"] },
      { number: "03", title: "Unified Hybrid Security & Compliance", description: "Enforcing consistent IAM policies, AWS Security Hub, and CloudTrail logging across Outposts and cloud.", deliverables: ["Centralized security audit logging", "Data residency policy enforcement", "Local encryption key management"] },
    ],
    inclusions: [
      { title: "Hybrid Operational Coverage", description: "End-to-end management.", items: ["Outposts instance lifecycle management", "Direct Connect throughput monitoring", "Unified CloudWatch alerting", "Monthly hybrid performance reviews"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Hybrid Discovery & Sizing", description: "Assessing on-premises data centre power, cooling, network throughput, and latency needs.", outcome: "Outposts Sizing & Network Plan." },
      { step: "02", title: "Deployment & Interconnect", description: "Commissioning Outposts, configuring local gateways, and establishing Direct Connect.", outcome: "Operational on-premises AWS environment." },
      { step: "03", title: "Continuous 24/7 Operations", description: "Unified monitoring, capacity alerts, and rapid hardware incident escalation.", outcome: "Consistent low-latency hybrid cloud operations." },
    ],
    techGroups: [
      { groupName: "Hybrid Platform", technologies: ["AWS Outposts", "AWS Local Zones", "AWS Wavelength", "AWS Direct Connect"] },
      { groupName: "Networking", technologies: ["AWS Transit Gateway", "Local Gateway (LGW)", "Route 53 Resolver", "Site-to-Site VPN"] },
    ],
    benefits: [
      { metric: "< 5ms", label: "Local Latency", description: "Ultra-fast response for local factory/trading systems.", classification: "operational" },
      { metric: "100%", label: "API Consistency", description: "Deploy identical Terraform code to on-prem and cloud.", classification: "operational" },
    ],
    industries: [
      { name: "Manufacturing & Logistics", description: "Real-time edge processing and computer vision on factory floors.", complianceTags: ["ISO 9001"], iconType: "legal" },
      { name: "Financial Services", description: "High-frequency trading environments with strict low-latency requirements.", complianceTags: ["FCA", "PCI-DSS"], iconType: "finance" },
    ],
    faqs: [
      { question: "What services run locally on AWS Outposts?", answer: "AWS Outposts supports Amazon EC2, Amazon EBS, Amazon S3, Amazon ECS, Amazon EKS, and Amazon RDS locally on your hardware." },
    ],
    businessChallenges: ["Data residency constraints", "Edge latency bottlenecks", "Hybrid operational silos"],
    devopstrioSolution: "Enterprise AWS Outposts stewardship providing identical AWS APIs and operations locally.",
    scopeOfServices: [{ title: "Outposts Operations", description: "Local hardware, gateway, and compute management." }],
    keyCapabilities: ["AWS Outposts", "Direct Connect", "Local Gateway", "Unified CloudWatch"],
    technologies: ["AWS Outposts", "AWS Direct Connect", "Amazon EC2", "Transit Gateway"],
    businessBenefits: [{ metric: "< 5ms", label: "Edge Latency", description: "Low-latency on-premises processing." }],
    relatedServices: ["outposts-operations", "managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "aws-outposts-operations",
    slug: "outposts-operations",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Outposts Operations",
    category: "cloud",
    badge: "Edge and On-Premises AWS",
    iconName: "Server",
    shortDescription:
      "Managed AWS Outposts racks and servers and AWS Local Zones: capacity planning, local gateway networking, monitoring and lifecycle for data-residency and low-latency workloads.",
    slaTier: "Enterprise Edge - P1 < 15 min",
    seoTitle: "AWS Outposts Operations UK | Local Zones | Devopstrio",
    seoDescription:
      "Managed AWS Outposts UK. Outposts racks and servers, Local Zones, capacity planning, local gateway networking and monitoring for low-latency workloads.",
    heroHeadline: "AWS Outposts and Local Zones Operations",
    heroSubheadline:
      "We plan, run and monitor AWS Outposts racks, Outposts servers and Local Zone deployments, so workloads that must stay on site or close to users get the same AWS operating model as your regions.",
    heroCtas: {
      primary: { label: "Request an Outposts Readiness Review", href: "/request-it-assessment" },
      secondary: { label: "Speak with an Edge Architect", href: "/request-consultation" },
    },
    claims: [
      { value: "< 15 min", label: "P1 Incident Triage SLA", classification: "contractual", disclaimer: "Contractual commitment for production Outposts and Local Zone workload incidents under signed Enterprise SLA.", approved: true },
      { value: "24/7/365", label: "Outposts Monitoring", classification: "operational", disclaimer: "Continuous monitoring of service link, capacity and instance health.", approved: true },
      { value: "< 5ms", label: "Local Latency", classification: "representative", disclaimer: "Representative on-premises latency for local workloads; actual figures depend on site network design.", approved: true },
      { value: "100%", label: "Client Account Sovereignty", classification: "operational", disclaimer: "Client retains ownership of AWS accounts, Outposts orders and all local data.", approved: true },
    ],
    overviewParagraphs: [
      "Some workloads cannot run in an AWS Region: data that must stay in a specific building or country, systems that need single-digit millisecond latency to factory equipment, trading venues or users, or sites that must keep processing locally. AWS Outposts brings AWS infrastructure on site, and AWS Local Zones place AWS compute closer to population and industry centres.",
      "Devopstrio operates these edge and on-premises AWS footprints. We plan Outposts rack and server capacity, configure the service link, local gateway and customer-owned IP pools, place workloads between Outposts, Local Zones and the parent Region, monitor capacity and connectivity, and coordinate hardware lifecycle with AWS. General hybrid connectivity such as Direct Connect and VPN sits with our AWS hybrid cloud management service.",
    ],
    challenges: [
      "Fixed Outposts capacity that runs out because instance slots were not planned against workload growth.",
      "Local gateway routing and customer-owned IP configuration that confuses on-premises network teams.",
      "Workloads failing when the service link to the parent Region degrades and no one is watching.",
      "Uncertainty about which workloads belong on Outposts, in a Local Zone or in the Region.",
    ],
    solutionHeading: "AWS Operations at the Edge",
    solutionDescription:
      "We treat Outposts and Local Zones as part of your AWS estate, with the same Infrastructure as Code, monitoring and change control, plus the capacity and site planning that fixed on-premises hardware needs.",
    differentiatorBullets: [
      "Capacity planning for Outposts instance slots, EBS and S3 on Outposts against workload forecasts",
      "Local gateway route tables, customer-owned IP pools and on-premises routing designed with your network team",
      "Service link health and ConnectedStatus monitoring with runbooks for parent Region disconnection",
      "Workload placement guidance across Outposts racks, Outposts servers, Local Zones and Regions",
    ],
    capabilities: [
      {
        number: "01",
        title: "Outposts Site Readiness and Capacity Planning",
        description: "Assessing power, cooling, space and uplinks, choosing rack or server form factors and planning instance and storage capacity over the term.",
        deliverables: ["Site readiness checklist and survey", "Outposts configuration and capacity plan", "Quarterly capacity utilisation review"],
      },
      {
        number: "02",
        title: "Outposts Networking and Local Gateway",
        description: "Configuring the service link, local gateway route tables, customer-owned IP pools or direct VPC routing, and integration with on-premises networks.",
        deliverables: ["Service link and uplink design", "Local gateway route table configuration", "On-premises routing and firewall integration"],
      },
      {
        number: "03",
        title: "Local Zones and Workload Placement",
        description: "Deciding where each workload runs, extending VPCs into Local Zones and keeping data-residency boundaries clear.",
        deliverables: ["Workload placement matrix", "Local Zone subnet and routing setup", "Data-residency control documentation"],
      },
      {
        number: "04",
        title: "Monitoring, Maintenance and Lifecycle",
        description: "Monitoring Outposts and Local Zone resources in CloudWatch, coordinating AWS hardware maintenance and planning renewals or capacity additions.",
        deliverables: ["CloudWatch capacity and ConnectedStatus alarms", "AWS maintenance and hardware replacement coordination", "Term renewal and expansion planning"],
      },
    ],
    inclusions: [
      { title: "Outposts Operations", description: "Running on-site AWS infrastructure.", items: ["Outposts rack and server management", "EC2, EBS and S3 on Outposts capacity", "Local workload deployment via Infrastructure as Code", "AWS hardware maintenance coordination"] },
      { title: "Edge Networking", description: "Connecting Outposts to sites and Regions.", items: ["Service link monitoring", "Local gateway and CoIP configuration", "On-premises network integration", "Local Zone VPC extensions"] },
      { title: "Planning and Governance", description: "Keeping the edge estate fit for purpose.", items: ["Capacity forecasting", "Workload placement reviews", "Data-residency controls", "Monthly edge operations report"] },
    ],
    lifecycleSteps: [
      { step: "01", title: "Edge Requirements and Site Readiness", description: "Confirming latency, residency and local-processing needs, assessing sites and selecting Outposts or Local Zones.", outcome: "Edge placement decision and Outposts sizing plan." },
      { step: "02", title: "Installation and Network Integration", description: "Supporting AWS installation, configuring service link and local gateway, and deploying workloads in code.", outcome: "Operational Outposts or Local Zone footprint." },
      { step: "03", title: "Continuous Edge Operations", description: "24/7 monitoring, capacity reviews, maintenance coordination and lifecycle planning with AWS.", outcome: "Reliable, well-utilised edge infrastructure." },
    ],
    techGroups: [
      { groupName: "Edge Platforms", technologies: ["AWS Outposts Racks", "AWS Outposts Servers", "AWS Local Zones", "Amazon S3 on Outposts"] },
      { groupName: "Edge Networking", technologies: ["Outposts Service Link", "Local Gateway (LGW)", "Customer-Owned IP Pools", "Amazon VPC"] },
      { groupName: "Operations and Workloads", technologies: ["Amazon CloudWatch", "AWS Health Dashboard", "Amazon ECS / EKS on Outposts", "Terraform / CloudFormation"] },
    ],
    benefits: [
      { metric: "< 5ms", label: "Local Latency", description: "Representative latency for on-premises processing; depends on site network design.", classification: "representative" },
      { metric: "24/7/365", label: "Edge Monitoring", description: "Service link, capacity and workload health watched continuously.", classification: "operational" },
      { metric: "100%", label: "Data Ownership", description: "Local data stays on your site and under your account control.", classification: "operational" },
    ],
    industries: [
      { name: "Financial Services", description: "Low-latency trading and payment workloads on Outposts near exchanges or data centres, with data kept in approved locations.", complianceTags: ["FCA", "PCI-DSS", "ISO 27001"], iconType: "finance" },
      { name: "Healthcare & Life Sciences", description: "On-site processing of imaging, lab and patient data where residency rules or hospital network latency rule out a Region.", complianceTags: ["NHS DSPT", "UK GDPR"], iconType: "healthcare" },
      { name: "Technology & SaaS", description: "Local Zones and Outposts that bring latency-sensitive services such as media, gaming or real-time analytics closer to users.", complianceTags: ["SOC 2 Type II", "ISO 27001"], iconType: "tech" },
    ],
    faqs: [
      { question: "Should we use Outposts racks, Outposts servers or a Local Zone?", answer: "Outposts racks suit data centres needing larger capacity and a broad range of services. Outposts servers suit branch, retail or factory sites with limited space. Local Zones suit workloads that need low latency to a metro area but do not have to run in your own building. We recommend based on residency, latency and scale." },
      { question: "What happens if the connection to the AWS Region drops?", answer: "Running instances on Outposts keep operating and local network traffic continues, but management actions and some services depend on the service link. We monitor link health, design redundant uplinks and keep runbooks for operating during disconnection." },
      { question: "Who maintains the Outposts hardware?", answer: "AWS owns, monitors and replaces Outposts hardware. We coordinate maintenance and replacements with AWS and your site team, manage capacity and run the workloads and networking on top." },
      { question: "How is this different from your AWS hybrid cloud management service?", answer: "Hybrid cloud management covers connectivity and governance between on-premises estates and AWS, such as Direct Connect, VPN and unified monitoring. This service focuses on operating Outposts and Local Zones themselves: capacity, local networking, placement and lifecycle." },
    ],
    businessChallenges: ["Outposts capacity exhaustion", "Complex local gateway networking", "Unclear workload placement"],
    devopstrioSolution: "Managed AWS Outposts and Local Zones operations covering site readiness, capacity planning, local gateway networking, monitoring and lifecycle coordination with AWS.",
    scopeOfServices: [{ title: "Outposts Operations", description: "Capacity, local networking and workload deployment." }, { title: "Edge Planning", description: "Workload placement, Local Zones and lifecycle." }],
    keyCapabilities: ["Outposts Capacity Planning", "Local Gateway Networking", "Local Zones", "Service Link Monitoring"],
    technologies: ["AWS Outposts", "AWS Local Zones", "Local Gateway", "Amazon CloudWatch"],
    businessBenefits: [{ metric: "24/7/365", label: "Edge Operations", description: "Continuous monitoring of Outposts and Local Zone workloads." }],
    relatedServices: ["hybrid-cloud-management", "network-management", "infrastructure-management", "architecture-advisory"],
  },
];
