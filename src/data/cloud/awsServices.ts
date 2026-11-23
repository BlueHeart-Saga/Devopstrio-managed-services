import { CloudServiceItem } from "./types";

export const awsServices: CloudServiceItem[] = [
  {
    id: "aws-managed-services",
    slug: "managed-services",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Managed Services & Infrastructure Operations",
    category: "cloud",
    badge: "AWS Certified Operations",
    iconName: "Cloud",
    shortDescription:
      "Enterprise 24/7 Amazon Web Services infrastructure management, EC2 fleet operations, multi-AZ resilience, automated CloudWatch monitoring, and contractual financial SLAs.",
    slaTier: "Enterprise Cloud - P1 < 15 min",
    seoTitle: "AWS Managed Services Provider UK | 24/7 AWS MSP | Devopstrio",
    seoDescription:
      "Certified AWS managed services UK. 24/7 AWS SysOps, EC2 fleet administration, multi-AZ resilience, automated patching, and contractual financial SLAs.",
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
    title: "AWS Consulting & Architecture Advisory",
    category: "cloud",
    badge: "Cloud Advisory Practice",
    iconName: "Briefcase",
    shortDescription:
      "Strategic AWS cloud architecture design, AWS Well-Architected Framework reviews, enterprise migration planning, and infrastructure modernization.",
    slaTier: "Enterprise Advisory",
    seoTitle: "AWS Consulting Services UK | AWS Cloud Strategy & Architecture | Devopstrio",
    seoDescription:
      "Independent AWS consulting services UK. Expert AWS cloud architecture design, Well-Architected reviews, enterprise migration roadmaps, and modernization advisory.",
    heroHeadline: "AWS Consulting & Cloud Architecture Advisory",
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
    relatedServices: ["managed-services", "cost-optimization", "cloud-migration"],
  },

  {
    id: "aws-cost-optimization",
    slug: "cost-optimization",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Cost Optimization & FinOps Services",
    category: "cloud",
    badge: "Managed FinOps Practice",
    iconName: "TrendingUp",
    shortDescription:
      "Data-driven AWS cost reduction, Savings Plans optimization, Reserved Instance management, Graviton migration, and automated idle waste elimination.",
    slaTier: "FinOps Optimization",
    seoTitle: "AWS Cost Optimization Services | AWS FinOps UK | Devopstrio",
    seoDescription:
      "Reduce AWS spending by 25-45% with Devopstrio's managed AWS FinOps services. Compute rightsizing, Savings Plans, Graviton adoption, and automated waste elimination.",
    heroHeadline: "AWS Cost Optimization & FinOps Services",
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
    relatedServices: ["managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "aws-infrastructure-management",
    slug: "infrastructure-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Infrastructure & Network Management",
    category: "infrastructure",
    badge: "Core Infrastructure",
    iconName: "Server",
    shortDescription:
      "Enterprise management of Amazon VPCs, Transit Gateways, Route 53, Application Load Balancers, Security Groups, and multi-region network infrastructure.",
    slaTier: "Enterprise Infrastructure - P1 < 15 min",
    seoTitle: "AWS Infrastructure Management & Network Operations | Devopstrio",
    seoDescription:
      "Comprehensive Amazon Web Services (AWS) infrastructure and network management. Amazon VPC routing, Transit Gateway, Route 53, Load Balancers, and EC2 operations.",
    heroHeadline: "AWS Infrastructure & Network Operations",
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
    relatedServices: ["managed-services", "security-management", "backup-disaster-recovery"],
  },

  {
    id: "aws-cloud-migration",
    slug: "cloud-migration",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Cloud Migration & Modernization Services",
    category: "cloud",
    badge: "Cloud Migration Practice",
    iconName: "Workflow",
    shortDescription:
      "Structured migration from on-premises VMware/Hyper-V, physical servers, and other clouds to AWS using AWS Application Migration Service (MGN) with zero data loss.",
    slaTier: "Enterprise Migration",
    seoTitle: "AWS Cloud Migration Services UK | On-Premise to AWS | Devopstrio",
    seoDescription:
      "Enterprise AWS cloud migration services UK. Seamless migration from on-premise data centres, VMware, and Azure to AWS with zero data loss and minimal cutover downtime.",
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
    relatedServices: ["managed-services", "consulting-services", "infrastructure-management"],
  },

  {
    id: "aws-security-management",
    slug: "security-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Security Management, Threat Detection & Governance",
    category: "cybersecurity",
    badge: "Cloud Security Practice",
    iconName: "ShieldCheck",
    shortDescription:
      "Enterprise AWS Security Hub management, Amazon GuardDuty threat detection, AWS WAF, IAM Identity Center governance, and 24/7 SOC surveillance.",
    slaTier: "Enterprise Security - P1 < 15 min",
    seoTitle: "AWS Security Management & GuardDuty SOC Services | Devopstrio",
    seoDescription:
      "Managed AWS security services UK. 24/7 Amazon GuardDuty threat detection, AWS Security Hub, IAM governance, AWS WAF, and continuous compliance monitoring.",
    heroHeadline: "AWS Security Management & Threat Detection",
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
    relatedServices: ["managed-services", "consulting-services", "devops-management"],
  },

  {
    id: "aws-devops-management",
    slug: "devops-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS DevOps, CI/CD & Infrastructure as Code",
    category: "devops",
    badge: "Platform Engineering",
    iconName: "Terminal",
    shortDescription:
      "Enterprise AWS CodePipeline automation, GitHub Actions, Terraform & AWS CDK infrastructure automation, and developer platform engineering.",
    slaTier: "Platform Engineering",
    seoTitle: "AWS DevOps Management & Platform Engineering UK | Devopstrio",
    seoDescription:
      "Enterprise AWS DevOps management services UK. Automated CI/CD pipelines, GitHub Actions, Terraform & CDK automation, and internal developer platforms.",
    heroHeadline: "AWS DevOps & Platform Engineering",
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
    relatedServices: ["kubernetes-management", "managed-services", "security-management"],
  },

  {
    id: "aws-kubernetes-management",
    slug: "kubernetes-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "Amazon EKS & Container Management Services",
    category: "devops",
    badge: "Cloud-Native Practice",
    iconName: "Boxes",
    shortDescription:
      "Production Amazon Elastic Kubernetes Service (EKS) cluster operations, zero-downtime upgrades, Karpenter intelligent autoscaling, and 24/7 container SRE.",
    slaTier: "Cloud-Native - P1 < 15 min",
    seoTitle: "Amazon EKS Management UK | Managed AWS Kubernetes | Devopstrio",
    seoDescription:
      "Enterprise Amazon EKS managed operations UK. Production cluster upgrades, Karpenter autoscaling, AWS Load Balancer Controller, GitOps, and 24/7 container SRE support.",
    heroHeadline: "Amazon EKS & Container Managed Operations",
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
    relatedServices: ["devops-management", "managed-services", "security-management"],
  },

  {
    id: "aws-database-management",
    slug: "database-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "Amazon RDS, Aurora & Database Administration",
    category: "infrastructure",
    badge: "Database Operations",
    iconName: "Activity",
    shortDescription:
      "24/7 database administration for Amazon RDS, Aurora (PostgreSQL/MySQL), DynamoDB, automated performance tuning, index optimization, and multi-AZ failover.",
    slaTier: "Enterprise DBA - P1 < 15 min",
    seoTitle: "Amazon RDS & Aurora Database Management UK | Devopstrio",
    seoDescription:
      "Enterprise Amazon RDS and Aurora database management services UK. 24/7 administration for Aurora PostgreSQL, MySQL, RDS, performance tuning, and automated backups.",
    heroHeadline: "Amazon RDS, Aurora & Database Management",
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
    relatedServices: ["managed-services", "infrastructure-management", "backup-disaster-recovery"],
  },

  {
    id: "aws-backup-disaster-recovery",
    slug: "backup-disaster-recovery",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Backup & Disaster Recovery Services",
    category: "infrastructure",
    badge: "Business Continuity",
    iconName: "ShieldAlert",
    shortDescription:
      "Enterprise AWS Backup management, cross-region replication, immutable Vault Lock ransomware defense, RPO < 15 min, and automated disaster recovery testing.",
    slaTier: "Business Continuity - RPO < 15m / RTO < 1h",
    seoTitle: "AWS Backup & Disaster Recovery Services UK | Devopstrio",
    seoDescription:
      "Enterprise AWS Backup and Disaster Recovery managed services UK. Immutable Vault Lock ransomware backups, RPO < 15 min, RTO < 1h, and automated cross-region DR drills.",
    heroHeadline: "AWS Backup & Disaster Recovery Services",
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
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },

  {
    id: "aws-hybrid-cloud-management",
    slug: "hybrid-cloud-management",
    providerId: "aws",
    providerSlug: "aws",
    providerName: "Amazon Web Services",
    title: "AWS Hybrid Cloud & AWS Outposts Operations",
    category: "cloud",
    badge: "Hybrid Practice",
    iconName: "Layers",
    shortDescription:
      "Enterprise AWS Outposts management, on-premises VMware integration, AWS Direct Connect management, and unified hybrid cloud governance.",
    slaTier: "Enterprise Hybrid - P1 < 15 min",
    seoTitle: "AWS Hybrid Cloud Management & AWS Outposts UK | Devopstrio",
    seoDescription:
      "Enterprise AWS Hybrid Cloud and AWS Outposts managed services UK. Extend AWS infrastructure, APIs, and tools to on-premises data centres with unified 24/7 SRE support.",
    heroHeadline: "AWS Hybrid Cloud & AWS Outposts Operations",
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
    relatedServices: ["managed-services", "infrastructure-management", "security-management"],
  },
];
