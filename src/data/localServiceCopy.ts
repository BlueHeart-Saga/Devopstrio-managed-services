export interface LocalServiceCopy {
  intro: string[];
  localPoints: string[];
  faqs: { q: string; a: string }[];
}

// Generated from reviewed local SEO copy; keyed by page slug, e.g. "azure-cost-optimization-london".
export const LOCAL_SERVICE_COPY: Record<string, LocalServiceCopy> = {
  "managed-it-services-london": {
    "intro": [
      "Devopstrio runs managed IT for London organisations of every size, from City finance houses and Holborn law firms to Shoreditch start-ups and Soho creative studios. One monthly service covers the helpdesk, device fleets, servers, networks, Microsoft 365, cloud platforms and security, so your people can get on with their work instead of chasing IT problems.",
      "The service is run from our City Road office at 128 City Road, EC1V 2NX, with engineers monitoring and responding 24/7/365. Priority 1 incidents get a response in under 15 minutes, whether the problem hits during the morning rush or at 3am on a bank holiday."
    ],
    "localPoints": [
      "A London-based team working on GMT / BST, so support hours match your trading day",
      "Controls and reporting aligned to UK GDPR, Cyber Essentials and FCA operational resilience expectations",
      "One provider for workplace IT, cloud, security and networks instead of a patchwork of suppliers"
    ],
    "faqs": [
      {
        "q": "What does managed IT from Devopstrio cover for a London business?",
        "a": "It covers user support, laptop and mobile management, servers and networks, Microsoft 365, cloud platforms on Azure, AWS or Google Cloud, backup and security monitoring. We agree the exact scope with you and run it under one SLA with a single monthly fee."
      },
      {
        "q": "Do you only support businesses in the City?",
        "a": "No. Our office is on City Road in EC1, but we support organisations across Greater London, from Canary Wharf and the West End to outer boroughs, as well as teams working from home. Most support is delivered remotely, which keeps response times short wherever your staff sit."
      },
      {
        "q": "Can you help our firm meet FCA or UK GDPR obligations?",
        "a": "Yes. We build IT controls, logging and evidence around UK GDPR, the Data Protection Act 2018 and FCA and PRA operational resilience rules. We do not replace your compliance officer, but we give them the technical evidence and reporting they need."
      }
    ]
  },
  "cloud-managed-services-london": {
    "intro": [
      "Many London firms moved to the cloud quickly and now run sprawling estates across Azure, AWS and Google Cloud with no one owning day-to-day operations. Devopstrio takes on that operational work, covering monitoring, patching, backups, security and cost control, so your in-house team can focus on product and client work.",
      "Our City Road office in London runs the service around the clock, with 24/7/365 monitoring and a target availability of 99.99% for the platforms we manage. When a P1 alert fires, an engineer responds in under 15 minutes."
    ],
    "localPoints": [
      "Workloads kept in UK cloud regions such as Azure UK South, AWS London and Google Cloud London where data residency matters",
      "One operations team across all three major clouds, which suits London firms that have grown through acquisition",
      "Change windows planned around London trading hours and market close"
    ],
    "faqs": [
      {
        "q": "Can you keep our cloud data in the UK?",
        "a": "Yes. We design and run workloads in UK regions, including Azure UK South, AWS Europe (London) and Google Cloud europe-west2 in London. We also apply policies that stop resources being created outside approved regions."
      },
      {
        "q": "We use more than one cloud provider. Is that a problem?",
        "a": "No. Plenty of London organisations run Microsoft 365 and Azure alongside AWS or Google Cloud. We manage them as one estate with shared monitoring, patching standards and reporting."
      },
      {
        "q": "How do you schedule maintenance for London businesses?",
        "a": "We agree maintenance windows with you, usually out of hours on GMT / BST and away from month-end, market open or trading close. Emergency security patches follow an agreed fast-track process."
      }
    ]
  },
  "azure-managed-services-london": {
    "intro": [
      "Microsoft Azure is the default cloud for a large share of London's law firms, accountancies and financial services businesses, often because it sits alongside Microsoft 365. Devopstrio manages those Azure estates end to end: virtual machine fleets, automated patching, subscription governance, backups and monitoring.",
      "Engineers at our City Road office in London watch your Azure environment 24/7 and respond to P1 incidents in under 15 minutes. Changes run through a controlled process with clear records, which helps when auditors or regulators ask how the platform is run."
    ],
    "localPoints": [
      "Azure UK South (London) and UK West regions used for UK data residency",
      "Subscription governance and audit trails that support FCA and PRA operational resilience reviews",
      "Tight integration with the Microsoft 365 and Entra ID estates most London offices already run"
    ],
    "faqs": [
      {
        "q": "Which Azure regions do you use for London clients?",
        "a": "We normally deploy into Azure UK South, which is located in London, with UK West as a secondary region for resilience. Other regions are used only if you ask for them."
      },
      {
        "q": "Can you take over an Azure environment another provider built?",
        "a": "Yes. We start with a review of your subscriptions, networking, identity and backups, fix the most serious risks first, then move the estate onto our monitoring and patching standards without disrupting your users."
      },
      {
        "q": "Does Azure management include security monitoring?",
        "a": "Yes. We configure Microsoft Defender for Cloud, policy guardrails and alerting, and our team acts on security findings as part of the service. Deeper SOC coverage is available through our managed cybersecurity service."
      }
    ]
  },
  "aws-managed-services-london": {
    "intro": [
      "London's SaaS companies, fintechs and digital media firms often build on Amazon Web Services from day one, then find that running it well takes more engineers than they can hire. Devopstrio operates AWS environments for them, covering EC2 fleets, EKS clusters, multi-AZ resilience, CloudWatch monitoring and patching.",
      "We run the service from our City Road office in London, with 24/7/365 monitoring and a P1 response target of under 15 minutes. Your developers keep shipping while we handle the operational load behind them."
    ],
    "localPoints": [
      "Workloads hosted in the AWS Europe (London) region, eu-west-2, for UK data residency",
      "Multi-AZ designs that support the resilience expectations of FCA-regulated fintechs",
      "A team in the same time zone as your engineers, not an overnight hand-off"
    ],
    "faqs": [
      {
        "q": "Do you use the AWS London region?",
        "a": "Yes. For London clients we normally run production in AWS Europe (London), eu-west-2, spread across multiple availability zones. We can add a second region for disaster recovery if your risk profile needs it."
      },
      {
        "q": "We are a fast-growing London start-up. Is AWS management worth it for us?",
        "a": "It often is once your platform carries paying customers. We take on monitoring, patching, backups and on-call so your small engineering team is not woken at night, and we scale the service as you grow."
      },
      {
        "q": "Do you manage containers on AWS as well as servers?",
        "a": "Yes. We run Amazon EKS clusters, ECS services and serverless workloads alongside EC2, with the same monitoring, alerting and change control across all of them."
      }
    ]
  },
  "google-cloud-managed-services-london": {
    "intro": [
      "Google Cloud is popular with London's data-heavy businesses, from adtech and media analytics firms to research teams using BigQuery and Vertex AI. Devopstrio manages those environments, covering Compute Engine fleets, GKE clusters, BigQuery infrastructure, monitoring and patching.",
      "The service runs from our City Road office in London with 24/7 coverage and a P1 response target of under 15 minutes. We give your data and engineering teams a stable platform so they can spend their time on analysis and product work."
    ],
    "localPoints": [
      "Google Cloud's London region, europe-west2, used to keep data in the UK",
      "Experience with the analytics and AI workloads common in London's media and technology sectors",
      "Engineers on GMT / BST who can join your stand-ups and planning sessions"
    ],
    "faqs": [
      {
        "q": "Where is our Google Cloud data hosted?",
        "a": "For London clients we use the europe-west2 region, which is in London. Organisation policies restrict where resources can be created so data does not drift to other regions by accident."
      },
      {
        "q": "Can you manage BigQuery and data pipelines too?",
        "a": "Yes. Alongside infrastructure, we manage BigQuery datasets, reservations, access controls and the pipelines that feed them, with monitoring so failed loads are picked up quickly."
      },
      {
        "q": "Do you support GKE clusters?",
        "a": "Yes. We handle GKE upgrades, node pools, autoscaling, network policy and workload monitoring, so your team does not have to track every Kubernetes release."
      }
    ]
  },
  "azure-cost-optimization-london": {
    "intro": [
      "Azure bills at London organisations tend to grow faster than anyone planned, with idle virtual machines, oversized databases and forgotten test subscriptions adding up month after month. Devopstrio runs ongoing Azure cost optimisation that rightsizes resources, removes waste and plans Reservations and Savings Plans around how you actually use the platform.",
      "Our City Road office in London delivers the work as a continuous service, with engineers reviewing spend and applying changes safely rather than producing a one-off report. Cost changes go through the same 24/7 monitored change process as the rest of your platform, so savings never come at the cost of stability."
    ],
    "localPoints": [
      "Monthly cost reporting in sterling, aligned to UK financial year planning",
      "Changes scheduled around London business hours so savings work does not disrupt users",
      "You keep direct ownership of your Azure billing and any commitments purchased"
    ],
    "faqs": [
      {
        "q": "How do you find savings in our Azure estate?",
        "a": "We analyse Azure Cost Management data and Azure Advisor recommendations, then check them against real usage. Typical actions include rightsizing VMs, shutting down idle resources, moving storage to cheaper tiers and buying Reservations or Savings Plans where usage is steady."
      },
      {
        "q": "Will cost optimisation affect our systems' performance?",
        "a": "It should not. Every change is tested against performance data first and made through controlled change windows, with rollback if anything degrades."
      },
      {
        "q": "Can you report Azure costs by department or client?",
        "a": "Yes. We set up tagging and cost allocation so London firms can see spend by team, project or client matter, which is useful for professional services businesses that recharge costs."
      }
    ]
  },
  "aws-cost-optimization-london": {
    "intro": [
      "For London SaaS and fintech businesses, AWS is often the second-largest cost after salaries, and investors increasingly ask how it is controlled. Devopstrio runs continuous AWS cost optimisation: rightsizing EC2 and RDS, removing waste, using spot capacity where it is safe and planning Savings Plans and Reserved Instances.",
      "We deliver the service from our City Road office in London using native AWS tools such as Cost Explorer and Compute Optimizer, so there is no extra platform to buy. All changes go through 24/7 monitored change control, protecting the availability your customers rely on."
    ],
    "localPoints": [
      "Clear sterling cost reports that finance teams and investors can follow",
      "Commitment planning that fits UK budgeting cycles and growth forecasts",
      "Your business keeps direct AWS billing and ownership of every commitment"
    ],
    "faqs": [
      {
        "q": "Do we need to buy a cost management tool?",
        "a": "No. We work with native AWS tools such as Cost Explorer, Compute Optimizer and AWS Budgets, plus tagging and reporting we set up in your accounts."
      },
      {
        "q": "Can you help us prepare cloud costs for a funding round?",
        "a": "Yes. Many London start-ups need to show unit economics and cost per customer. We put tagging, allocation and reporting in place so you can explain your AWS spend clearly."
      },
      {
        "q": "How do you decide on Savings Plans or Reserved Instances?",
        "a": "We look at several months of usage, separate the steady baseline from spiky demand, and commit only on the baseline. Commitments are reviewed regularly as your workloads change."
      }
    ]
  },
  "cloud-migration-london": {
    "intro": [
      "Many London organisations still run critical systems from comms rooms in their own offices or racks in Docklands data centres, and lease renewals or office moves often force a decision. Devopstrio plans and runs wave-based migrations of servers, applications, databases and whole data centres to Azure, AWS or Google Cloud.",
      "Our City Road office in London leads each migration, with tested cutovers, rollback plans and post-migration hypercare. Cutovers are scheduled out of hours with engineers on hand 24/7, and P1 issues during hypercare get a response in under 15 minutes."
    ],
    "localPoints": [
      "Target environments in UK cloud regions so data stays in the UK after the move",
      "Cutovers timed around London trading hours, month-end and client deadlines",
      "Migration planning that fits office moves and data centre lease exits"
    ],
    "faqs": [
      {
        "q": "Can you migrate us out of a London data centre?",
        "a": "Yes. We assess every system in your racks, group them into migration waves and move them to Azure, AWS or Google Cloud with tested cutover and rollback steps, so you can exit your colocation contract on schedule."
      },
      {
        "q": "How do you avoid downtime during the migration?",
        "a": "We replicate data ahead of time, test each wave before cutover and run cutovers out of hours. Every wave has a rollback plan, and hypercare follows so problems are fixed quickly."
      },
      {
        "q": "Will our data stay in the UK after migration?",
        "a": "Yes, if that is a requirement. We build the landing zone in UK regions such as Azure UK South, AWS London or Google Cloud London and restrict other regions by policy."
      }
    ]
  },
  "cloud-security-london": {
    "intro": [
      "London firms hold valuable data, from client funds and deal documents to patient records and unreleased media, which makes their cloud estates an attractive target. Devopstrio secures Azure, AWS and Google Cloud environments with posture management, least-privilege identity, encryption and key management, workload protection and the removal of risky misconfigurations.",
      "Our team at City Road in London monitors cloud security findings 24/7, and critical issues get a response in under 15 minutes. We fix problems directly in your environment rather than handing you a long list of findings."
    ],
    "localPoints": [
      "Controls mapped to UK GDPR and the Data Protection Act 2018",
      "Evidence that supports FCA and PRA operational resilience and third-party risk reviews",
      "Encryption and key management designs that keep keys under your control in UK regions"
    ],
    "faqs": [
      {
        "q": "What are the most common cloud security problems you find?",
        "a": "We regularly see storage left publicly accessible, accounts with far more permissions than they need, missing MFA, unencrypted data and old resources nobody remembers. We prioritise and fix these as part of the service."
      },
      {
        "q": "Can you help with UK GDPR in the cloud?",
        "a": "Yes. We help you control where personal data is stored, who can access it, how it is encrypted and how access is logged, which supports your UK GDPR obligations and data protection impact assessments."
      },
      {
        "q": "Do you cover all three major cloud providers?",
        "a": "Yes. We secure Azure, AWS and Google Cloud, applying one consistent set of standards so a London firm using more than one provider has no weak spots between them."
      }
    ]
  },
  "managed-cybersecurity-london": {
    "intro": [
      "London's financial, legal and professional services firms face constant phishing, ransomware and business email compromise attempts. Devopstrio provides managed cybersecurity as a monthly service, running firewalls, endpoint protection, email filtering, identity and MFA, patch baselines and SIEM alert triage, backed by a 24/7 security operations function.",
      "The service is run from our City Road office in London, with analysts watching alerts around the clock and P1 incidents answered in under 15 minutes. You get one team accountable for your security controls instead of several disconnected tools."
    ],
    "localPoints": [
      "Security operations on GMT / BST, so incidents are handled by people who know your business hours",
      "Support for Cyber Essentials and Cyber Essentials Plus readiness as part of the service",
      "Reporting that helps boards and compliance teams meet FCA and UK GDPR expectations"
    ],
    "faqs": [
      {
        "q": "What does managed cybersecurity include?",
        "a": "It includes the day-to-day running of your firewalls, endpoint protection, email security, identity and MFA, patching standards and SIEM alerts, plus incident response. We tailor the scope to your existing tools where they are fit for purpose."
      },
      {
        "q": "Are London law firms a particular target?",
        "a": "Law firms handle client money and confidential matters, so they are a frequent target for payment fraud and email compromise. We focus on email security, MFA and monitoring of unusual sign-ins to reduce that risk."
      },
      {
        "q": "How quickly do you respond to a security incident?",
        "a": "Priority 1 security incidents get a response in under 15 minutes, 24/7/365. Our analysts contain the threat first, then work with you on investigation and recovery."
      }
    ]
  },
  "managed-detection-response-london": {
    "intro": [
      "Attackers often target London businesses outside office hours, knowing that an alert raised on a Friday night may sit unread until Monday. Devopstrio's managed detection and response service watches endpoint, identity and cloud telemetry continuously, hunts for threats and contains incidents fast.",
      "Analysts working from our City Road office in London and our wider team provide 24/7/365 coverage, with P1 response in under 15 minutes. When we find an active threat, we isolate affected devices and accounts immediately, then guide you through recovery."
    ],
    "localPoints": [
      "Round-the-clock detection that covers nights, weekends and UK bank holidays",
      "Incident records and timelines that support UK GDPR breach reporting to the ICO",
      "Containment actions agreed in advance, so we can act at 2am without waiting for approval"
    ],
    "faqs": [
      {
        "q": "How is MDR different from antivirus?",
        "a": "Antivirus blocks known threats. MDR adds people who analyse behaviour across endpoints, identities and cloud services, hunt for attackers that slipped past automated tools and take action to contain them."
      },
      {
        "q": "Can MDR help if we have to report a breach to the ICO?",
        "a": "Yes. Under UK GDPR you may need to report certain breaches within 72 hours. Our incident timelines and evidence help you understand what happened and decide quickly whether and how to report."
      },
      {
        "q": "Do you work with our existing security tools?",
        "a": "Often, yes. We can work with established endpoint and SIEM platforms such as Microsoft Defender and Sentinel. Where tools are missing or weak, we recommend what to add."
      }
    ]
  },
  "cyber-essentials-london": {
    "intro": [
      "Cyber Essentials is increasingly required by London clients and public bodies, including central government contracts, NHS trusts and many City firms vetting their suppliers. Devopstrio takes organisations through Cyber Essentials and Cyber Essentials Plus, from gap analysis and technical remediation to completing the self-assessment and preparing for the Plus audit.",
      "We run the work from our City Road office in London, fixing issues such as unsupported software, weak MFA and firewall gaps directly. After certification, our 24/7 monitoring helps keep your controls in shape so annual renewal is not a scramble."
    ],
    "localPoints": [
      "Helps London suppliers meet Cyber Essentials requirements in government and NHS contracts",
      "Hands-on remediation, not just a checklist, from a London-based team",
      "Ongoing control monitoring that makes annual renewal straightforward"
    ],
    "faqs": [
      {
        "q": "Do we need Cyber Essentials to work with UK government or the NHS?",
        "a": "Many UK central government contracts that handle personal data or certain ICT services require Cyber Essentials, and many NHS bodies and large London firms ask suppliers for it. Check each tender, but having it in place widens the work you can bid for."
      },
      {
        "q": "What is the difference between Cyber Essentials and Cyber Essentials Plus?",
        "a": "Cyber Essentials is a verified self-assessment of five core technical controls. Cyber Essentials Plus covers the same controls but adds hands-on technical testing by an assessor. We prepare you for both."
      },
      {
        "q": "Do you issue the certificate yourselves?",
        "a": "No. Certificates are issued by accredited certification bodies under the IASME scheme. We get your systems ready, fix the gaps and support you through submission and the assessment."
      }
    ]
  },
  "microsoft-365-support-london": {
    "intro": [
      "Microsoft 365 is the working backbone of most London offices, from Teams calls with clients to SharePoint document libraries holding years of matter files. Devopstrio manages and secures it, covering Exchange Online, SharePoint, Teams governance, Intune device management and Entra ID with Zero Trust access policies.",
      "Support comes from our City Road office in London, with 24/7 monitoring of sign-in risk and service issues and a P1 response in under 15 minutes. Users get quick help with day-to-day problems, and administrators get a well-governed tenant."
    ],
    "localPoints": [
      "Tenant settings, retention and data handling aligned to UK GDPR",
      "Conditional Access and MFA configured to reduce email fraud risk for City and legal firms",
      "User support on GMT / BST for staff in the office, at home or travelling"
    ],
    "faqs": [
      {
        "q": "Is our Microsoft 365 data stored in the UK?",
        "a": "Microsoft offers UK data residency for core Microsoft 365 services for tenants provisioned in the UK. We can check your tenant's data location and advise on options if you need stronger guarantees."
      },
      {
        "q": "Can you help secure Microsoft 365 against phishing and account takeover?",
        "a": "Yes. We configure MFA, Conditional Access, Defender for Office 365 and sign-in risk alerts, and we monitor them so suspicious activity is dealt with quickly."
      },
      {
        "q": "Do you manage laptops and phones through Intune?",
        "a": "Yes. We enrol Windows, Mac, iOS and Android devices in Intune, apply security policies and handle app deployment, so new starters in your London office are productive on day one."
      }
    ]
  },
  "outsourced-it-support-london": {
    "intro": [
      "Hiring and keeping in-house IT staff is expensive in London, and a single IT person cannot cover every skill or every hour. Devopstrio acts as a complete outsourced IT department, providing the helpdesk, infrastructure administration, cybersecurity and virtual CIO guidance for organisations that would rather not build their own.",
      "We deliver it from our City Road office in London, with support available 24/7/365 and P1 issues answered in under 15 minutes. Your staff contact one team for everything, from a locked account to a strategic technology decision."
    ],
    "localPoints": [
      "A full IT team for less than the cost of hiring several London-salaried specialists",
      "Support hours that match your GMT / BST working day, with out-of-hours cover included",
      "Virtual CIO input on budgets, risk and suppliers as part of the service"
    ],
    "faqs": [
      {
        "q": "Is outsourced IT support right for a small London firm?",
        "a": "It suits many small and mid-sized London businesses that need reliable IT but cannot justify a full internal team. You get helpdesk, infrastructure and security expertise for a predictable monthly fee."
      },
      {
        "q": "How do staff contact you for help?",
        "a": "Staff can raise requests by email, phone, Teams or our ticketing portal. Urgent issues are triaged immediately, and P1 incidents get a response in under 15 minutes."
      },
      {
        "q": "Can you take over from our current IT provider?",
        "a": "Yes. We run a structured handover, collecting passwords, documentation and system access, then stabilise your environment before making improvements. We aim to make the switch invisible to your users."
      }
    ]
  },
  "co-managed-it-london": {
    "intro": [
      "Plenty of London organisations have a capable internal IT team that is stretched thin, short of specialist skills or unable to cover nights and weekends. Devopstrio's co-managed IT adds our engineers, tooling and out-of-hours cover alongside your people, while you keep control of priorities and decisions.",
      "We work from our City Road office in London as an extension of your team, picking up the areas you hand over, such as overnight monitoring, security or cloud. With 24/7/365 coverage, your internal staff no longer carry the on-call burden alone."
    ],
    "localPoints": [
      "Fills skills gaps that are hard and slow to hire for in the London market",
      "Out-of-hours cover so your in-house team is not on call every night",
      "Shared tooling and ticketing, so work is visible to both teams"
    ],
    "faqs": [
      {
        "q": "How do you split responsibilities with our IT team?",
        "a": "We agree a clear responsibility matrix at the start. For example, your team might own user support during the day while we cover monitoring, patching, security and out-of-hours incidents."
      },
      {
        "q": "Will our internal team lose control?",
        "a": "No. You set priorities and approve changes. We follow your standards and processes and report to your IT lead."
      },
      {
        "q": "Can co-managed IT support a project as well as daily operations?",
        "a": "Yes. Many London clients bring us in for a project, such as a cloud migration or security upgrade, while we also cover ongoing operations, so their team is not pulled away from daily work."
      }
    ]
  },
  "it-strategy-consulting-london": {
    "intro": [
      "London SMEs and mid-market firms often reach a point where IT has grown without a plan, with overlapping suppliers, ageing systems and spending nobody can fully explain. Devopstrio's IT strategy consulting builds technology roadmaps tied to business goals, covering budgeting, IT audits, supplier rationalisation, compliance alignment and fractional CIO advice.",
      "Consultants from our City Road office in London work with your leadership team and present findings in plain business terms. Because we also run 24/7 managed services, our recommendations are grounded in what it takes to operate the systems day to day."
    ],
    "localPoints": [
      "Roadmaps that account for UK GDPR, Cyber Essentials and FCA expectations",
      "Supplier reviews that reflect pricing and contract norms in the UK market",
      "Board-ready reporting for London leadership teams and investors"
    ],
    "faqs": [
      {
        "q": "What does an IT strategy engagement produce?",
        "a": "You get an assessment of your current IT, a prioritised roadmap with costs and timelines, a budget view and clear recommendations on suppliers, risks and compliance. We present it to your leadership team."
      },
      {
        "q": "Do you offer a part-time CIO for London businesses?",
        "a": "Yes. Our fractional CIO service gives you senior technology leadership for a set number of days each month, which suits firms that need direction but not a full-time executive."
      },
      {
        "q": "Can you help us prepare for regulatory scrutiny?",
        "a": "Yes. We review your IT against frameworks relevant to your sector, such as FCA operational resilience or UK GDPR, and include the gaps and fixes in your roadmap."
      }
    ]
  },
  "disaster-recovery-london": {
    "intro": [
      "For London businesses, an outage can come from ransomware, a failed server, a fire or flood in an office building, or a supplier failure, and regulators expect firms to recover within set tolerances. Devopstrio's disaster recovery as a service replicates critical systems to Azure, AWS or Google Cloud, with defined recovery point and recovery time objectives, documented runbooks and regular tested failovers.",
      "The service is run from our City Road office in London, with replication monitored 24/7. If you need to invoke DR, our engineers respond in under 15 minutes and lead the failover with you."
    ],
    "localPoints": [
      "Recovery targets that support FCA and PRA impact tolerances for important business services",
      "Replicas held in UK cloud regions for data residency",
      "Regular failover tests with evidence you can show auditors and insurers"
    ],
    "faqs": [
      {
        "q": "How does DR support FCA operational resilience rules?",
        "a": "FCA and PRA rules expect firms to stay within impact tolerances for important business services. We help you set recovery targets that match those tolerances, then prove them through regular tested failovers."
      },
      {
        "q": "Is disaster recovery the same as backup?",
        "a": "No. Backups protect data. Disaster recovery restores whole working systems within an agreed time, using replicated environments that can take over production when needed."
      },
      {
        "q": "How often do you test failover?",
        "a": "We agree a test schedule with you, usually at least once or twice a year for critical systems. Each test produces a report showing recovery times achieved and any fixes needed."
      }
    ]
  },
  "network-management-london": {
    "intro": [
      "London organisations often run networks across several offices, flexible workspaces and homes, with staff expecting fast Wi-Fi and reliable video calls wherever they sit. Devopstrio manages business networks end to end, covering SD-WAN, enterprise Wi-Fi, site-to-site VPNs and next-generation firewall policies.",
      "Our City Road office in London monitors your network 24/7, picking up failing links, saturated circuits and security events before users notice. P1 network outages get a response in under 15 minutes."
    ],
    "localPoints": [
      "Experience with multi-floor offices, serviced workspaces and multi-site London estates",
      "Firewall policies and logging that support Cyber Essentials and UK GDPR",
      "Coordination with UK carriers and broadband providers when circuits fail"
    ],
    "faqs": [
      {
        "q": "Can you manage networks across several London offices?",
        "a": "Yes. We manage networks across multiple sites, linking them through SD-WAN or VPNs with central monitoring and consistent firewall policy, so every office performs the same way."
      },
      {
        "q": "Do you deal with our internet provider when there is an outage?",
        "a": "Yes. We raise and chase faults with your carriers and broadband suppliers, and where you have backup links, we make sure traffic fails over automatically."
      },
      {
        "q": "Can you help with an office move in London?",
        "a": "Yes. We plan the network for the new space, coordinate circuit orders early and schedule the switchover to minimise disruption to your staff."
      }
    ]
  },
  "managed-devops-london": {
    "intro": [
      "London's technology and fintech companies compete hard for DevOps and platform engineers, and many teams lose weeks to broken pipelines and manual releases. Devopstrio's managed DevOps runs your build, test and deployment pipelines, infrastructure as code, artifact governance and deployment gates, so developers can release with confidence.",
      "Engineers at our City Road office in London work alongside your developers in the same time zone, with 24/7 coverage for pipeline and production issues. P1 incidents, such as a failed production deployment, get a response in under 15 minutes."
    ],
    "localPoints": [
      "Access to DevOps skills without competing in London's tight hiring market",
      "Change controls and audit trails that suit FCA-regulated fintechs",
      "Engineers on GMT / BST who join your sprint ceremonies and release planning"
    ],
    "faqs": [
      {
        "q": "Which DevOps tools do you work with?",
        "a": "We work with common tools such as GitHub Actions, Azure DevOps, GitLab CI, Terraform, OpenTofu, Ansible and Bicep. We usually build on what your team already uses."
      },
      {
        "q": "Can managed DevOps help a regulated fintech?",
        "a": "Yes. We add approval gates, segregation of duties, audit logs and infrastructure as code, which give you a clear record of what changed and who approved it."
      },
      {
        "q": "Will you replace our developers' current workflow?",
        "a": "No. We improve and automate the workflow you have, removing manual steps and flaky builds, and we document everything so your team understands how it works."
      }
    ]
  },
  "kubernetes-management-london": {
    "intro": [
      "Kubernetes runs production workloads for many London SaaS platforms, trading systems and streaming services, but keeping clusters secure and up to date is demanding work. Devopstrio manages production clusters on AKS, EKS, GKE and self-managed platforms, covering provisioning, security hardening, autoscaling, ingress and zero-downtime version upgrades.",
      "We deliver the service from our City Road office in London, with 24/7 monitoring of cluster and workload health. P1 incidents get a response in under 15 minutes, so a failing node or broken deployment is dealt with quickly."
    ],
    "localPoints": [
      "Clusters run in UK cloud regions to keep data in the UK",
      "Hardening and network policy that support UK GDPR and FCA resilience expectations",
      "Upgrades planned around London release schedules and trading hours"
    ],
    "faqs": [
      {
        "q": "Which Kubernetes platforms do you manage?",
        "a": "We manage Azure Kubernetes Service, Amazon EKS, Google Kubernetes Engine and self-managed clusters. Most London clients run managed services in a UK region."
      },
      {
        "q": "How do you upgrade clusters without downtime?",
        "a": "We test upgrades in non-production first, check for deprecated APIs, then roll node pools gradually with pod disruption budgets in place so workloads keep serving traffic."
      },
      {
        "q": "Do you help with Kubernetes security?",
        "a": "Yes. We apply role-based access control, network policies, image scanning, secrets management and admission controls, and we monitor clusters continuously for risky changes."
      }
    ]
  },
  "managed-it-services-nashville": {
    "intro": [
      "Devopstrio provides managed IT services for organizations across Middle Tennessee, from healthcare operators and music and media businesses in Nashville to distribution firms along the I-40, I-65 and I-24 corridors. We take on device fleet monitoring, user support, infrastructure administration, cloud operations and security as one service with defined SLAs. Whether you need full day-to-day IT management or help with a single area such as Microsoft 365, cybersecurity or disaster recovery, this page is the starting point for every service we offer in the Nashville area.",
      "Our Mt. Juliet office at 522 Aventura Dr, in the Nashville area, anchors the service, backed by 24/7/365 monitoring and a < 15 min response target for P1 incidents. Work is scheduled around US Central Time, and our wider team covers the overnight hours so issues are picked up whenever they occur."
    ],
    "localPoints": [
      "Account management and planning from our Mt. Juliet office, aligned to US Central Time business hours",
      "Controls mapped to HIPAA, SOC 2, PCI-DSS and the Tennessee Information Protection Act where they apply to you",
      "24/7/365 monitoring with a < 15 min P1 response target and a 99.99% target availability for managed platforms"
    ],
    "faqs": [
      {
        "q": "Do you have an office in the Nashville area?",
        "a": "Yes. Our office is at 522 Aventura Dr, Mt Juliet, Tennessee 37122, east of downtown Nashville. Most support is delivered remotely, with the office handling account management, planning and service reviews for Middle Tennessee clients."
      },
      {
        "q": "Which Nashville-area industries do you support?",
        "a": "We work most often with healthcare and life sciences organizations, music, media and creative businesses, logistics and supply chain companies, and technology and SaaS firms. The service adapts to each sector's compliance needs, such as HIPAA for healthcare data or PCI-DSS for card payments."
      },
      {
        "q": "What does managed IT cover for a Nashville business?",
        "a": "It typically includes help desk support, device and server monitoring, patching, backup, Microsoft 365 administration, network management and security tooling under one agreement. You can also add cloud management, managed detection and response, disaster recovery or IT strategy consulting as your needs grow."
      }
    ]
  },
  "cloud-managed-services-nashville": {
    "intro": [
      "Nashville organizations increasingly run workloads across Microsoft Azure, AWS and Google Cloud, often without an in-house team to watch them around the clock. Our cloud managed service takes on monitoring, patching, backups, security and cost control for those platforms, so a growing healthcare provider or SaaS company in Middle Tennessee can focus on its own product and patients.",
      "The service is run from our Mt. Juliet office in the Nashville area, with planning and reviews held during Central Time hours. Monitoring and incident response continue 24/7, with a < 15 min target for P1 incidents."
    ],
    "localPoints": [
      "One team for Azure, AWS and Google Cloud estates, coordinated from Mt. Juliet",
      "Cloud regions and backup locations chosen to keep regulated data inside the United States",
      "Monthly operations and cost reviews scheduled in US Central Time"
    ],
    "faqs": [
      {
        "q": "Can you manage a mix of Azure and AWS for a Nashville company?",
        "a": "Yes. Many Middle Tennessee businesses use more than one cloud, and we manage them under a single runbook, monitoring stack and escalation path rather than separate contracts per provider."
      },
      {
        "q": "How do you handle HIPAA workloads in the cloud?",
        "a": "For healthcare clients we use HIPAA-eligible cloud services, enforce encryption and access logging, and keep protected health information in US regions. We document the controls so they can support your own HIPAA risk assessment."
      },
      {
        "q": "Who responds if something fails overnight?",
        "a": "Our 24/7/365 operations team picks up alerts at any hour, works the incident against agreed runbooks and escalates to your named contacts based on severity, with a < 15 min target for P1 response."
      }
    ]
  },
  "azure-managed-services-nashville": {
    "intro": [
      "For Nashville-area organizations built on Microsoft, Azure often hosts line-of-business applications, file services and identity alongside Microsoft 365. We manage Azure virtual machine fleets, patching, subscription governance and monitoring, which suits healthcare groups, professional firms and media companies in Middle Tennessee that want Azure run properly without hiring a dedicated cloud team.",
      "Day-to-day administration and governance reviews are led from our Mt. Juliet office in the Nashville area on Central Time. Azure Monitor alerts are handled 24/7, with a < 15 min P1 response target."
    ],
    "localPoints": [
      "Workloads placed in US Azure regions, such as South Central US or East US, to meet data residency needs",
      "Azure Policy and role-based access set up to support HIPAA and SOC 2 evidence",
      "Patch windows scheduled outside Central Time business hours"
    ],
    "faqs": [
      {
        "q": "Which Azure region is best for a Nashville business?",
        "a": "There is no Azure region in Tennessee, so most Middle Tennessee clients use a central or eastern US region for low latency, paired with a second US region for resilience. We recommend a pairing based on your applications and recovery needs."
      },
      {
        "q": "Can you take over an Azure environment set up by another provider?",
        "a": "Yes. We start with an assessment of subscriptions, networking, identity and backups, fix urgent risks, then bring the environment under our monitoring and change process."
      },
      {
        "q": "Do you manage Azure Virtual Desktop for remote staff?",
        "a": "Yes. Nashville-area firms with hybrid teams often use Azure Virtual Desktop, and we handle host pools, images, scaling and user support as part of the managed service."
      }
    ]
  },
  "aws-managed-services-nashville": {
    "intro": [
      "Many SaaS startups and digital teams in Nashville build on Amazon Web Services, and the healthcare technology firms that cluster around the city's large health systems often do too. We provide 24/7 AWS operations covering EC2 fleets, multi-AZ resilience and CloudWatch monitoring, so engineering teams can spend their time on product work rather than infrastructure.",
      "Our Mt. Juliet office in the Nashville area coordinates onboarding, architecture reviews and reporting in Central Time. Incidents are worked around the clock with a < 15 min P1 response target."
    ],
    "localPoints": [
      "Production workloads designed across multiple Availability Zones in US AWS regions",
      "AWS account structure and logging set up to support SOC 2 and HIPAA audits",
      "Escalation contacts and change windows agreed in US Central Time"
    ],
    "faqs": [
      {
        "q": "Which AWS region do Nashville companies usually use?",
        "a": "US East (Ohio) and US East (N. Virginia) are common choices for Middle Tennessee because of latency and service availability. We pick regions based on your users, compliance needs and disaster recovery plan."
      },
      {
        "q": "Can you support a Nashville health tech company on AWS?",
        "a": "Yes. We work with HIPAA-eligible AWS services, encryption, CloudTrail logging and least-privilege IAM so protected health information is handled in line with your compliance program."
      },
      {
        "q": "Do we keep control of our AWS accounts?",
        "a": "Yes. Accounts stay in your name. We operate them through scoped roles that you can review or revoke, and every change goes through an agreed process."
      }
    ]
  },
  "google-cloud-managed-services-nashville": {
    "intro": [
      "Google Cloud appeals to Nashville organizations with heavy data and analytics needs, from media companies working with streaming and audience data to logistics firms tracking freight across Middle Tennessee. We manage Compute Engine fleets, Google Cloud Monitoring and patching so those platforms stay stable and secure.",
      "The service is coordinated from our Mt. Juliet office in the Nashville area during Central Time hours, with 24/7 monitoring behind it. P1 incidents carry a < 15 min response target."
    ],
    "localPoints": [
      "Projects and data kept in US Google Cloud regions",
      "Organization policies and IAM structured to support SOC 2 and PCI-DSS requirements",
      "Operational reviews held during US Central Time business hours"
    ],
    "faqs": [
      {
        "q": "Is Google Cloud a good fit for Nashville media and analytics teams?",
        "a": "It can be, especially where BigQuery and data pipelines are central to the business. We help run the infrastructure around those workloads so your analysts and developers are not stuck managing servers."
      },
      {
        "q": "Can you manage Google Cloud alongside Microsoft 365?",
        "a": "Yes. Many Nashville businesses use Microsoft 365 for productivity and Google Cloud for applications. We manage both and connect identity so staff do not juggle separate logins."
      },
      {
        "q": "What happens when a Google Cloud service has an outage?",
        "a": "Our team monitors provider status and your own workloads 24/7, follows the failover steps in your runbook where available and keeps your contacts updated until service is restored."
      }
    ]
  },
  "azure-cost-optimization-nashville": {
    "intro": [
      "As Nashville companies have grown quickly, Azure bills have often grown faster, with oversized VMs, forgotten test environments and unused reservations. Our Azure cost optimization service uses billing and usage data to plan reservations and Azure Savings Plans, adopt Spot instances where suitable and remove waste for Middle Tennessee organizations.",
      "Analysis and recommendations come from our Mt. Juliet office in the Nashville area, with findings reviewed in Central Time meetings. Savings changes are made in agreed windows, and the environments stay under 24/7 monitoring throughout."
    ],
    "localPoints": [
      "Cost reviews timed around your fiscal calendar and budgeting cycle",
      "Chargeback and tagging by department, clinic or production, depending on how you run",
      "Changes scheduled outside Central Time business hours to avoid disruption"
    ],
    "faqs": [
      {
        "q": "How quickly can a Nashville business see Azure savings?",
        "a": "Quick wins such as deleting idle resources and rightsizing VMs usually show up on the next monthly bill. Reservation and Savings Plan commitments take longer to plan because they depend on stable usage patterns."
      },
      {
        "q": "Will cost cutting affect HIPAA or security controls?",
        "a": "No. We do not remove logging, backups or security tooling to save money. Recommendations are checked against your compliance requirements before anything changes."
      },
      {
        "q": "Can you help us forecast Azure spend for next year?",
        "a": "Yes. We build a forecast from current usage, planned projects and commitment options so finance teams in Middle Tennessee have a realistic number to budget against."
      }
    ]
  },
  "aws-cost-optimization-nashville": {
    "intro": [
      "Nashville's SaaS and health tech companies often scale on AWS faster than they review the bill. Our AWS cost optimization service tackles Savings Plans, Reserved Instance management, Graviton migration and idle resource cleanup, giving finance and engineering teams in Middle Tennessee a clearer view of where the money goes.",
      "The work is led from our Mt. Juliet office in the Nashville area, with recommendations walked through in Central Time sessions. Approved changes are rolled out carefully while 24/7 monitoring watches for any performance impact."
    ],
    "localPoints": [
      "Cost allocation tags mapped to products, customers or business units",
      "Commitment purchases planned around your growth and funding cycle",
      "Monthly savings reports delivered on a US Central Time schedule"
    ],
    "faqs": [
      {
        "q": "Is moving to Graviton worthwhile for a Nashville startup?",
        "a": "Often, yes, for workloads that run on Linux and supported runtimes. We test compatibility and performance first, then migrate in stages so the price-performance gains do not come with surprises."
      },
      {
        "q": "Do you take a percentage of the savings?",
        "a": "Pricing is agreed up front based on the scope of work. We can discuss the commercial model that suits your business during an initial review."
      },
      {
        "q": "Can you reduce costs without slowing our engineering team?",
        "a": "Yes. We automate scheduling and cleanup of non-production resources and set up budget alerts, so developers keep working the same way while waste is caught early."
      }
    ]
  },
  "cloud-migration-nashville": {
    "intro": [
      "Many Middle Tennessee organizations still run key systems in local server rooms or colocation facilities, from practice management platforms to warehouse and freight applications. Our cloud migration service moves servers, applications, databases and data centers to Azure, AWS or Google Cloud in planned waves, with tested cutover, rollback and hypercare.",
      "Discovery, planning and stakeholder workshops are run from our Mt. Juliet office in the Nashville area on Central Time. Cutovers are scheduled for low-traffic windows, and our 24/7 team supports the hypercare period with a < 15 min P1 response target."
    ],
    "localPoints": [
      "Cutover windows planned around your Central Time operating hours and peak seasons",
      "Target environments built in US regions to keep regulated data onshore",
      "HIPAA and PCI-DSS controls designed into the landing zone before data moves"
    ],
    "faqs": [
      {
        "q": "Can you migrate a Nashville healthcare practice's systems to the cloud?",
        "a": "Yes. We assess each application for cloud readiness and vendor support, design HIPAA-aligned landing zones and move data with encryption in transit and at rest."
      },
      {
        "q": "How do you avoid downtime for a logistics operation that runs around the clock?",
        "a": "We use replication to keep systems in sync before cutover, pick the quietest window in your shipping schedule and keep a tested rollback plan ready if anything does not behave as expected."
      },
      {
        "q": "What happens to our on-premises hardware after migration?",
        "a": "Once workloads are stable in the cloud, we help you plan decommissioning, including secure data wiping and the end of any colocation or support contracts."
      }
    ]
  },
  "cloud-security-nashville": {
    "intro": [
      "Cloud misconfigurations are a common cause of data exposure, and for Nashville healthcare, payments and SaaS organizations the consequences can include regulatory action as well as lost trust. Our cloud security service covers posture management, least-privilege identity, encryption and key management, workload protection and remediation of misconfigurations across Azure, AWS and Google Cloud.",
      "Security reviews and remediation planning are led from our Mt. Juliet office in the Nashville area during Central Time hours. Critical findings are tracked 24/7, with a < 15 min P1 response target."
    ],
    "localPoints": [
      "Posture checks mapped to HIPAA, SOC 2 and PCI-DSS control requirements",
      "Guidance on safeguards that support the Tennessee Information Protection Act",
      "Findings and remediation progress reported on a Central Time cadence"
    ],
    "faqs": [
      {
        "q": "Does the Tennessee Information Protection Act affect our cloud setup?",
        "a": "If your business falls within the law's scope, it expects reasonable safeguards for personal information. We help you implement and document controls such as encryption, access management and logging, though legal interpretation should come from your counsel."
      },
      {
        "q": "Can you help prepare for a SOC 2 audit?",
        "a": "Yes. Many Nashville SaaS companies need SOC 2 to win enterprise customers. We put cloud controls in place and collect evidence that supports your audit, working alongside your chosen auditor."
      },
      {
        "q": "How often do you check our cloud for misconfigurations?",
        "a": "Continuously. Posture tooling scans your environment around the clock, and we prioritize findings by risk so critical issues are fixed first."
      }
    ]
  },
  "managed-cybersecurity-nashville": {
    "intro": [
      "Healthcare organizations are frequent ransomware targets, and Nashville's concentration of health systems, clinics and their suppliers makes strong security a priority across Middle Tennessee. Our managed cybersecurity service combines a 24/7 security operations center, managed detection and response and endpoint defense under one provider.",
      "The program is managed from our Mt. Juliet office in the Nashville area, where security reviews and planning take place in Central Time. Our SOC watches for threats 24/7/365, with a < 15 min response target for P1 incidents."
    ],
    "localPoints": [
      "Security controls aligned to HIPAA, PCI-DSS and SOC 2 requirements",
      "Breach response planning that reflects Tennessee notification requirements",
      "Quarterly security reviews scheduled in US Central Time"
    ],
    "faqs": [
      {
        "q": "Why do Nashville healthcare suppliers need managed cybersecurity?",
        "a": "Attackers often reach large health systems through smaller vendors and partners. Health systems increasingly expect their suppliers to show strong security, and a managed SOC helps you meet those expectations without building one in-house."
      },
      {
        "q": "What is included in your managed cybersecurity service?",
        "a": "It covers 24/7 SOC monitoring, endpoint detection and response, threat hunting, incident containment, vulnerability scanning and security reporting. The exact scope is agreed based on your risks and existing tools."
      },
      {
        "q": "Can you work with our existing security tools?",
        "a": "In many cases, yes. We review what you already have, integrate tools that are effective and recommend replacements only where there are clear gaps."
      }
    ]
  },
  "managed-detection-response-nashville": {
    "intro": [
      "Threats rarely arrive during office hours, and a ransomware attack that starts on a Friday night can halt a Nashville clinic, studio or distribution center by Monday morning. Our managed detection and response service provides continuous threat hunting, behavioral endpoint telemetry, alert correlation and rapid containment for organizations across Middle Tennessee.",
      "Onboarding, tuning and incident reviews are coordinated from our Mt. Juliet office in the Nashville area on Central Time. Analysts monitor and respond 24/7/365, with a < 15 min target to begin containment of P1 threats."
    ],
    "localPoints": [
      "Overnight and weekend coverage beyond Central Time business hours",
      "Incident records kept to support HIPAA and SOC 2 reporting",
      "Containment playbooks agreed with your Nashville-area leadership in advance"
    ],
    "faqs": [
      {
        "q": "How is MDR different from antivirus for a Nashville business?",
        "a": "Antivirus blocks known threats. MDR adds people who watch endpoint behavior around the clock, investigate suspicious activity and act quickly to isolate devices when an attack is underway."
      },
      {
        "q": "Will you isolate a device without asking us first?",
        "a": "We agree the rules with you during onboarding. Many clients authorize immediate isolation for high-confidence threats, with notification right after, while lower-risk actions wait for approval."
      },
      {
        "q": "Does MDR help with cyber insurance requirements?",
        "a": "Insurers often ask about endpoint detection and 24/7 monitoring when underwriting policies. MDR can help you answer those questions, though coverage terms are set by your insurer."
      }
    ]
  },
  "vulnerability-management-nashville": {
    "intro": [
      "Unpatched systems remain one of the easiest ways into a network, whether that is an internet-facing firewall at a Nashville media company or an old server in a Mt. Juliet warehouse. Our vulnerability management service runs continuous automated scanning across your external perimeter and internal devices, prioritizes findings by real risk and drives patch remediation.",
      "Scans and remediation plans are managed from our Mt. Juliet office in the Nashville area, with reporting delivered in Central Time. Critical exposures are flagged 24/7 so urgent fixes do not wait for the next business day."
    ],
    "localPoints": [
      "Scanning schedules set outside Central Time production hours",
      "Reports structured to support PCI-DSS, HIPAA and SOC 2 requirements",
      "Risk-based prioritization so small IT teams fix what matters first"
    ],
    "faqs": [
      {
        "q": "Do you scan both internet-facing and internal systems?",
        "a": "Yes. We scan your external perimeter for exposed services and use agents or internal scanners to assess laptops, servers and cloud workloads inside your network."
      },
      {
        "q": "Can vulnerability scanning help with PCI-DSS for Nashville retailers and venues?",
        "a": "Yes. Businesses that take card payments, including restaurants, venues and retailers, generally need regular vulnerability scans under PCI-DSS. We run internal scans and help coordinate external scans with an approved scanning vendor where required."
      },
      {
        "q": "Do you just send reports, or do you fix the issues?",
        "a": "We do both. Findings are prioritized, and we patch or reconfigure systems we manage, while providing clear remediation steps for anything your own team owns."
      }
    ]
  },
  "microsoft-365-support-nashville": {
    "intro": [
      "Microsoft 365 is the daily workspace for many Nashville offices, from law firms and accounting practices to healthcare administration and music industry management companies. We provide administration and security for Exchange Online, SharePoint, Teams, Intune device management and Microsoft Entra ID, with a Zero Trust approach to identity.",
      "Support is delivered from our Mt. Juliet office in the Nashville area during Central Time business hours, with 24/7 monitoring of security alerts and service health. Account compromises and other P1 issues have a < 15 min response target."
    ],
    "localPoints": [
      "User support available throughout the Central Time working day",
      "Data loss prevention and retention policies configured for HIPAA needs",
      "Intune policies for staff working between Nashville offices, home and the road"
    ],
    "faqs": [
      {
        "q": "Can Microsoft 365 be used for HIPAA-regulated work in Nashville?",
        "a": "Microsoft offers a business associate agreement for eligible Microsoft 365 services. We configure encryption, access controls, audit logging and retention so your tenant supports HIPAA requirements."
      },
      {
        "q": "How do you protect staff from phishing and account takeover?",
        "a": "We enforce multi-factor authentication, conditional access, safe links and attachment scanning, and we monitor sign-in activity so suspicious logins are blocked and investigated quickly."
      },
      {
        "q": "Can you help us move from Google Workspace or on-premises Exchange?",
        "a": "Yes. We plan and run mailbox, file and calendar migrations to Microsoft 365, then set up Teams and SharePoint so staff can work the way they need to."
      }
    ]
  },
  "outsourced-it-support-nashville": {
    "intro": [
      "Many small and mid-sized businesses around Nashville, Mt. Juliet, Franklin and Murfreesboro do not have the scale to justify a full internal IT department. Our outsourced IT support acts as that department, covering help desk, infrastructure administration, cybersecurity and vCIO leadership under one agreement.",
      "The service is anchored at our Mt. Juliet office in the Nashville area, with help desk coverage through the Central Time working day. Critical systems are monitored 24/7, and P1 incidents carry a < 15 min response target."
    ],
    "localPoints": [
      "Help desk aligned to Middle Tennessee working hours in US Central Time",
      "vCIO planning that reflects local compliance needs such as HIPAA and PCI-DSS",
      "One point of contact for all IT vendors, from internet providers to software suppliers"
    ],
    "faqs": [
      {
        "q": "Is outsourced IT cheaper than hiring for a Nashville small business?",
        "a": "For many smaller firms, yes, because you get help desk, security and strategic advice without the cost of several full-time hires. We can compare the options against your current setup."
      },
      {
        "q": "Do you support businesses outside Nashville itself?",
        "a": "Yes. We support organizations throughout Middle Tennessee and beyond. Support is delivered remotely, with our Mt. Juliet office handling account management and planning."
      },
      {
        "q": "What does vCIO leadership include?",
        "a": "A virtual CIO meets with your leadership regularly to review technology risks, budgets and roadmaps, so IT decisions support where the business is heading."
      }
    ]
  },
  "co-managed-it-nashville": {
    "intro": [
      "Middle Tennessee's competitive tech job market can leave internal IT teams stretched, especially at fast-growing healthcare, logistics and technology organizations. Our co-managed IT service adds Devopstrio engineers, tooling and out-of-hours cover alongside your staff, so you keep control while we fill gaps in skills, capacity and coverage.",
      "Collaboration with your team runs through our Mt. Juliet office in the Nashville area, with shared ticket queues and stand-ups on Central Time. Our engineers provide 24/7 cover for nights, weekends and holidays when your team is off."
    ],
    "localPoints": [
      "Nights, weekends and holiday cover outside your Central Time schedule",
      "Shared service desk and documentation, so nothing is lost between teams",
      "Specialist help for projects such as cloud, security or compliance work"
    ],
    "faqs": [
      {
        "q": "How does co-managed IT work with our existing Nashville IT team?",
        "a": "We agree who owns what, from tickets and patching to security alerts, then share tools and documentation. Your team stays in charge of priorities, and we take on the work you hand over."
      },
      {
        "q": "Can you cover our team's after-hours on-call rotation?",
        "a": "Yes. Many clients use us to take overnight and weekend alerts so their own staff are not on call every week, escalating only when a decision needs your team."
      },
      {
        "q": "Can we scale co-managed support up for a project?",
        "a": "Yes. You can add engineering capacity for projects such as an office move, migration or security rollout, then scale back once it is complete."
      }
    ]
  },
  "it-strategy-consulting-nashville": {
    "intro": [
      "Nashville's growth has pushed many local organizations to rethink their technology, whether that means scaling systems for new locations, preparing for acquisition or meeting stricter compliance demands from health system partners. Our IT strategy consulting delivers technology roadmaps tied to business goals, IT budgeting, audits, vendor rationalization, compliance alignment and fractional CIO advice.",
      "Workshops and leadership sessions are led from our Mt. Juliet office in the Nashville area during Central Time hours. Recommendations draw on the same team that provides 24/7 operations, so plans stay grounded in how systems actually run."
    ],
    "localPoints": [
      "Roadmaps that account for HIPAA, SOC 2, PCI-DSS and Tennessee privacy requirements",
      "Budget planning aligned to your fiscal year and board calendar",
      "Strategy sessions held in US Central Time with your leadership team"
    ],
    "faqs": [
      {
        "q": "What does an IT strategy engagement look like for a Nashville company?",
        "a": "It usually starts with interviews and an audit of systems, spend and risks. We then produce a prioritized roadmap with budgets and timelines, and can stay on as fractional CIO to guide delivery."
      },
      {
        "q": "Can you help us prepare IT for a merger or acquisition?",
        "a": "Yes. We assess technology risks and integration costs during due diligence and plan how systems, identities and data will be combined after the deal."
      },
      {
        "q": "Do you recommend specific vendors?",
        "a": "We recommend what fits your needs and budget. Part of the work is often reducing overlapping tools and renegotiating contracts with vendors you already use."
      }
    ]
  },
  "disaster-recovery-nashville": {
    "intro": [
      "Middle Tennessee has seen how quickly severe weather can disrupt business, from flooding to tornadoes, and a cyberattack can be just as damaging. Our disaster recovery service replicates critical systems to Azure, AWS or Google Cloud, with defined RPO and RTO targets, documented recovery plans and regularly tested failovers.",
      "Recovery planning and test scheduling are coordinated from our Mt. Juliet office in the Nashville area on Central Time. If you need to fail over, our team is available 24/7/365 to run the plan with you."
    ],
    "localPoints": [
      "Recovery sites in US cloud regions outside Middle Tennessee, away from local weather risk",
      "Failover tests scheduled for quiet periods in your Central Time week",
      "Recovery documentation that supports HIPAA contingency planning requirements"
    ],
    "faqs": [
      {
        "q": "Why replicate Nashville systems to a different region?",
        "a": "A disaster that affects Middle Tennessee could also affect a nearby backup site. Replicating to a cloud region in another part of the country keeps your recovery copy away from the same local risk."
      },
      {
        "q": "How often do you test failover?",
        "a": "We agree a schedule with you, commonly at least once or twice a year for critical systems. Each test is documented, and any gaps are fixed before the next one."
      },
      {
        "q": "Does disaster recovery protect against ransomware?",
        "a": "It is a key part of the defense. We keep protected, point-in-time copies so systems can be restored to a clean state if production data is encrypted or damaged."
      }
    ]
  },
  "network-management-nashville": {
    "intro": [
      "Organizations that operate across Middle Tennessee, such as multi-site clinics, venues and distribution centers along I-40 and I-24, depend on networks that connect every location reliably. Our network management service covers SD-WAN, enterprise Wi-Fi, site-to-site VPNs and next-generation firewall policies end to end.",
      "Network design and change planning are handled from our Mt. Juliet office in the Nashville area during Central Time hours. Links, devices and firewalls are monitored 24/7, with a < 15 min response target for P1 outages."
    ],
    "localPoints": [
      "SD-WAN and VPN links between Nashville-area sites and cloud platforms",
      "Firewall and segmentation rules supporting PCI-DSS and HIPAA requirements",
      "Maintenance windows set outside your Central Time operating hours"
    ],
    "faqs": [
      {
        "q": "Can you manage networks across several Middle Tennessee locations?",
        "a": "Yes. We manage connectivity for multi-site organizations remotely, using SD-WAN and centralized firewall management so every location follows the same policies."
      },
      {
        "q": "Do you work with our existing internet providers?",
        "a": "Yes. We act as your point of contact with carriers, log faults on your behalf and track them through to resolution."
      },
      {
        "q": "How do you secure guest Wi-Fi at clinics or venues?",
        "a": "We separate guest traffic from business and clinical networks, apply bandwidth and content controls and keep payment and patient systems isolated."
      }
    ]
  },
  "managed-devops-nashville": {
    "intro": [
      "Nashville's growing software community, including health tech and music technology startups, needs reliable release pipelines without building a large platform team. Our managed DevOps service covers GitOps workflows, automated CI/CD pipelines, Kubernetes cluster administration and infrastructure as code.",
      "Pipeline design and sprint planning are coordinated from our Mt. Juliet office in the Nashville area on Central Time, so we work in step with your developers. Production platforms are monitored 24/7, with a < 15 min P1 response target."
    ],
    "localPoints": [
      "Collaboration with your engineers during US Central Time working hours",
      "Pipelines with security scanning and audit trails that support SOC 2",
      "Infrastructure as code that keeps every environment consistent and reviewable"
    ],
    "faqs": [
      {
        "q": "Can you support a small Nashville development team?",
        "a": "Yes. Smaller teams often use us as their platform function, so developers can ship features while we maintain pipelines, environments and infrastructure."
      },
      {
        "q": "Which CI/CD tools do you work with?",
        "a": "We commonly work with GitHub Actions, Azure DevOps, GitLab CI and Argo CD, and we can build on the tools your team already uses."
      },
      {
        "q": "How does managed DevOps help with SOC 2?",
        "a": "Automated pipelines create a record of who changed what and when, enforce code review and run security checks, which provides useful evidence for change management controls."
      }
    ]
  },
  "kubernetes-management-nashville": {
    "intro": [
      "Kubernetes gives Nashville SaaS and health tech companies a flexible way to scale, but running production clusters safely takes specialist skills. Our Kubernetes management service handles cluster provisioning, security hardening, pod autoscaling, ingress configuration and zero-downtime version upgrades on AKS, EKS, GKE and self-managed platforms.",
      "Cluster planning and upgrade scheduling run through our Mt. Juliet office in the Nashville area on Central Time. Our engineers watch cluster health 24/7 and respond to P1 incidents within a < 15 min target."
    ],
    "localPoints": [
      "Upgrades planned for low-traffic windows in US Central Time",
      "Network policies, secrets management and audit logging to support HIPAA and SOC 2",
      "Clusters run in US cloud regions to keep data onshore"
    ],
    "faqs": [
      {
        "q": "Should our Nashville startup use managed Kubernetes or self-host?",
        "a": "Most smaller teams are better served by AKS, EKS or GKE, which handle the control plane for you. We can help you decide based on cost, skills and workload needs."
      },
      {
        "q": "How do you upgrade clusters without downtime?",
        "a": "We test upgrades in a non-production environment, use rolling node upgrades and pod disruption budgets, and keep a rollback plan ready for each change."
      },
      {
        "q": "Can you run regulated healthcare workloads on Kubernetes?",
        "a": "Yes. We apply pod security standards, encryption, strict network policies and audit logging so containerized workloads can meet HIPAA requirements."
      }
    ]
  },
  "managed-it-services-bengaluru": {
    "intro": [
      "Bengaluru runs on technology, from SaaS and product companies along the Outer Ring Road to global capability centres in Whitefield and fintech, biotech and e-commerce firms across the city. Our managed IT services give these organisations one accountable partner for end-user devices, service desk, Microsoft 365, networks, cloud platforms and security, so internal teams can stay focused on the product. Engagements cover everything from a single fast-growing start-up office to multi-floor GCC campuses supporting teams in other time zones.",
      "The service is run from our Embassy Golf Links office in Bengaluru, with a 24/7/365 operations desk that monitors, patches and supports your estate around the clock. Priority 1 incidents receive a response in under 15 minutes, and every engagement is backed by a 99.99% target availability for the platforms we manage."
    ],
    "localPoints": [
      "Service desk and escalation staffed in India Standard Time, with overnight cover for teams supporting US and European headquarters",
      "Controls and reporting aligned to the DPDP Act 2023, CERT-In directions, ISO 27001 and RBI guidelines for regulated entities",
      "One contract spanning devices, Microsoft 365, networks, Azure, AWS, Google Cloud and security operations"
    ],
    "faqs": [
      {
        "q": "Which Bengaluru organisations is managed IT a good fit for?",
        "a": "It suits SaaS and product companies, global capability centres, fintech and banking firms, healthcare and biotech businesses and retail or e-commerce teams that want their day-to-day IT handled to a defined SLA. We support both single offices and companies with staff spread across Bengaluru and other Indian cities."
      },
      {
        "q": "Can you support a global capability centre that works to its parent company's IT standards?",
        "a": "Yes. We work within the parent organisation's policies, tooling and change processes, and can provide follow-the-sun cover so the Bengaluru centre and its headquarters see a single, consistent service. Reporting can be produced for both local leadership and the global IT function."
      },
      {
        "q": "How do you handle CERT-In incident reporting for Bengaluru clients?",
        "a": "Our 24/7 security monitoring is set up to identify reportable incidents quickly and support you in meeting the CERT-In six-hour reporting window. We also help configure log retention and time synchronisation in line with the CERT-In directions, and keep a clear record of actions taken during an incident."
      }
    ]
  },
  "cloud-managed-services-bengaluru": {
    "intro": [
      "Many Bengaluru product companies were built on the cloud from day one, and their platforms now span several accounts, subscriptions or projects that need consistent care. Our cloud managed services take on the daily operation of Azure, AWS and Google Cloud estates: monitoring, patching, backups, security baselines and cost control. That frees engineering teams in the city's SaaS and GCC sector to spend their time on features rather than platform upkeep.",
      "Operations are coordinated from our Embassy Golf Links office in Bengaluru and run 24/7/365, with alerts triaged by engineers rather than left in a queue. Priority 1 cloud incidents receive a response in under 15 minutes against a 99.99% target availability."
    ],
    "localPoints": [
      "Experience operating workloads in India regions, including Azure Central India, AWS Mumbai and Hyderabad, and Google Cloud Mumbai and Delhi",
      "Backup and log retention configured with DPDP Act 2023 and CERT-In requirements in mind",
      "Monthly service reviews scheduled in India Standard Time, with written reports for global stakeholders"
    ],
    "faqs": [
      {
        "q": "Do you manage multi-cloud estates for Bengaluru companies?",
        "a": "Yes. It is common for Bengaluru SaaS firms to run production on one provider and analytics or acquired products on another. We manage Azure, AWS and Google Cloud under one runbook, one monitoring view and one escalation path."
      },
      {
        "q": "Can our data stay in India cloud regions?",
        "a": "We can design and operate your platform so that production data, backups and logs stay within India regions where your customers, contracts or regulators expect it. Where a global service must be used, we document what data leaves the region and why."
      },
      {
        "q": "Will we lose control of our cloud accounts?",
        "a": "No. You keep ownership of every account, subscription and project. We work through role-based access that you can review or revoke, and every change we make is logged and visible to your team."
      }
    ]
  },
  "azure-managed-services-bengaluru": {
    "intro": [
      "Microsoft Azure is a common choice for Bengaluru global capability centres whose parent companies already standardise on Microsoft, and for fintech and healthcare firms that rely on Entra ID and Microsoft 365. Our Azure managed services cover virtual machine fleets, automated patching, subscription governance, monitoring and backup, run to a contractual SLA. The aim is a stable, well-governed Azure estate that your developers can build on with confidence.",
      "Azure operations are managed from our Embassy Golf Links office in Bengaluru with 24/7/365 monitoring and on-call engineers. Priority 1 incidents receive a response in under 15 minutes, with a 99.99% target availability for the services in scope."
    ],
    "localPoints": [
      "Workload placement across Azure Central India (Pune), South India (Chennai) and West India (Mumbai)",
      "Azure Policy and logging baselines mapped to the DPDP Act 2023 and RBI guidelines where relevant",
      "Change windows planned around India Standard Time and your headquarters' business hours"
    ],
    "faqs": [
      {
        "q": "Which Azure regions do you recommend for Bengaluru workloads?",
        "a": "Most Bengaluru clients use Central India as the primary region, with South India as a paired region for resilience. The right choice depends on service availability, latency to your users and any data residency commitments, so we confirm it during onboarding."
      },
      {
        "q": "Can you take over an Azure estate set up by our parent company?",
        "a": "Yes. We start with a review of the existing landing zone, policies and access, then agree which subscriptions we manage and how we work with the global cloud team. Nothing is changed without an agreed plan."
      },
      {
        "q": "Do you help with Azure governance for RBI-regulated entities?",
        "a": "We help regulated Bengaluru clients put in place access controls, audit logging, encryption and backup practices that support RBI guidance on IT governance and outsourcing. Your compliance team keeps ownership of regulatory sign-off."
      }
    ]
  },
  "aws-managed-services-bengaluru": {
    "intro": [
      "AWS underpins a large share of Bengaluru's start-ups and scale-ups, from consumer apps and e-commerce platforms to B2B SaaS products selling worldwide. Our AWS managed services handle EC2 fleet operations, multi-AZ resilience, CloudWatch monitoring, patching and backup, so that a growing product does not depend on one or two engineers being on call every night. We work with the infrastructure you already have rather than forcing a rebuild.",
      "We run AWS operations from our Embassy Golf Links office in Bengaluru, with a 24/7/365 team watching your environment. Priority 1 incidents receive a response in under 15 minutes, against a 99.99% target availability."
    ],
    "localPoints": [
      "Hands-on with the AWS Asia Pacific (Mumbai) and Asia Pacific (Hyderabad) regions for in-country hosting and disaster recovery",
      "CloudTrail and log retention set up to support CERT-In's 180-day log retention requirement",
      "Escalation contacts available in India Standard Time, with overnight cover for global launches"
    ],
    "faqs": [
      {
        "q": "Can you run disaster recovery between the Mumbai and Hyderabad AWS regions?",
        "a": "Yes. Having two AWS regions in India lets Bengaluru companies keep a recovery copy in-country. We design the replication approach, document the recovery steps and test failover on an agreed schedule."
      },
      {
        "q": "We are a fast-growing start-up. Is AWS managed services too heavy for us?",
        "a": "Not necessarily. We scope the service to what you run today, whether that is a handful of accounts or a full AWS Organization, and grow it as your platform does. Many smaller teams start with monitoring, patching and backup only."
      },
      {
        "q": "Do you manage containers and serverless on AWS as well as EC2?",
        "a": "Yes. We support EC2, ECS, EKS, Lambda and the managed databases most Bengaluru product teams rely on. For heavier Kubernetes use, our Kubernetes management service can be added alongside."
      }
    ]
  },
  "google-cloud-managed-services-bengaluru": {
    "intro": [
      "Google Cloud is popular with Bengaluru teams working on data platforms, analytics and machine learning, including AI start-ups and the data units of larger GCCs. Our Google Cloud managed services cover Compute Engine fleets, Cloud Monitoring, automated patching, IAM hygiene and backup, delivered to a contractual SLA. This gives data and engineering teams a dependable platform underneath BigQuery, GKE and their wider pipelines.",
      "Google Cloud environments are operated from our Embassy Golf Links office in Bengaluru, with 24/7/365 monitoring and response. Priority 1 incidents receive a response in under 15 minutes, with a 99.99% target availability."
    ],
    "localPoints": [
      "Workloads hosted in Google Cloud's Mumbai (asia-south1) and Delhi (asia-south2) regions where in-country hosting is needed",
      "Organisation policies and audit logging configured with the DPDP Act 2023 in mind",
      "Support for data and ML teams working Bengaluru hours alongside overseas colleagues"
    ],
    "faqs": [
      {
        "q": "Do you support data and AI workloads on Google Cloud?",
        "a": "Yes. Alongside core infrastructure, we look after the platform that BigQuery, Vertex AI and GKE workloads depend on, including networking, IAM, quotas and monitoring. Your data scientists keep ownership of models and pipelines."
      },
      {
        "q": "Can personal data processed on Google Cloud stay in India?",
        "a": "We can restrict resource locations to India regions using organisation policies and design storage and backups accordingly. Where a service is only available globally, we flag it so you can decide how to handle it under the DPDP Act."
      },
      {
        "q": "How do you onboard an existing Google Cloud organisation?",
        "a": "We begin with an assessment of the resource hierarchy, IAM roles, billing and monitoring, then agree a handover plan with your team. Quick fixes are prioritised by risk before steady-state management begins."
      }
    ]
  },
  "azure-cost-optimization-bengaluru": {
    "intro": [
      "As Bengaluru SaaS companies and GCCs scale on Azure, spend often grows faster than usage, through oversized VMs, idle resources and workloads left on pay-as-you-go pricing. Our Azure cost optimisation service uses billing and utilisation data to right-size resources, plan reservations and Azure Savings Plans, use Spot capacity where it is safe, and remove waste. Finance and engineering get a shared, evidence-based view of where the money goes.",
      "The work is led from our Embassy Golf Links office in Bengaluru, with cost anomaly alerts monitored 24/7 so that unexpected spikes are caught early. Savings actions are agreed with your team before anything is changed."
    ],
    "localPoints": [
      "Cost reports presented in INR as well as USD for Bengaluru finance teams and overseas parent companies",
      "Comparison of pricing across Azure India regions when placing or moving workloads",
      "Reviews scheduled around Indian financial year planning and budget cycles"
    ],
    "faqs": [
      {
        "q": "Is Azure cheaper in India regions than elsewhere?",
        "a": "Prices vary by service and region, so there is no single answer. We compare the costs of the specific services you use across Central India, South India and other regions, and weigh that against latency and data residency needs."
      },
      {
        "q": "Our GCC is charged back by headquarters. Can you help with cost allocation?",
        "a": "Yes. We set up tagging, budgets and reporting so Azure costs can be allocated by team, product or cost centre. This makes chargeback to the parent company clearer and easier to defend."
      },
      {
        "q": "Will cost optimisation affect performance?",
        "a": "Right-sizing is based on measured utilisation over a representative period, and changes are tested and scheduled with your team. Production workloads are only changed once the impact is understood and agreed."
      }
    ]
  },
  "aws-cost-optimization-bengaluru": {
    "intro": [
      "For Bengaluru start-ups watching runway and scale-ups preparing for their next funding round, the AWS bill is often one of the largest costs after salaries. Our AWS cost optimisation service covers Savings Plans and Reserved Instance planning, right-sizing, Graviton migration where workloads support it, and automated removal of idle resources. The result is a lower, more predictable bill without slowing product delivery.",
      "We run engagements from our Embassy Golf Links office in Bengaluru and monitor for spend anomalies 24/7, so a misconfigured job does not quietly burn budget over a weekend. Recommendations are ranked by saving and effort so your team can act on the easiest wins first."
    ],
    "localPoints": [
      "Analysis of Mumbai and Hyderabad region pricing alongside other AWS regions you use",
      "Spend reporting in INR and USD for founders, finance teams and investors",
      "Working sessions with engineering teams in India Standard Time"
    ],
    "faqs": [
      {
        "q": "How quickly can a Bengaluru start-up see AWS savings?",
        "a": "Some savings, such as removing idle resources and unattached storage, can often be made within the first few weeks. Commitment-based savings through Savings Plans take more planning, as they depend on stable usage forecasts."
      },
      {
        "q": "Is moving to Graviton worthwhile for our workloads?",
        "a": "It depends on your languages, libraries and build pipeline. We assess compatibility, run tests on representative services and only recommend migration where it is low-risk and the price-performance gain is clear."
      },
      {
        "q": "Can you help us forecast AWS costs for fundraising or board reporting?",
        "a": "Yes. We build forecasts from historical usage and planned growth, and show how commitments and architecture changes would affect future spend. This gives founders a defensible number to share with investors."
      }
    ]
  },
  "cloud-migration-bengaluru": {
    "intro": [
      "Bengaluru organisations are still moving workloads out of on-premises server rooms and co-location racks, from established IT services and manufacturing firms to banks and hospitals modernising legacy systems. Our cloud migration service plans and executes wave-based moves of servers, applications, databases and data centres to Azure, AWS or Google Cloud. Each wave has a tested cutover, a rollback plan and a period of hypercare afterwards.",
      "Migrations are planned and run from our Embassy Golf Links office in Bengaluru, with cutovers scheduled for low-traffic windows and 24/7 support throughout. During hypercare, Priority 1 issues receive a response in under 15 minutes."
    ],
    "localPoints": [
      "Target designs built on India cloud regions where data residency or latency calls for it",
      "Migration plans that account for DPDP Act 2023 obligations on personal data in transit and at rest",
      "Cutovers scheduled outside Indian business hours and around key trading periods such as festive sales"
    ],
    "faqs": [
      {
        "q": "Can you migrate from a Bengaluru data centre or co-location facility?",
        "a": "Yes. We assess what runs in your facility, map dependencies and group workloads into migration waves. Network links between the facility and the cloud are planned early so that data transfer does not hold up the schedule."
      },
      {
        "q": "How do you minimise downtime for e-commerce or fintech platforms?",
        "a": "We use replication and staged cutovers so that the final switch is short and rehearsed. Windows are chosen around your peak periods, and every cutover has a tested rollback path."
      },
      {
        "q": "What happens after the migration is complete?",
        "a": "Each wave is followed by hypercare, where we watch performance, cost and stability closely and fix issues quickly. Many clients then move into our cloud managed services so the same team keeps running the platform."
      }
    ]
  },
  "cloud-security-bengaluru": {
    "intro": [
      "Bengaluru's SaaS companies handle customer data from around the world, and enterprise buyers increasingly ask hard questions about cloud security before they sign. Our cloud security service secures Azure, AWS and Google Cloud estates through posture management, least-privilege identity, encryption and key management, workload protection and remediation of misconfigurations. It gives you evidence to show customers and auditors, not just a tidier console.",
      "The service is delivered from our Embassy Golf Links office in Bengaluru, with cloud security alerts monitored 24/7/365. Critical findings receive a response in under 15 minutes."
    ],
    "localPoints": [
      "Security controls mapped to ISO 27001 and the DPDP Act 2023 for Bengaluru audit and customer due diligence",
      "Cloud logs configured to support CERT-In incident reporting and 180-day log retention",
      "Findings reviewed with your engineers in India Standard Time and tracked to closure"
    ],
    "faqs": [
      {
        "q": "Can cloud security help us answer enterprise customers' security questionnaires?",
        "a": "Yes. We help Bengaluru SaaS teams put the controls in place that questionnaires ask about, such as identity, encryption, logging and vulnerability handling, and produce the evidence to back up your answers."
      },
      {
        "q": "Does cloud security support ISO 27001 certification?",
        "a": "Our work covers many of the technical controls an ISO 27001 auditor will review in your cloud estate, and we provide documentation to support them. Certification itself is awarded by an accredited body, and your organisation remains responsible for the wider management system."
      },
      {
        "q": "How do you fix misconfigurations without breaking production?",
        "a": "Findings are prioritised by risk and fixed through your normal change process, ideally in infrastructure-as-code. We test changes in non-production first wherever possible and agree timing with your team."
      }
    ]
  },
  "managed-cybersecurity-bengaluru": {
    "intro": [
      "Bengaluru's concentration of technology firms, fintechs and GCCs makes the city an attractive target for phishing, ransomware and credential theft. Our managed cybersecurity service provides a 24/7 security operations centre, managed detection and response, endpoint protection and security policy management as one service. It gives organisations without a large in-house security team the coverage that attackers assume they lack.",
      "Security operations are run from our Embassy Golf Links office in Bengaluru, 24/7/365, with Priority 1 incidents receiving a response in under 15 minutes. Your team gets clear reports on what was detected, what was contained and what still needs attention."
    ],
    "localPoints": [
      "Incident handling designed to support CERT-In's six-hour reporting requirement",
      "Security controls and reporting aligned to the DPDP Act 2023, ISO 27001 and RBI guidelines",
      "SOC analysts working India Standard Time with full overnight coverage"
    ],
    "faqs": [
      {
        "q": "What does managed cybersecurity include for a Bengaluru business?",
        "a": "It brings together round-the-clock monitoring, endpoint protection, threat detection and response, and security policy management. The exact scope is shaped around your size, your risks and any sector rules you work under."
      },
      {
        "q": "Can you help us respond to a data breach under the DPDP Act?",
        "a": "We help you detect, contain and investigate an incident and gather the facts you need for notifications. Decisions on notifying the Data Protection Board and affected individuals remain with your organisation and its legal advisers."
      },
      {
        "q": "We have a small internal security team. Will you replace them?",
        "a": "No. Most Bengaluru clients keep their own security lead and use our SOC for continuous monitoring and response. We agree who handles what so your team can focus on strategy and risk."
      }
    ]
  },
  "managed-detection-response-bengaluru": {
    "intro": [
      "Attackers often time intrusions for nights and weekends, when Bengaluru teams are offline but their global customers are not. Our managed detection and response service combines continuous threat hunting, behavioural endpoint telemetry and correlated alerting with rapid containment. Suspicious activity is investigated and acted on by analysts, not just forwarded as another email alert.",
      "MDR is delivered from our Embassy Golf Links office in Bengaluru with analysts on shift 24/7/365. Priority 1 threats receive a response in under 15 minutes, including isolating affected endpoints where you have authorised us to."
    ],
    "localPoints": [
      "Investigation records kept in a form that supports CERT-In incident reporting",
      "Endpoint telemetry and retention set up with DPDP Act 2023 data handling in mind",
      "Agreed containment actions so analysts can act immediately outside Indian business hours"
    ],
    "faqs": [
      {
        "q": "How is MDR different from antivirus or a basic EDR tool?",
        "a": "An EDR tool collects signals and raises alerts. MDR adds people who watch those signals around the clock, hunt for threats the tool did not flag, and take containment action quickly when something is wrong."
      },
      {
        "q": "Can you contain threats on laptops used by hybrid staff around Bengaluru?",
        "a": "Yes. Containment works through the endpoint agent, so we can isolate a device whether the user is in the office, at home or travelling. The user and your IT contact are informed as soon as action is taken."
      },
      {
        "q": "Does MDR help with CERT-In's six-hour reporting window?",
        "a": "Fast detection and clear investigation notes make that window far easier to meet. We alert your nominated contacts promptly and provide the incident details needed for the report, which your organisation then submits."
      }
    ]
  },
  "vulnerability-management-bengaluru": {
    "intro": [
      "Bengaluru's product companies ship code daily, and every release, new cloud resource and laptop adds potential exposure. Our vulnerability management service runs continuous automated scanning across external perimeters, internal networks, cloud assets and endpoints, then prioritises findings by real-world risk. Patching and remediation are tracked so issues are closed, not just reported.",
      "The service is run from our Embassy Golf Links office in Bengaluru, with scanning and critical alerts covered 24/7. Newly published critical vulnerabilities affecting your estate are flagged quickly, with Priority 1 response in under 15 minutes."
    ],
    "localPoints": [
      "Risk-based reporting that supports ISO 27001 audits and customer security reviews",
      "Remediation tracking aligned to RBI expectations for regulated Bengaluru entities",
      "Scan schedules set around India Standard Time to avoid peak business hours"
    ],
    "faqs": [
      {
        "q": "How often do you scan our environment?",
        "a": "External-facing assets are scanned continuously or on a frequent schedule, and internal and cloud assets on an agreed cadence. Ad-hoc scans are run when a significant new vulnerability is published."
      },
      {
        "q": "Is vulnerability management the same as a penetration test?",
        "a": "No. Vulnerability management is ongoing, automated discovery and remediation of known weaknesses. A penetration test is a point-in-time, manual exercise. Many Bengaluru companies use both, with scanning keeping things in order between tests."
      },
      {
        "q": "Do you fix the vulnerabilities or just report them?",
        "a": "Where we manage the systems, we can carry out patching and configuration fixes through your change process. Where your own teams own the systems, we give them clear, prioritised tasks and track progress to closure."
      }
    ]
  },
  "microsoft-365-support-bengaluru": {
    "intro": [
      "Microsoft 365 is the daily workspace for many Bengaluru GCCs, IT services firms and professional teams, from Teams meetings with overseas colleagues to SharePoint and OneDrive document storage. Our Microsoft 365 support covers Exchange Online, SharePoint, Teams governance, Intune device management and Microsoft Entra ID security. We keep the tenant well-run and secure so people can simply get on with their work.",
      "Support is delivered from our Embassy Golf Links office in Bengaluru, with the service desk and tenant monitoring available 24/7/365. Priority 1 issues, such as a widespread sign-in or mail outage, receive a response in under 15 minutes."
    ],
    "localPoints": [
      "Tenant data location reviewed against Microsoft's India datacentre options where residency matters",
      "Conditional access, MFA and data loss prevention aligned to the DPDP Act 2023",
      "User support in India Standard Time, including early and late hours for cross-time-zone teams"
    ],
    "faqs": [
      {
        "q": "Can you manage Intune for staff working from home across Bengaluru?",
        "a": "Yes. We use Intune to enrol, configure, secure and update Windows, macOS and mobile devices wherever staff work. Lost or stolen devices can be locked or wiped remotely."
      },
      {
        "q": "Is our Microsoft 365 data stored in India?",
        "a": "That depends on when and how your tenant was set up. We can check where your core data is held and explain the options Microsoft offers for India data residency."
      },
      {
        "q": "Can you help secure Microsoft 365 against phishing and account takeover?",
        "a": "Yes. We review and tighten MFA, conditional access, mail filtering and admin roles in Entra ID and Exchange Online. Suspicious sign-ins are monitored so compromised accounts can be contained quickly."
      }
    ]
  },
  "outsourced-it-support-bengaluru": {
    "intro": [
      "Many Bengaluru start-ups and mid-sized firms reach a point where an office manager or a busy engineer can no longer handle IT on the side. Our outsourced IT support provides a complete technology function: helpdesk, infrastructure administration, cybersecurity and vCIO guidance. You get a full IT department without the cost and difficulty of hiring each role in a competitive Bengaluru talent market.",
      "The service is run from our Embassy Golf Links office in Bengaluru, with helpdesk and monitoring cover 24/7/365. Priority 1 incidents receive a response in under 15 minutes."
    ],
    "localPoints": [
      "Helpdesk support for staff in India Standard Time, with out-of-hours cover included",
      "Joiner, mover and leaver processes that reflect DPDP Act 2023 data handling",
      "Predictable monthly pricing that scales as you hire"
    ],
    "faqs": [
      {
        "q": "Is outsourced IT support suitable for a Bengaluru start-up of 20 people?",
        "a": "Yes. Smaller teams often benefit most, as they get helpdesk, security and planning without hiring an IT team. The service scales as headcount grows."
      },
      {
        "q": "How do your staff get help when something goes wrong?",
        "a": "Users can raise tickets by email, portal or phone, and most issues are resolved remotely. Urgent problems are escalated straight to an engineer, with Priority 1 response in under 15 minutes."
      },
      {
        "q": "What is the vCIO part of the service?",
        "a": "A named adviser helps you plan technology spend, choose tools and prepare for audits or customer security reviews. This is particularly useful for Bengaluru founders without a senior IT leader."
      }
    ]
  },
  "co-managed-it-bengaluru": {
    "intro": [
      "Bengaluru companies often have capable in-house IT teams that are stretched by growth, hiring competition or the demands of supporting colleagues in other time zones. Our co-managed IT service extends your team with Devopstrio engineers, tooling and out-of-hours cover. You keep control of IT decisions while we fill the gaps in skills, capacity and coverage.",
      "Co-managed engagements are run from our Embassy Golf Links office in Bengaluru, with our engineers available 24/7/365 to back up your team. Priority 1 incidents receive a response in under 15 minutes."
    ],
    "localPoints": [
      "Overnight and weekend cover so your Bengaluru IT team is not on call every night",
      "Shared ticketing, monitoring and documentation with clear ownership of each task",
      "Access controls and audit trails that support ISO 27001 and DPDP Act 2023 requirements"
    ],
    "faqs": [
      {
        "q": "How do you split responsibilities with our internal IT team?",
        "a": "We agree a responsibility matrix at the start, covering who handles service desk tiers, projects, monitoring and out-of-hours work. It is reviewed regularly as your needs change."
      },
      {
        "q": "Can you cover IT while we struggle to hire in Bengaluru?",
        "a": "Yes. Many clients use co-managed IT to bridge gaps left by attrition or slow hiring, and to access specialist skills such as cloud, security or networking that are hard to recruit for."
      },
      {
        "q": "Can we use our existing tools?",
        "a": "Usually, yes. We can work within your ticketing and monitoring platforms, or provide ours where you lack a particular capability. The aim is one shared view of your estate."
      }
    ]
  },
  "it-strategy-consulting-bengaluru": {
    "intro": [
      "Fast growth in Bengaluru can leave companies with a tangle of tools, contracts and cloud accounts that no one planned as a whole. Our IT strategy consulting builds technology roadmaps tied to business goals, covering IT budgeting, audits, vendor rationalisation, compliance alignment and fractional CIO advice. It suits founders preparing to scale, GCCs setting up or expanding, and established firms modernising legacy IT.",
      "Engagements are led from our Embassy Golf Links office in Bengaluru, with working sessions held in person at our office or remotely. Recommendations are practical and costed, so they can be acted on rather than filed away."
    ],
    "localPoints": [
      "Roadmaps that factor in DPDP Act 2023, CERT-In directions and sector rules such as RBI guidelines",
      "Budgets and business cases prepared in INR, aligned to the Indian financial year",
      "Advice on setting up or scaling a global capability centre's IT function"
    ],
    "faqs": [
      {
        "q": "Can you help us set up IT for a new global capability centre in Bengaluru?",
        "a": "Yes. We help plan the IT operating model, infrastructure, security controls and supplier choices for a new or expanding GCC, working alongside the parent company's IT standards."
      },
      {
        "q": "What does a DPDP Act readiness review involve?",
        "a": "We look at what personal data your systems hold, where it flows, who can access it and how it is protected and deleted. The output is a prioritised list of technical and process changes; legal interpretation stays with your advisers."
      },
      {
        "q": "Do you offer a fractional CIO for Bengaluru start-ups?",
        "a": "Yes. A fractional CIO gives founders senior IT guidance for a few days a month, covering budgets, vendor decisions, security posture and preparation for customer or investor due diligence."
      }
    ]
  },
  "disaster-recovery-bengaluru": {
    "intro": [
      "For Bengaluru fintechs, e-commerce platforms and hospitals, an outage caused by hardware failure, ransomware or a regional cloud problem can quickly become a business and regulatory issue. Our disaster recovery as a service replicates critical systems to Azure, AWS or Google Cloud, with defined RPO and RTO targets and documented recovery plans. Failovers are tested on a regular schedule, so recovery is proven rather than assumed.",
      "The service is managed from our Embassy Golf Links office in Bengaluru, with replication health monitored 24/7/365. If a disaster is declared, Priority 1 response begins in under 15 minutes."
    ],
    "localPoints": [
      "Recovery sites in a second India region, such as AWS Hyderabad or Azure South India, to keep data in-country",
      "Recovery plans and test records that support RBI business continuity expectations for regulated entities",
      "Immutable backups to help recover from ransomware without paying attackers"
    ],
    "faqs": [
      {
        "q": "Can our disaster recovery site stay within India?",
        "a": "Yes. Several cloud providers now have more than one India region, so we can replicate from a primary region or on-premises site to a recovery region in another Indian city."
      },
      {
        "q": "How often do you test failover?",
        "a": "We agree a test schedule with you, typically at least once or twice a year for critical systems. Each test is documented with results and any fixes needed, which also helps with audits."
      },
      {
        "q": "How do you set RPO and RTO targets?",
        "a": "We work with your business and technology leads to understand how much data loss and downtime each system can tolerate. Targets are then matched to replication methods and costs so the trade-offs are clear."
      }
    ]
  },
  "network-management-bengaluru": {
    "intro": [
      "Bengaluru companies often run offices in several tech parks across the city, plus sites in other Indian cities and remote staff on home broadband. Our network management service covers business networks, SD-WAN, enterprise Wi-Fi, site-to-site VPNs and next-generation firewall policies end to end. We keep connections fast and secure, and deal with carriers on your behalf when links fail.",
      "Networks are monitored and managed from our Embassy Golf Links office in Bengaluru, 24/7/365. Priority 1 network outages receive a response in under 15 minutes."
    ],
    "localPoints": [
      "Coordination with Indian ISPs and carriers on faults, upgrades and redundant links",
      "Firewall logging and NTP time synchronisation configured in line with CERT-In directions",
      "Network changes scheduled outside India Standard Time business hours"
    ],
    "faqs": [
      {
        "q": "Can you manage networks across multiple Bengaluru offices?",
        "a": "Yes. We manage multi-site networks across the city and wider India, using SD-WAN or VPNs to link offices, data centres and cloud environments under one set of policies."
      },
      {
        "q": "Do you handle ISP outages for us?",
        "a": "Yes. When a link fails, we diagnose the fault, raise and chase tickets with the carrier and switch traffic to backup links where they exist, keeping you informed throughout."
      },
      {
        "q": "Can you improve Wi-Fi in a busy open-plan office?",
        "a": "We review coverage, capacity and interference, then adjust or redesign the wireless setup. Ongoing monitoring helps spot problems before staff start to complain."
      }
    ]
  },
  "managed-devops-bengaluru": {
    "intro": [
      "Bengaluru's engineering-heavy SaaS and product companies depend on fast, reliable releases, but building and maintaining pipelines and infrastructure takes time away from product work. Our managed DevOps service runs GitOps workflows, automated CI/CD pipelines, Kubernetes cluster administration and infrastructure-as-code management for you. Developers get dependable delivery tooling, and leaders get fewer late-night release incidents.",
      "Managed DevOps is delivered from our Embassy Golf Links office in Bengaluru, with pipelines and platforms monitored 24/7/365. Priority 1 incidents, such as a blocked production deployment, receive a response in under 15 minutes."
    ],
    "localPoints": [
      "DevOps engineers working alongside your developers in India Standard Time",
      "Secrets management and pipeline audit trails that support ISO 27001 and DPDP Act 2023 controls",
      "Pipelines that deploy to India cloud regions as well as global ones"
    ],
    "faqs": [
      {
        "q": "Which CI/CD tools do you support?",
        "a": "We work with common tools including GitHub Actions, GitLab CI, Azure DevOps and Jenkins, along with Argo CD or Flux for GitOps. We usually improve what you already use rather than replacing it."
      },
      {
        "q": "Can managed DevOps work with our existing platform team?",
        "a": "Yes. Some Bengaluru clients hand over pipelines entirely, while others ask us to support a small platform team with out-of-hours cover and specialist skills. Responsibilities are agreed at the start."
      },
      {
        "q": "Do you write infrastructure as code for us?",
        "a": "Yes. We use Terraform, Bicep or similar tools to define infrastructure in version control, so changes are reviewed, repeatable and easy to roll back."
      }
    ]
  },
  "kubernetes-management-bengaluru": {
    "intro": [
      "Kubernetes is widely used across Bengaluru's SaaS, fintech and e-commerce companies, but running production clusters well demands skills that are scarce and expensive to retain. Our Kubernetes management service covers cluster provisioning, security hardening, pod autoscaling, ingress configuration and zero-downtime version upgrades across AKS, EKS, GKE and self-managed clusters. Your engineers can focus on services while we look after the platform beneath them.",
      "Clusters are managed from our Embassy Golf Links office in Bengaluru, with 24/7/365 monitoring and on-call response. Priority 1 incidents receive a response in under 15 minutes, against a 99.99% target availability."
    ],
    "localPoints": [
      "Clusters hosted in India regions on AKS, EKS or GKE where data residency matters",
      "Hardened cluster configurations and audit logging aligned to ISO 27001 and CERT-In directions",
      "Upgrade windows planned around India Standard Time and high-traffic sale periods"
    ],
    "faqs": [
      {
        "q": "Do you manage AKS, EKS and GKE?",
        "a": "Yes. We manage clusters on all three major cloud providers, as well as self-managed Kubernetes. Many Bengaluru clients run more than one, and we apply consistent policies across them."
      },
      {
        "q": "How do you handle Kubernetes version upgrades?",
        "a": "Upgrades are tested in non-production first, checked against deprecated APIs and rolled out node pool by node pool to avoid downtime. We schedule them well ahead of provider end-of-support dates."
      },
      {
        "q": "Can you help our clusters scale for big traffic events?",
        "a": "Yes. We tune autoscaling, resource requests and cluster capacity ahead of known peaks, such as festive season sales, and monitor closely during the event."
      }
    ]
  },
  "managed-it-services-chennai": {
    "intro": [
      "Devopstrio provides managed IT services to Chennai organisations across manufacturing, technology, banking and logistics, taking care of end-user support, device fleets, servers, networks, cloud platforms and security under one agreement. Whether you run a plant in the Sriperumbudur–Oragadam belt, a SaaS team on the OMR IT corridor or a back-office operation serving global clients, we manage the day-to-day so your people can focus on the business.",
      "Our office at Primus Building, SP-7A, Guindy Industrial Estate, Chennai 600032 anchors the service, with engineers working in India Standard Time and a 24/7/365 operations desk behind them. Every account has a named service lead, monthly reporting and a < 15 min response target for P1 incidents."
    ],
    "localPoints": [
      "Helpdesk, monitoring and escalation run on IST, with 24/7/365 cover for out-of-hours incidents and shift-based plants",
      "Controls and records aligned with the DPDP Act 2023, CERT-In directions and ISO 27001",
      "One provider for workplace IT, cloud, networks, cybersecurity and OT-aware support for manufacturers"
    ],
    "faqs": [
      {
        "q": "Which Chennai businesses do you provide managed IT services for?",
        "a": "We work mainly with manufacturing and industrial firms, technology and SaaS companies, banking and financial services operations, and logistics businesses. The service covers end users, devices, servers, networks, Microsoft 365, cloud platforms and security, scaled to the size of the organisation."
      },
      {
        "q": "Where is your Chennai office and how is support delivered?",
        "a": "Our office is at Primus Building, SP-7A, Guindy Industrial Estate, Chennai 600032. Most support is delivered remotely through our service desk and monitoring platform, staffed on India Standard Time with 24/7/365 cover for critical incidents."
      },
      {
        "q": "Can you support factories that run night shifts around Chennai?",
        "a": "Yes. Many plants in the Sriperumbudur, Oragadam and Ambattur areas operate around the clock, so our 24/7 desk handles incidents at any hour with a < 15 min P1 response target. We also take care to separate office IT from production networks, following IEC 62443 principles."
      }
    ]
  },
  "cloud-managed-services-chennai": {
    "intro": [
      "Cloud managed services from Devopstrio give Chennai teams day-to-day operation of their Azure, AWS or Google Cloud platform, covering monitoring, patching, backups, security and cost control. It suits OMR software firms running customer-facing SaaS as much as manufacturers moving ERP and MES-adjacent workloads off ageing on-premises servers.",
      "Engineers at our Guindy office in Chennai own your runbooks, alerts and change process, backed by a 24/7/365 operations rota. You get a single team accountable for the platform rather than separate contracts per cloud."
    ],
    "localPoints": [
      "Workload placement guidance for Indian regions, including Azure South India in Chennai",
      "Change windows planned around IST business hours and plant shift patterns",
      "Logging and retention set up with CERT-In's 180-day log retention direction in mind"
    ],
    "faqs": [
      {
        "q": "Do you manage more than one cloud for Chennai companies?",
        "a": "Yes. We run Azure, AWS and Google Cloud environments, and many Chennai clients use two of them. One team handles monitoring, patching, backup and security across all of them with shared reporting."
      },
      {
        "q": "Can our data stay in India?",
        "a": "We can design your environment to keep data in Indian cloud regions, such as Azure South India in Chennai, Azure Central India, AWS Mumbai and Hyderabad, or Google Cloud Mumbai and Delhi. We document where personal data is held to support your DPDP Act 2023 obligations."
      },
      {
        "q": "What happens when something fails at night?",
        "a": "Alerts route to our 24/7/365 operations desk, which works the incident against agreed runbooks. P1 incidents carry a < 15 min response target, and your contacts are updated until it is resolved."
      }
    ]
  },
  "azure-managed-services-chennai": {
    "intro": [
      "Devopstrio runs Microsoft Azure estates for Chennai organisations, from virtual machine fleets and subscription governance to automated patching and backup. With Microsoft's South India region based in Chennai, many local firms already host on Azure and want an engineering team close to both the platform and their own operations.",
      "We deliver the service from our Guindy office in Chennai, with engineers on IST during the day and a 24/7/365 desk covering incidents overnight. Governance, policy and access reviews are documented so your audit and security teams can see what has changed and why."
    ],
    "localPoints": [
      "Experience designing resilient pairs across Azure South India (Chennai) and Central India (Pune)",
      "Azure Policy and Defender for Cloud baselines mapped to ISO 27001 and CERT-In requirements",
      "Hybrid connectivity for Guindy, Ambattur and Sriperumbudur sites into Azure"
    ],
    "faqs": [
      {
        "q": "Do you work with the Azure South India region in Chennai?",
        "a": "Yes. Azure South India is located in Chennai and is a common choice for local workloads. We often pair it with Central India for disaster recovery so services can fail over within the country."
      },
      {
        "q": "Can you take over an Azure environment that another partner built?",
        "a": "Yes. We start with an assessment of subscriptions, identity, networking, backup and cost, then fix the urgent issues before moving to steady-state management under our 24/7 operations desk."
      },
      {
        "q": "How do you handle Azure access for our Chennai staff and contractors?",
        "a": "We use Microsoft Entra ID with role-based access, Privileged Identity Management for admin rights and regular access reviews. This keeps contractor and vendor access time-limited and logged."
      }
    ]
  },
  "aws-managed-services-chennai": {
    "intro": [
      "Our AWS managed service covers EC2 fleet operations, multi-AZ resilience, CloudWatch monitoring and patching for Chennai businesses running on Amazon Web Services. Product companies along the OMR corridor and logistics firms handling port and freight data are typical users, needing production stability without building a large in-house operations team.",
      "The service is run from our Guindy office in Chennai, with on-shift engineers in IST and 24/7/365 incident cover. We work through your AWS Organizations structure and change process rather than around it."
    ],
    "localPoints": [
      "Architecture across AWS Asia Pacific (Mumbai) and Asia Pacific (Hyderabad) regions",
      "Guardrails with AWS Config, Security Hub and GuardDuty aligned to ISO 27001 controls",
      "Monthly service reviews scheduled in IST with your engineering leads"
    ],
    "faqs": [
      {
        "q": "Which AWS regions do you use for Chennai clients?",
        "a": "Most Chennai workloads run in Asia Pacific (Mumbai) or Asia Pacific (Hyderabad). We can use both together for resilience while keeping data within India where your obligations require it."
      },
      {
        "q": "Do you support SaaS companies with global customers?",
        "a": "Yes. Many Chennai SaaS firms serve customers in the US and Europe, so we manage multi-region deployments and keep 24/7 cover in place for traffic peaks outside Indian working hours."
      },
      {
        "q": "Will you need root access to our AWS accounts?",
        "a": "No. We operate through dedicated IAM roles with least-privilege permissions, federated sign-in and CloudTrail logging, so every action we take is attributable and auditable."
      }
    ]
  },
  "google-cloud-managed-services-chennai": {
    "intro": [
      "Devopstrio manages Google Cloud for Chennai organisations, covering Compute Engine fleets, GKE clusters, Cloud Monitoring, patching and IAM. It is a good fit for analytics-heavy teams, such as manufacturers collecting production data or fintech operations using BigQuery for reporting.",
      "Our Guindy office in Chennai leads the service with IST-based engineers and a 24/7/365 operations desk for incidents. Projects, folders and organisation policies are kept tidy so that growth does not turn into sprawl."
    ],
    "localPoints": [
      "Deployments in Google Cloud Mumbai and Delhi regions to keep data in India",
      "Organisation policies and VPC Service Controls for sensitive financial and customer data",
      "Support for factory data pipelines feeding BigQuery and Looker dashboards"
    ],
    "faqs": [
      {
        "q": "Is Google Cloud a sensible choice for Chennai manufacturers?",
        "a": "It can be, particularly where plant and quality data needs to be analysed at scale. We manage the platform underneath those pipelines so production reporting stays available and secure."
      },
      {
        "q": "Which Google Cloud regions keep data in India?",
        "a": "Google Cloud has regions in Mumbai and Delhi. We place workloads and backups there when data residency matters and record the locations to support your DPDP Act 2023 compliance."
      },
      {
        "q": "Can you manage GKE as well as virtual machines?",
        "a": "Yes. We look after Compute Engine instances and GKE clusters together, including upgrades, node pool sizing, security hardening and monitoring, with 24/7/365 incident cover."
      }
    ]
  },
  "azure-cost-optimization-chennai": {
    "intro": [
      "Azure cost optimisation from Devopstrio helps Chennai finance and IT teams cut cloud spend through rightsizing, reservations, Azure Savings Plans, Spot capacity and removal of idle resources. Manufacturers whose workloads follow production schedules and SaaS firms with uneven usage both tend to carry spend that can be reduced without affecting performance.",
      "Analysts at our Guindy office in Chennai review your billing data, agree changes with your teams and track savings month by month. Our 24/7 operations desk watches for cost anomalies so a runaway workload is caught before the invoice arrives."
    ],
    "localPoints": [
      "Spend reporting in INR alongside Azure billing currency for local finance teams",
      "Scheduling of non-production and batch environments around IST working hours",
      "Commitment planning aligned with the April–March Indian financial year"
    ],
    "faqs": [
      {
        "q": "How do you find Azure savings for Chennai companies?",
        "a": "We analyse usage and billing data to find oversized VMs, unattached disks, idle services and workloads suited to reservations or Savings Plans. Each recommendation comes with its expected saving and risk before anything changes."
      },
      {
        "q": "Can you align reservation purchases with our financial year?",
        "a": "Yes. Most Indian companies budget on an April to March year, so we plan reservation and Savings Plan commitments around your budget cycle and report savings against it."
      },
      {
        "q": "Will cost optimisation affect our production plants or customers?",
        "a": "No changes are made to production without agreement. We test rightsizing on non-production first, schedule changes in agreed windows and keep 24/7 monitoring in place to catch any performance impact."
      }
    ]
  },
  "aws-cost-optimization-chennai": {
    "intro": [
      "Our AWS cost optimisation service reduces Amazon Web Services bills for Chennai businesses using Savings Plans, Reserved Instances, Graviton migration and automated clean-up of idle resources. It is especially useful for fast-growing OMR software companies whose AWS usage has outpaced any formal cost governance.",
      "The work is led from our Guindy office in Chennai, combining FinOps reviews with engineering changes we can make ourselves. Anomaly alerts are monitored by our 24/7/365 operations desk."
    ],
    "localPoints": [
      "Graviton suitability assessments for containerised and Linux workloads",
      "Cost allocation tags mapped to product lines, plants or business units",
      "Monthly savings reviews with finance and engineering in IST"
    ],
    "faqs": [
      {
        "q": "Is moving to Graviton worthwhile for Chennai SaaS teams?",
        "a": "Often, yes. Many Linux and container workloads run on Graviton with little change and cost less per unit of compute. We test compatibility first and migrate in stages."
      },
      {
        "q": "How do you stop AWS costs creeping back up?",
        "a": "We set up budgets, tagging policies and anomaly alerts, then review spend with you each month. Our 24/7 desk responds to unexpected spikes rather than waiting for the monthly bill."
      },
      {
        "q": "Can you split AWS spend across our business units?",
        "a": "Yes. We design a tagging and account structure so spend can be reported by product, customer, plant or department, which helps Chennai firms with several entities or cost centres."
      }
    ]
  },
  "cloud-migration-chennai": {
    "intro": [
      "Devopstrio plans and runs cloud migrations for Chennai organisations, moving servers, applications, databases and whole data centres to Azure, AWS or Google Cloud in tested waves. Many local firms still run critical systems in server rooms at plants or in Guindy and Ambattur offices, and want to modernise without disrupting production or customer service.",
      "Migration engineers based at our Guindy office in Chennai handle discovery, wave planning, cutover and rollback, followed by a hypercare period. Cutovers are scheduled around plant shifts and business peaks, with our 24/7 desk on standby throughout."
    ],
    "localPoints": [
      "Cutover windows agreed around shift changes, month-end close and festival periods",
      "Target designs that keep regulated data in Indian cloud regions",
      "Dependency mapping for plant-floor systems that must stay on-premises"
    ],
    "faqs": [
      {
        "q": "How do you avoid downtime when migrating a Chennai plant's systems?",
        "a": "We map dependencies first, separate systems that must stay on-site from those that can move, and migrate in waves with rehearsed cutovers and rollback plans. Changes are timed around shift handovers."
      },
      {
        "q": "Which cloud should a Chennai company migrate to?",
        "a": "It depends on your applications, licensing and skills. Azure suits Microsoft-heavy estates and has a region in Chennai, while AWS and Google Cloud have strong options in Mumbai, Hyderabad and Delhi. We compare them during assessment."
      },
      {
        "q": "What happens after the migration is complete?",
        "a": "Every migration includes a hypercare period where our engineers watch performance and fix issues. You can then move into our cloud managed service for ongoing 24/7 operation."
      }
    ]
  },
  "cloud-security-chennai": {
    "intro": [
      "Devopstrio secures Azure, AWS and Google Cloud estates for Chennai organisations with posture management, least-privilege identity, encryption, key management and workload protection. Banking operations centres, SaaS providers and manufacturers sharing data with global parents all need cloud environments that stand up to customer and auditor scrutiny.",
      "Security engineers at our Guindy office in Chennai find and fix misconfigurations, then keep posture under watch through our 24/7/365 operations desk. Findings are reported in plain language with clear owners and dates."
    ],
    "localPoints": [
      "Cloud controls mapped to ISO 27001 and the DPDP Act 2023",
      "Incident processes that support CERT-In's 6-hour reporting direction",
      "Key management and encryption suited to financial services data"
    ],
    "faqs": [
      {
        "q": "How does cloud security help with the DPDP Act 2023?",
        "a": "The Act requires reasonable security safeguards for personal data. We put encryption, access control, logging and monitoring in place across your cloud estate and document them, giving you evidence of those safeguards."
      },
      {
        "q": "Can you help us report cloud incidents to CERT-In on time?",
        "a": "Yes. CERT-In directions require reportable incidents to be notified within six hours. We set up detection, triage and escalation so you have the facts needed to report within that window."
      },
      {
        "q": "Do you secure all three major clouds?",
        "a": "Yes. We work across Azure, AWS and Google Cloud using their native security tools plus posture management, so Chennai firms with mixed estates get consistent controls."
      }
    ]
  },
  "managed-cybersecurity-chennai": {
    "intro": [
      "Devopstrio's managed cybersecurity service gives Chennai organisations a security operations centre, 24/7 detection and response, endpoint protection and ongoing hardening without building an in-house SOC. Automotive suppliers facing customer security questionnaires, financial services back offices and logistics firms are among those who benefit from a dedicated security partner.",
      "We deliver it from our Guindy office in Chennai, with analysts on IST and the SOC staffed 24/7/365. Monthly reports explain threats seen, actions taken and the risks still open."
    ],
    "localPoints": [
      "Security programme aligned with ISO 27001, CERT-In directions and the DPDP Act 2023",
      "IEC 62443-informed protection for manufacturers with connected production lines",
      "Support with supplier security assessments from global automotive and banking customers"
    ],
    "faqs": [
      {
        "q": "Why do Chennai manufacturers need managed cybersecurity?",
        "a": "Connected production lines and supplier links to global customers make manufacturers a target for ransomware. We monitor IT and the boundary to OT around the clock and help answer customer security assessments."
      },
      {
        "q": "What does your SOC monitor?",
        "a": "Endpoints, servers, identity, email, cloud platforms and network devices, with alerts correlated and triaged by analysts 24/7/365. Confirmed threats are contained under a < 15 min P1 response target."
      },
      {
        "q": "Can you help us meet CERT-In requirements?",
        "a": "Yes. We help with log retention, time synchronisation, incident detection and the six-hour reporting window, and keep records you can show to auditors and customers."
      }
    ]
  },
  "managed-detection-response-chennai": {
    "intro": [
      "Managed detection and response from Devopstrio adds continuous threat hunting, behavioural endpoint telemetry and fast containment to Chennai organisations' existing security tools. It is aimed at firms where a single compromised laptop or server could stop a production line, a payments operation or a customer platform.",
      "Analysts at our Guindy office in Chennai work alongside a 24/7/365 SOC rota, so detections are investigated as they happen rather than the next working day. Containment actions, such as isolating a device, follow playbooks you approve in advance."
    ],
    "localPoints": [
      "Round-the-clock response with a < 15 min P1 target",
      "Evidence collection that supports CERT-In incident reporting",
      "Playbooks agreed with your IT and plant leadership before go-live"
    ],
    "faqs": [
      {
        "q": "How is MDR different from antivirus for a Chennai business?",
        "a": "Antivirus blocks known malware. MDR adds people who watch behaviour across endpoints and identities, hunt for signs of an attacker and contain threats quickly, which matters against ransomware that avoids simple detection."
      },
      {
        "q": "Can you isolate devices at our plants at night?",
        "a": "Yes, within the rules we agree with you. Office and engineering workstations can be isolated automatically or by an analyst, while systems linked to production follow a separate playbook that involves your plant contacts."
      },
      {
        "q": "Will MDR help with CERT-In's six-hour reporting rule?",
        "a": "It does. Our analysts establish what happened, which systems are affected and when, giving you the information needed to notify CERT-In within the required window."
      }
    ]
  },
  "vulnerability-management-chennai": {
    "intro": [
      "Devopstrio runs continuous vulnerability management for Chennai organisations, scanning external perimeters, internal networks, endpoints and cloud resources, then prioritising fixes by real risk. Manufacturers with long-lived systems, SaaS companies shipping code weekly and financial services operations under audit all need a steady view of what is exposed.",
      "The programme is managed from our Guindy office in Chennai, with remediation tracked to agreed timelines and urgent exposures escalated by our 24/7/365 desk. We can also apply patches ourselves where we manage the systems."
    ],
    "localPoints": [
      "Risk-based prioritisation that weighs exploitability, not just CVSS scores",
      "Passive or carefully scheduled scanning for fragile industrial and legacy systems",
      "Remediation reporting suited to ISO 27001 audits and customer due diligence"
    ],
    "faqs": [
      {
        "q": "Is it safe to scan systems on a Chennai factory network?",
        "a": "Some industrial devices react badly to active scanning, so we agree scope with your plant team, use passive discovery where needed and schedule any active scans during planned downtime."
      },
      {
        "q": "How often do you scan?",
        "a": "External perimeters and cloud resources are scanned continuously or daily, and internal networks at least weekly. Newly published critical vulnerabilities trigger targeted checks straight away."
      },
      {
        "q": "Do you fix vulnerabilities or just report them?",
        "a": "Both are available. We report prioritised findings with clear owners, and where Devopstrio manages the systems we patch and confirm the fix with a re-scan."
      }
    ]
  },
  "microsoft-365-support-chennai": {
    "intro": [
      "Devopstrio supports Microsoft 365 for Chennai organisations, covering Exchange Online, SharePoint, Teams governance, Intune device management and Microsoft Entra ID security. Companies with staff split between corporate offices, plants and remote working find a well-run Microsoft 365 tenant removes much of their daily IT friction.",
      "Our Guindy office in Chennai handles user requests, tenant administration and security configuration in IST, with 24/7/365 cover for outages and account compromise. Changes are documented so your team always knows how the tenant is set up."
    ],
    "localPoints": [
      "Intune policies for shared shop-floor devices as well as office laptops",
      "Conditional Access and MFA rollouts planned around shift workers",
      "Data loss prevention and retention policies aligned with the DPDP Act 2023"
    ],
    "faqs": [
      {
        "q": "Can you manage Microsoft 365 for staff who work at our plants?",
        "a": "Yes. We set up frontline licences, shared device modes in Intune and simple sign-in methods for plant staff, while keeping stronger controls for office and admin accounts."
      },
      {
        "q": "How do you protect Microsoft 365 accounts from takeover?",
        "a": "We enforce MFA and Conditional Access, block legacy sign-in, monitor risky sign-ins through Microsoft Entra ID and respond around the clock if an account is compromised."
      },
      {
        "q": "Do you help with Teams and SharePoint sprawl?",
        "a": "Yes. We introduce naming, ownership and lifecycle rules for Teams and SharePoint sites, clean up unused content and set sharing policies that suit your clients and suppliers."
      }
    ]
  },
  "outsourced-it-support-chennai": {
    "intro": [
      "Outsourced IT support from Devopstrio gives Chennai businesses a complete technology department: helpdesk, infrastructure administration, cybersecurity and vCIO guidance. It works well for growing firms in Guindy, Ambattur and along OMR that need dependable IT but do not want to hire and retain a full in-house team.",
      "Support is delivered from our Guindy office in Chennai, with a service desk on IST and 24/7/365 escalation for anything critical. A named lead learns your business so tickets are handled with context, not from a script."
    ],
    "localPoints": [
      "Service desk reachable during Chennai working hours, with out-of-hours cover",
      "Onboarding and offboarding processes that keep access records audit-ready",
      "vCIO guidance on budgets, renewals and technology planning"
    ],
    "faqs": [
      {
        "q": "What does outsourced IT support include for a Chennai SME?",
        "a": "User helpdesk, device and server management, Microsoft 365, networks, backup, security and vendor management, plus regular planning sessions with a vCIO. It replaces or supplements an internal IT function."
      },
      {
        "q": "How quickly do you respond to support requests?",
        "a": "Response times are set by priority in your agreement. Critical P1 incidents carry a < 15 min response target at any hour, with lower priorities handled during IST business hours."
      },
      {
        "q": "Can you take over from our current IT provider?",
        "a": "Yes. We run a structured handover covering documentation, credentials, licences and open issues, so the change is smooth for your staff."
      }
    ]
  },
  "co-managed-it-chennai": {
    "intro": [
      "Co-managed IT from Devopstrio extends your in-house team in Chennai with extra engineers, tooling and out-of-hours cover while you keep control of priorities and decisions. It suits companies with a capable internal IT team, such as a plant IT function or a GCC's local operations group, that is stretched by projects, skills gaps or after-hours work.",
      "We work from our Guindy office in Chennai on shared tickets, shared monitoring and agreed responsibilities. Our 24/7/365 desk covers nights and weekends so your own staff are not on call every night."
    ],
    "localPoints": [
      "Clear responsibility split documented between your team and ours",
      "Shared access to monitoring, ticketing and documentation tools",
      "Specialist depth in cloud, security and networks on demand"
    ],
    "faqs": [
      {
        "q": "How does co-managed IT work with our existing Chennai IT team?",
        "a": "We agree which areas each team owns, connect to your ticketing and monitoring tools and work as an extension of your team. Your IT lead keeps decision-making authority."
      },
      {
        "q": "Can you cover only nights and weekends?",
        "a": "Yes. Many clients use us for out-of-hours monitoring and incident response, with handover notes to their team each morning in IST."
      },
      {
        "q": "Do you help with projects as well as support?",
        "a": "Yes. Our engineers can take on cloud migrations, security improvements or network upgrades alongside your team, so business-as-usual work does not stall."
      }
    ]
  },
  "it-strategy-consulting-chennai": {
    "intro": [
      "Devopstrio's IT strategy consulting helps Chennai leadership teams build technology roadmaps tied to business goals, covering budgets, audits, vendor rationalisation, compliance and fractional CIO advice. It is useful for family-owned manufacturers modernising their operations, scaling SaaS companies and firms preparing for new customer or regulatory demands.",
      "Consultants at our Guindy office in Chennai work with your management through structured workshops and reviews. Recommendations are practical, costed and prioritised, and our 24/7 operations team can deliver them if you choose."
    ],
    "localPoints": [
      "Roadmaps covering DPDP Act 2023 readiness and CERT-In obligations",
      "IT budgets planned against the April–March financial year",
      "IT and OT strategy for manufacturers connecting plants to ERP and cloud"
    ],
    "faqs": [
      {
        "q": "What does an IT strategy engagement look like for a Chennai company?",
        "a": "We review your current systems, spend, risks and plans, interview key people and produce a prioritised roadmap with costs and timelines. Fractional CIO support can continue after the roadmap is agreed."
      },
      {
        "q": "Can you help us prepare for the DPDP Act 2023?",
        "a": "Yes. We assess where personal data is held and how it is protected, identify gaps and build the technical and process changes into your roadmap."
      },
      {
        "q": "Do you advise manufacturers on connecting plants to the cloud?",
        "a": "Yes. We help plan how plant systems, ERP and cloud analytics connect, with network segmentation and security that follow IEC 62443 principles."
      }
    ]
  },
  "disaster-recovery-chennai": {
    "intro": [
      "Devopstrio provides disaster recovery as a service for Chennai organisations, replicating critical systems to Azure, AWS or Google Cloud with defined RPO and RTO targets and regularly tested failovers. Chennai's northeast monsoon and cyclone season, along with memories of the 2015 floods, make tested recovery plans a practical necessity rather than a box to tick.",
      "Our Guindy office in Chennai designs, documents and rehearses the recovery plan with you, and our 24/7/365 desk can start a failover at any hour. After each test we report what worked, what did not and what we changed."
    ],
    "localPoints": [
      "Recovery sites placed outside Chennai to reduce regional flood and cyclone risk",
      "Failover tests scheduled before the October–December monsoon season",
      "RPO and RTO targets agreed per system, from ERP to customer platforms"
    ],
    "faqs": [
      {
        "q": "Where should a Chennai business keep its recovery site?",
        "a": "Away from the same flood and cyclone risks as your primary site. We commonly use cloud regions such as Central India, Mumbai or Hyderabad, keeping data in India while separating it geographically from Chennai."
      },
      {
        "q": "How often do you test disaster recovery?",
        "a": "At least twice a year for critical systems, with one test ideally before the northeast monsoon. Each test is documented with results and fixes."
      },
      {
        "q": "Can you recover systems that run our plants?",
        "a": "We can protect the IT systems plants depend on, such as ERP, MES servers and file shares. Recovery of control systems is planned with your engineering team to suit how the line is restarted."
      }
    ]
  },
  "network-management-chennai": {
    "intro": [
      "Devopstrio manages business networks for Chennai organisations, including SD-WAN, enterprise Wi-Fi, site-to-site VPNs and next-generation firewall policies. Companies linking a head office in the city with plants in Sriperumbudur or Oragadam, warehouses near the port and remote staff need a network that is monitored and maintained, not just installed.",
      "Network engineers at our Guindy office in Chennai handle configuration, changes and carrier liaison, while our 24/7/365 desk watches links and devices around the clock. Firewall rules and topology are documented and reviewed regularly."
    ],
    "localPoints": [
      "Multi-site SD-WAN with dual carriers for plants and warehouses",
      "Segmentation between office IT and production networks following IEC 62443",
      "Firewall and VPN logs retained in line with CERT-In directions"
    ],
    "faqs": [
      {
        "q": "Can you manage networks across our Chennai offices and plants?",
        "a": "Yes. We manage SD-WAN, firewalls, switches and Wi-Fi across multiple sites, with central monitoring and a single change process for the whole network."
      },
      {
        "q": "How do you keep factory networks separate from office IT?",
        "a": "We design zones and conduits based on IEC 62443, with firewalls controlling traffic between office, plant and remote access, so an issue on the office side does not reach production."
      },
      {
        "q": "What happens if a site's internet link fails?",
        "a": "With dual carriers and SD-WAN, traffic moves to the backup link automatically. Our 24/7 desk raises the fault with the carrier and tracks it until the primary link is restored."
      }
    ]
  },
  "managed-devops-chennai": {
    "intro": [
      "Managed DevOps from Devopstrio gives Chennai engineering teams GitOps workflows, automated CI/CD pipelines, infrastructure as code and Kubernetes administration run as an ongoing service. It fits product companies on the OMR corridor and in-house development teams at banks and manufacturers who want faster, safer releases without growing a large platform team.",
      "Our DevOps engineers at the Guindy office in Chennai work inside your repositories and tooling, on IST, with 24/7/365 cover for production pipeline and platform incidents. We aim to leave your developers with clearer workflows, not more tooling to learn."
    ],
    "localPoints": [
      "Pipelines with security scanning and approvals suited to ISO 27001 change control",
      "Infrastructure as code with Terraform or Bicep, reviewed through pull requests",
      "Release support across time zones for teams shipping to global customers"
    ],
    "faqs": [
      {
        "q": "Which CI/CD tools do you work with?",
        "a": "We work with GitHub Actions, Azure DevOps, GitLab CI and similar tools, and with Argo CD or Flux for GitOps. We usually build on what your Chennai team already uses."
      },
      {
        "q": "Can you support releases for customers in the US and Europe?",
        "a": "Yes. Our 24/7/365 cover means releases and rollbacks outside IST business hours have engineers available, which suits SaaS firms with overseas customers."
      },
      {
        "q": "How do you keep pipelines secure?",
        "a": "We add dependency and container scanning, secrets management, signed artefacts and approval gates, with audit trails that support ISO 27001 and customer security reviews."
      }
    ]
  },
  "kubernetes-management-chennai": {
    "intro": [
      "Devopstrio manages production Kubernetes for Chennai organisations, covering cluster provisioning, security hardening, autoscaling, ingress configuration and zero-downtime upgrades on AKS, EKS, GKE or self-managed clusters. Chennai SaaS teams and digital units within banks and manufacturers increasingly run customer-facing services on Kubernetes and need it operated reliably.",
      "Engineers at our Guindy office in Chennai look after your clusters day to day, with a 24/7/365 rota handling node failures, capacity problems and incidents. Upgrades follow a tested, documented process so version drift does not build up."
    ],
    "localPoints": [
      "Clusters in Indian cloud regions, including AKS in Azure South India (Chennai)",
      "Pod security, network policies and image scanning aligned to ISO 27001",
      "Planned upgrade cadence that keeps clusters on supported versions"
    ],
    "faqs": [
      {
        "q": "Do you manage AKS, EKS and GKE?",
        "a": "Yes. We manage all three managed Kubernetes services as well as self-managed clusters, and can run AKS in the Azure South India region located in Chennai."
      },
      {
        "q": "How do you upgrade Kubernetes without downtime?",
        "a": "We test upgrades in a non-production cluster, check API deprecations, then roll node pools gradually with pod disruption budgets so workloads stay available."
      },
      {
        "q": "Can you help our Chennai developers deploy to Kubernetes?",
        "a": "Yes. We provide deployment templates, GitOps workflows and guardrails so developers can ship safely, while we look after the cluster and its 24/7 monitoring."
      }
    ]
  }
};
