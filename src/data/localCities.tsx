import Link from "next/link";
import type { ReactNode } from "react";
// Generated from reviewed local SEO copy. Edit the text here directly.
import type { Country, OfficeKey } from "./localSeo";

export interface LocalCity {
  slug: string;
  name: string;
  country: Country;
  region: string;
  nearestOffice: OfficeKey;
  timezone: string;
  intro: ReactNode;
  industries: string[];
  regulations: string[];
  localPoints: ReactNode[];
  faqs: { q: string; a: ReactNode }[];
}

export const LOCAL_CITIES: LocalCity[] = [
  {
    "slug": "manchester",
    "name": "Manchester",
    "country": "UK",
    "region": "North West England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Manchester combines a large professional and "}<Link href="/industries/financial-services" className="contextual-internal-link">{"financial services"}</Link>{" base with the media and digital businesses clustered around MediaCityUK in Salford. Firms here often run hybrid teams across Greater Manchester and beyond, so reliable "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud platforms"}</Link>{", secure remote access and round-the-clock support directly affect how well they serve clients."}</>,
    "industries": [
      "professional-services",
      "media-entertainment",
      "technology-software",
      "financial-services"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "FCA operational resilience requirements"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{" and cloud services for Manchester organisations, delivered remotely by our London team"}</>,
      "24/7/365 monitoring with a < 15 min P1 response, so issues outside office hours are still picked up",
      "Experience with the hybrid working, media workloads and client data demands common to Manchester firms"
    ],
    "faqs": [
      {
        "q": "Do you support businesses in Manchester?",
        "a": <>{"Yes. We support Manchester organisations remotely from our London office, with 24/7/365 monitoring and "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" coverage. We do not have a Manchester office, and almost all managed IT and cloud work is handled remotely."}</>
      },
      {
        "q": "Can you support media and production teams around MediaCityUK?",
        "a": <>{"We can help with the cloud storage, secure file sharing, identity and "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"endpoint management"}</Link>{" that creative and production teams rely on, all delivered remotely."}</>
      },
      {
        "q": "How quickly do you respond to a critical incident in Manchester?",
        "a": <>{"Our "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link>{" is under 15 minutes, any time of day, because incidents are handled by our remote 24/7 team rather than depending on someone travelling to site."}</>
      }
    ]
  },
  {
    "slug": "birmingham",
    "name": "Birmingham",
    "country": "UK",
    "region": "West Midlands",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Birmingham is the UK's second-largest city, with a strong professional and "}<Link href="/industries/financial-services" className="contextual-internal-link">{"financial services"}</Link>{" sector in the city centre and a long "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{" tradition across the wider West Midlands. Many organisations here are modernising older on-premises systems, which makes careful "}<Link href="/cloud-migration-managed-services" className="contextual-internal-link">{"cloud migration"}</Link>{", security and dependable support a priority."}</>,
    "industries": [
      "professional-services",
      "manufacturing",
      "financial-services",
      "logistics-transportation"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "FCA operational resilience requirements"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{", cloud and security services for Birmingham and West Midlands businesses from our London office"}</>,
      <>{"Planned migrations from ageing on-premises servers to "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{", "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" or "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" with minimal disruption"}</>,
      <>{"24/7/365 coverage for manufacturers and "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" operators that run beyond standard office hours"}</>
    ],
    "faqs": [
      {
        "q": "Do you work with Birmingham companies?",
        "a": <>{"Yes. Birmingham clients are supported remotely from our London office, with a 24/7/365 "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" and monitoring. We do not have staff based in Birmingham."}</>
      },
      {
        "q": "Can you help West Midlands manufacturers move to the cloud?",
        "a": "Yes. We assess existing systems, plan a phased migration and keep production-critical applications stable throughout, including hybrid set-ups where some systems need to stay on site."
      },
      {
        "q": "Do you support businesses outside Birmingham city centre?",
        "a": "Yes. Because our services are delivered remotely, location within the West Midlands makes no difference to the support you receive."
      }
    ]
  },
  {
    "slug": "cambridge",
    "name": "Cambridge",
    "country": "UK",
    "region": "East of England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Cambridge is home to one of Europe's best-known technology and "}<Link href="/industries/healthcare" className="contextual-internal-link">{"life sciences"}</Link>{" clusters, built around the university and research parks on the edge of the city. Fast-growing start-ups and research-led firms here need "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud platforms"}</Link>{" that scale quickly while keeping intellectual property and research data well protected."}</>,
    "industries": [
      "technology-software",
      "healthcare",
      "education"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "NHS DSPT (for organisations handling NHS data)"
    ],
    "localPoints": [
      <>{"Cloud, "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" and security support for Cambridge tech and life sciences firms, delivered remotely from London"}</>,
      "Infrastructure that scales with funding rounds and research projects, with cost controls built in",
      "24/7/365 monitoring for compute-heavy and data-sensitive workloads"
    ],
    "faqs": [
      {
        "q": "Do you have a presence in Cambridge?",
        "a": <>{"We do not have a Cambridge office. We support Cambridge organisations remotely from London, with 24/7/365 coverage and a < 15 min "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link>{"."}</>
      },
      {
        "q": "Can you support research and life sciences data in the cloud?",
        "a": <>{"Yes. We design cloud environments with access controls, encryption, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{" and audit logging suited to sensitive research data, and can align with NHS DSPT where NHS data is involved."}</>
      },
      {
        "q": "Do you work with early-stage start-ups in Cambridge?",
        "a": "Yes. We help start-ups set up secure, well-structured cloud foundations early, so they do not have to rebuild infrastructure as they grow."
      }
    ]
  },
  {
    "slug": "oxford",
    "name": "Oxford",
    "country": "UK",
    "region": "South East England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Oxford's economy is shaped by its university, academic publishing and a growing "}<Link href="/industries/healthcare" className="contextual-internal-link">{"life sciences"}</Link>{" and science-park sector across Oxfordshire. Research groups, spin-outs and publishers here handle valuable data and collaborate widely, so secure cloud collaboration and well-managed identity are central to their IT."}</>,
    "industries": [
      "education",
      "healthcare",
      "technology-software",
      "media-entertainment"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "NHS DSPT (for organisations handling NHS data)"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Oxford spin-outs, research organisations and publishers"}</>,
      "Secure collaboration set-ups for teams working with external partners and institutions",
      "24/7/365 support from our London-based service team"
    ],
    "faqs": [
      {
        "q": "Do you provide IT support in Oxford?",
        "a": "Yes, remotely. Our London team supports Oxford organisations with managed IT, cloud and security services, backed by 24/7/365 monitoring. We do not have a local office in Oxford."
      },
      {
        "q": "Can you help university spin-outs set up their IT?",
        "a": <>{"Yes. We set up "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" or Google Workspace, identity, "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device management"}</Link>{" and "}<Link href="/hosting-managed-services" className="contextual-internal-link">{"cloud hosting"}</Link>{" so a new company can operate securely from day one."}</>
      },
      {
        "q": "How do you protect research data and intellectual property?",
        "a": <>{"We apply "}<Link href="/zero-trust-security-managed-services" className="contextual-internal-link">{"least-privilege access"}</Link>{", multi-factor authentication, encryption, data loss prevention and tested "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backups"}</Link>{", and we monitor environments around the clock."}</>
      }
    ]
  },
  {
    "slug": "leeds",
    "name": "Leeds",
    "country": "UK",
    "region": "Yorkshire and the Humber",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": "Leeds is one of the largest financial and legal centres in the UK outside London, and it also hosts a significant concentration of NHS and health-tech organisations. Regulated firms here need dependable systems, clear audit trails and security controls that stand up to scrutiny from clients and regulators.",
    "industries": [
      "financial-services",
      "professional-services",
      "healthcare",
      "technology-software"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "FCA operational resilience requirements",
      "NHS DSPT",
      "Cyber Essentials"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{" and security for Leeds financial, legal and health organisations, delivered remotely from London"}</>,
      "Controls, logging and reporting that support regulatory and client audits",
      "24/7/365 monitoring with a 99.99% availability target for critical services"
    ],
    "faqs": [
      {
        "q": "Do you serve businesses in Leeds?",
        "a": "Yes. We serve Leeds organisations remotely from our London office with 24/7/365 support. We do not have a Leeds office, and our services are designed for remote delivery."
      },
      {
        "q": "Can you support law firms and financial services firms in Leeds?",
        "a": <>{"Yes. We help regulated firms with secure document management, identity, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{" and incident response, and with the evidence needed for FCA and client due diligence."}</>
      },
      {
        "q": "Do you work with health-tech companies handling NHS data?",
        "a": "Yes. We can help design and run cloud environments that support NHS DSPT requirements, including access control, logging and data protection."
      }
    ]
  },
  {
    "slug": "bristol",
    "name": "Bristol",
    "country": "UK",
    "region": "South West England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": "Bristol has a broad economy that includes aerospace and engineering around Filton, a strong creative and broadcast sector, and a busy technology start-up scene. Engineering firms and digital agencies here both depend on secure access to large files and specialist applications from wherever their teams are working.",
    "industries": [
      "construction-engineering",
      "media-entertainment",
      "technology-software",
      "manufacturing"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "Cyber Essentials Plus (often required in defence and aerospace supply chains)"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and cloud support for Bristol engineering, creative and tech organisations"}</>,
      "Secure handling of large design and media files across offices and remote workers",
      "24/7/365 coverage from our London team, with a < 15 min P1 response"
    ],
    "faqs": [
      {
        "q": "Do you offer managed IT in Bristol?",
        "a": <>{"Yes. We deliver managed IT and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" to Bristol businesses remotely from London, with round-the-clock monitoring and support. We do not have a Bristol office."}</>
      },
      {
        "q": "Can you help us meet supply chain security requirements in aerospace or defence?",
        "a": <>{"We can help you prepare for "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" and Cyber Essentials Plus assessments by putting the required controls in place and keeping them maintained."}</>
      },
      {
        "q": "Do you support creative agencies working with large files?",
        "a": <>{"Yes. We set up cloud storage, sync and "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{" that suit large media files, along with secure sharing for clients and freelancers."}</>
      }
    ]
  },
  {
    "slug": "reading",
    "name": "Reading",
    "country": "UK",
    "region": "South East England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Reading sits at the heart of the Thames Valley, where many "}<Link href="/industries/technology-software" className="contextual-internal-link">{"technology companies"}</Link>{" have their UK headquarters alongside a strong "}<Link href="/industries/professional-services" className="contextual-internal-link">{"professional services"}</Link>{" community. Businesses here tend to be heavily cloud-based, so cost control, security posture and responsive support matter as much as raw infrastructure."}</>,
    "industries": [
      "technology-software",
      "professional-services",
      "financial-services",
      "energy-utilities"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "ISO/IEC 27001 alignment (commonly requested by enterprise customers)"
    ],
    "localPoints": [
      <><Link href="/cloud-managed-services" className="contextual-internal-link">{"Cloud operations"}</Link>{", "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" and security for Thames Valley businesses, delivered remotely from London"}</>,
      <><Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"Cloud cost reviews"}</Link>{" and "}<Link href="/finops-managed-services" className="contextual-internal-link">{"FinOps"}</Link>{" practices for companies with growing "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" or AWS bills"}</>,
      "24/7/365 monitoring with a 99.99% target availability for production services"
    ],
    "faqs": [
      {
        "q": "Do you support companies in Reading and the Thames Valley?",
        "a": "Yes. Our London team supports Reading and wider Thames Valley organisations remotely, with 24/7/365 coverage. We do not have an office in Reading."
      },
      {
        "q": "Can you help reduce our cloud spend?",
        "a": "Yes. We review usage, rightsize resources, apply reservations or savings plans where they make sense, and set up ongoing cost reporting."
      },
      {
        "q": "Can you help us answer enterprise security questionnaires?",
        "a": <>{"Yes. We help put in place and document the controls that enterprise customers typically ask about, including those aligned with ISO/IEC 27001 and "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{"."}</>
      }
    ]
  },
  {
    "slug": "newcastle",
    "name": "Newcastle",
    "country": "UK",
    "region": "North East England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Newcastle upon Tyne is the commercial centre of the North East, with a growing digital sector, two "}<Link href="/industries/education" className="contextual-internal-link">{"universities"}</Link>{" and offshore and renewable energy activity along the Tyne. Organisations here increasingly rely on "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" and need IT partners who can support them reliably without being located next door."}</>,
    "industries": [
      "technology-software",
      "energy-utilities",
      "public-sector",
      "education"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "NIS Regulations (for relevant energy operators)"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{", cloud and security services for Newcastle and North East organisations"}</>,
      "Support for energy and engineering firms with distributed sites and field teams",
      <>{"24/7/365 "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" and monitoring from our London office"}</>
    ],
    "faqs": [
      {
        "q": "Do you support organisations in Newcastle?",
        "a": "Yes. We support Newcastle organisations remotely from London, with a 24/7/365 service desk. We do not have a North East office."
      },
      {
        "q": "Can you work with energy and offshore businesses in the North East?",
        "a": "Yes. We help energy and engineering firms secure distributed sites, remote users and operational data, and can support work towards NIS Regulations obligations where they apply."
      },
      {
        "q": "How is support delivered if you are based in London?",
        "a": <>{"Support is delivered through "}<Link href="/remote-monitoring-managed-services" className="contextual-internal-link">{"remote monitoring"}</Link>{", remote management tools and our service desk, which covers almost all managed IT and cloud tasks."}</>
      }
    ]
  },
  {
    "slug": "sheffield",
    "name": "Sheffield",
    "country": "UK",
    "region": "Yorkshire and the Humber",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Sheffield's steel heritage has evolved into an advanced "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{" and engineering economy, supported by its two "}<Link href="/industries/education" className="contextual-internal-link">{"universities"}</Link>{" and research centres in the wider city region. Manufacturers here are connecting factory systems to the cloud, which raises new questions about uptime and operational security."}</>,
    "industries": [
      "manufacturing",
      "construction-engineering",
      "education"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "Cyber Essentials Plus (for defence and aerospace supply chains)"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Sheffield manufacturers and engineering firms, delivered remotely"}</>,
      "Security for connected production environments and the office systems that sit alongside them",
      "24/7/365 monitoring from London for operations that run across multiple shifts"
    ],
    "faqs": [
      {
        "q": "Do you provide IT services in Sheffield?",
        "a": "Yes. We provide managed IT, cloud and security services to Sheffield businesses remotely from our London office, with 24/7/365 coverage. We do not have a Sheffield office."
      },
      {
        "q": "Can you help manufacturers protect production systems?",
        "a": "Yes. We help separate and secure operational networks, manage patching carefully around production schedules, and monitor for threats around the clock."
      },
      {
        "q": "Do you support businesses running multiple shifts?",
        "a": <>{"Yes. Our "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" and monitoring operate 24/7/365, so night and weekend shifts receive the same level of support as daytime teams."}</>
      }
    ]
  },
  {
    "slug": "liverpool",
    "name": "Liverpool",
    "country": "UK",
    "region": "North West England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Liverpool's economy is anchored by its port and maritime trade, with growing "}<Link href="/industries/healthcare" className="contextual-internal-link">{"life sciences"}</Link>{", health and creative sectors in the city. "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"Logistics"}</Link>{" operators and health organisations here run time-sensitive systems where outages quickly affect customers and patients."}</>,
    "industries": [
      "logistics-transportation",
      "healthcare",
      "media-entertainment",
      "public-sector"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "NHS DSPT",
      "Cyber Essentials"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Liverpool logistics, health and creative organisations"}</>,
      "Monitoring and incident response designed for time-critical operational systems",
      <>{"24/7/365 coverage from London with a < 15 min "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link></>
    ],
    "faqs": [
      {
        "q": "Do you support Liverpool businesses?",
        "a": <>{"Yes. Liverpool organisations are supported remotely by our London team, with 24/7/365 monitoring and "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" cover. We do not have an office in Liverpool."}</>
      },
      {
        "q": "Can you support port and logistics operations?",
        "a": <>{"Yes. We help logistics firms keep warehouse, tracking and customer systems available, with round-the-clock monitoring and "}<Link href="/draas-managed-services" className="contextual-internal-link">{"tested recovery plans"}</Link>{"."}</>
      },
      {
        "q": "Do you work with health and life sciences organisations?",
        "a": "Yes. We support secure cloud environments for health and research organisations, including alignment with the NHS DSPT where NHS data is involved."
      }
    ]
  },
  {
    "slug": "nottingham",
    "name": "Nottingham",
    "country": "UK",
    "region": "East Midlands",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Nottingham has a mixed economy spanning retail, "}<Link href="/industries/healthcare" className="contextual-internal-link">{"life sciences"}</Link>{", "}<Link href="/industries/professional-services" className="contextual-internal-link">{"professional services"}</Link>{" and two large "}<Link href="/industries/education" className="contextual-internal-link">{"universities"}</Link>{". Retailers and health businesses here manage significant volumes of customer and patient data, so secure, well-run cloud systems are a practical necessity."}</>,
    "industries": [
      "retail-ecommerce",
      "healthcare",
      "education",
      "professional-services"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "PCI DSS (for card payments)",
      "Cyber Essentials"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{", cloud and security for Nottingham retail, health and professional services firms, delivered remotely"}</>,
      <>{"Support for "}<Link href="/industries/retail-ecommerce" className="contextual-internal-link">{"ecommerce"}</Link>{" platforms and payment environments that need to stay online at peak times"}</>,
      "24/7/365 coverage from our London office"
    ],
    "faqs": [
      {
        "q": "Do you offer IT support in Nottingham?",
        "a": <>{"Yes, remotely. Our London team supports Nottingham organisations with 24/7/365 monitoring and "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" cover. We do not have a Nottingham office."}</>
      },
      {
        "q": "Can you help retailers prepare for busy trading periods?",
        "a": "Yes. We review capacity, scaling and monitoring ahead of peak periods so ecommerce and point-of-sale systems cope with higher demand."
      },
      {
        "q": "Do you help with PCI DSS?",
        "a": "We help reduce the scope of card data environments and put technical controls in place that support PCI DSS compliance. Formal assessment is carried out by a qualified assessor."
      }
    ]
  },
  {
    "slug": "southampton",
    "name": "Southampton",
    "country": "UK",
    "region": "South East England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Southampton is one of the UK's major ports, handling container and cruise traffic, with maritime, "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" and engineering businesses around it and a large university. Companies here coordinate shipping, freight and supply chain activity around the clock, so their systems need continuous support."}</>,
    "industries": [
      "logistics-transportation",
      "construction-engineering",
      "education"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "NIS Regulations (for relevant transport operators)"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Southampton maritime, logistics and engineering firms"}</>,
      "Always-on monitoring for systems that track freight and coordinate operations",
      "24/7/365 support from our London team"
    ],
    "faqs": [
      {
        "q": "Do you support businesses in Southampton?",
        "a": "Yes. We support Southampton organisations remotely from London, with 24/7/365 coverage. We do not have a Southampton office."
      },
      {
        "q": "Can you support maritime and freight companies?",
        "a": <>{"Yes. We help maritime and freight businesses keep operational and customer-facing systems available, with continuous monitoring, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup and disaster recovery"}</Link>{"."}</>
      },
      {
        "q": "Do transport operators in Southampton need to consider the NIS Regulations?",
        "a": "Some larger transport operators fall under the NIS Regulations. Where they apply, we can help put in place and maintain the technical security controls that support compliance."
      }
    ]
  },
  {
    "slug": "brighton",
    "name": "Brighton",
    "country": "UK",
    "region": "South East England",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Brighton and Hove has a lively digital economy made up of design studios, agencies, software start-ups and freelancers, alongside its "}<Link href="/industries/education" className="contextual-internal-link">{"universities"}</Link>{". Small teams here often grow quickly and work flexibly, which makes simple, secure cloud tools and responsive support especially valuable."}</>,
    "industries": [
      "technology-software",
      "media-entertainment",
      "professional-services"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{" and cloud support for Brighton agencies and start-ups, delivered remotely from London"}</>,
      "Secure set-ups for flexible working, contractors and client collaboration",
      "24/7/365 cover for teams shipping software and digital products"
    ],
    "faqs": [
      {
        "q": "Do you work with agencies and start-ups in Brighton?",
        "a": "Yes. We support Brighton agencies and start-ups remotely from our London office, with 24/7/365 coverage. We do not have a Brighton office."
      },
      {
        "q": "Can you help a small team get Cyber Essentials?",
        "a": <>{"Yes. We help small organisations put the "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" controls in place, such as secure configuration, patching and multi-factor authentication, ahead of certification."}</>
      },
      {
        "q": "Do you support DevOps and hosting for digital products?",
        "a": <>{"Yes. We build and run "}<Link href="/ci-cd-pipeline-managed-services" className="contextual-internal-link">{"CI/CD pipelines"}</Link>{", "}<Link href="/hosting-managed-services" className="contextual-internal-link">{"cloud hosting"}</Link>{" and monitoring for web and app products, so your developers can focus on features."}</>
      }
    ]
  },
  {
    "slug": "leicester",
    "name": "Leicester",
    "country": "UK",
    "region": "East Midlands",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Leicester has a strong base of "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{", food production and textiles, and sits within the Midlands "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" corridor along the M1. Many firms here are family-owned and growing, and they need IT that supports production, distribution and online sales without a large in-house team."}</>,
    "industries": [
      "manufacturing",
      "logistics-transportation",
      "retail-ecommerce",
      "education"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "PCI DSS (for card payments)"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Leicester manufacturers, distributors and "}<Link href="/industries/retail-ecommerce" className="contextual-internal-link">{"retailers"}</Link></>,
      "A fully managed alternative to building an in-house IT department",
      "24/7/365 monitoring from London for warehouses and production lines"
    ],
    "faqs": [
      {
        "q": "Do you provide managed IT in Leicester?",
        "a": "Yes. We provide managed IT to Leicester businesses remotely from our London office, with 24/7/365 coverage. We do not have a Leicester office."
      },
      {
        "q": "Can you act as our whole IT department?",
        "a": <>{"Yes. Many smaller organisations use us as their complete IT function, covering the "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{", devices, "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{", cloud, security and "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{"."}</>
      },
      {
        "q": "Do you support warehouse and distribution systems?",
        "a": "Yes. We monitor and support the networks, devices and cloud applications that warehouses and distribution operations rely on, around the clock."
      }
    ]
  },
  {
    "slug": "york",
    "name": "York",
    "country": "UK",
    "region": "Yorkshire and the Humber",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"York's economy blends tourism and heritage with insurance and "}<Link href="/industries/financial-services" className="contextual-internal-link">{"financial services"}</Link>{", a significant rail industry presence and a university with strengths in bioscience. Organisations here range from small hospitality businesses to regulated firms, but all depend on secure, well-supported systems."}</>,
    "industries": [
      "financial-services",
      "logistics-transportation",
      "education",
      "retail-ecommerce"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "PCI DSS (for card payments)"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{", cloud and security for York organisations, delivered remotely from London"}</>,
      "Support scaled to fit both small businesses and regulated financial firms",
      "24/7/365 coverage for hospitality and visitor businesses that trade outside office hours"
    ],
    "faqs": [
      {
        "q": "Do you support organisations in York?",
        "a": <>{"Yes. York organisations are supported remotely by our London team with 24/7/365 monitoring and "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" cover. We do not have a York office."}</>
      },
      {
        "q": "Can you help hospitality and visitor businesses with card payment security?",
        "a": "Yes. We help secure payment systems and networks and put in place controls that support PCI DSS compliance."
      },
      {
        "q": "Do you work with insurance and financial services firms?",
        "a": <>{"Yes. We support regulated firms with secure infrastructure, access control, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{" and the documentation needed for audits and operational resilience reviews."}</>
      }
    ]
  },
  {
    "slug": "edinburgh",
    "name": "Edinburgh",
    "country": "UK",
    "region": "Scotland",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Edinburgh has one of the largest "}<Link href="/industries/financial-services" className="contextual-internal-link">{"financial services"}</Link>{" clusters in Europe, with banking, asset management and insurance alongside the Scottish Government, "}<Link href="/industries/education" className="contextual-internal-link">{"universities"}</Link>{" and a growing tech sector. Regulated firms here face strict expectations on operational resilience and third-party risk, which shapes how they choose and use IT providers."}</>,
    "industries": [
      "financial-services",
      "public-sector",
      "technology-software",
      "education"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "FCA and PRA operational resilience requirements",
      "Scottish Public Sector Cyber Resilience Framework",
      "Cyber Essentials"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{", cloud and security for Edinburgh financial, "}<Link href="/industries/public-sector" className="contextual-internal-link">{"public sector"}</Link>{" and tech organisations, delivered remotely from London"}</>,
      "Resilience planning, testing and documentation that supports regulatory expectations",
      "24/7/365 monitoring with a 99.99% availability target for important business services"
    ],
    "faqs": [
      {
        "q": "Do you support businesses in Edinburgh?",
        "a": <>{"Yes. We support Edinburgh organisations remotely from our London office, with 24/7/365 coverage and a < 15 min "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link>{". We do not have an office in Scotland."}</>
      },
      {
        "q": "Can you help financial services firms with operational resilience?",
        "a": "Yes. We help map important business services to the systems behind them, design for resilience, test recovery and provide the evidence needed for FCA and PRA requirements."
      },
      {
        "q": "Do you work with Scottish public sector bodies?",
        "a": "We can support public sector organisations in Scotland with controls aligned to the Scottish Public Sector Cyber Resilience Framework, delivered remotely."
      }
    ]
  },
  {
    "slug": "glasgow",
    "name": "Glasgow",
    "country": "UK",
    "region": "Scotland",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Glasgow is Scotland's largest city, with substantial financial and business services operations, engineering firms, a notable space and satellite "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{" sector, and major "}<Link href="/industries/education" className="contextual-internal-link">{"universities"}</Link>{". Many organisations here run large teams and shared service centres that need dependable, secure IT at scale."}</>,
    "industries": [
      "financial-services",
      "construction-engineering",
      "public-sector",
      "education"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Scottish Public Sector Cyber Resilience Framework",
      "Cyber Essentials"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Glasgow organisations, from our London office"}</>,
      <><Link href="/it-support-managed-services" className="contextual-internal-link">{"Service desk"}</Link>{" and "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device management"}</Link>{" sized for large teams and shared service centres"}</>,
      "24/7/365 monitoring and incident response"
    ],
    "faqs": [
      {
        "q": "Do you offer IT support in Glasgow?",
        "a": "Yes, remotely. Our London team supports Glasgow organisations with 24/7/365 monitoring and service desk cover. We do not have a Glasgow office."
      },
      {
        "q": "Can you support large service centres and contact centres?",
        "a": <>{"Yes. We manage devices, identity, "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" and cloud telephony integrations for large teams, with round-the-clock support."}</>
      },
      {
        "q": "Do you support engineering and technology firms in Glasgow?",
        "a": "Yes. We help engineering and technology businesses secure their design data and intellectual property and keep specialist systems running."
      }
    ]
  },
  {
    "slug": "aberdeen",
    "name": "Aberdeen",
    "country": "UK",
    "region": "Scotland",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Aberdeen is the centre of the UK's offshore oil and gas industry and is increasingly involved in the energy transition, including offshore wind. "}<Link href="/industries/energy-utilities" className="contextual-internal-link">{"Energy companies"}</Link>{" and their supply chains here operate remote and safety-critical sites, so secure connectivity, resilient systems and constant monitoring are essential."}</>,
    "industries": [
      "energy-utilities",
      "construction-engineering",
      "logistics-transportation"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "NIS Regulations (for relevant energy operators)",
      "Cyber Essentials"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{", cloud and security for Aberdeen energy firms and their supply chains, delivered remotely from London"}</>,
      "Support for distributed users across onshore offices and remote sites",
      "24/7/365 monitoring for operations that never stop"
    ],
    "faqs": [
      {
        "q": "Do you support energy companies in Aberdeen?",
        "a": <>{"Yes. We support Aberdeen energy and "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"supply chain"}</Link>{" businesses remotely from our London office, with 24/7/365 coverage. We do not have an Aberdeen office or offshore staff."}</>
      },
      {
        "q": "Can you help with the NIS Regulations?",
        "a": "Where the NIS Regulations apply, we help put in place and maintain technical controls such as monitoring, access management, patching and incident response that support compliance."
      },
      {
        "q": "Do you support businesses moving into renewables?",
        "a": <>{"Yes. As firms take on offshore wind and other energy transition work, we help them scale "}<Link href="/cloud-infrastructure-managed-services" className="contextual-internal-link">{"cloud infrastructure"}</Link>{", collaboration tools and security to match."}</>
      }
    ]
  },
  {
    "slug": "cardiff",
    "name": "Cardiff",
    "country": "UK",
    "region": "Wales",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Cardiff is the capital of Wales and its main business centre, home to the Welsh Government, financial and insurance services, and a substantial TV and "}<Link href="/industries/media-entertainment" className="contextual-internal-link">{"media production"}</Link>{" sector. Organisations here often work bilingually and across public and private sectors, and need secure, flexible IT to do so."}</>,
    "industries": [
      "public-sector",
      "financial-services",
      "media-entertainment",
      "professional-services"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "FCA operational resilience requirements"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Cardiff organisations, delivered from our London office"}</>,
      <>{"Support for "}<Link href="/industries/public-sector" className="contextual-internal-link">{"public sector"}</Link>{" suppliers, financial firms and media production teams"}</>,
      <>{"24/7/365 monitoring and "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" coverage"}</>
    ],
    "faqs": [
      {
        "q": "Do you support businesses in Cardiff?",
        "a": "Yes. We support Cardiff organisations remotely from London, with 24/7/365 coverage. We do not have an office in Wales."
      },
      {
        "q": "Can you support TV and media production companies?",
        "a": <>{"Yes. We provide cloud storage, secure file transfer, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backup"}</Link>{" and "}<Link href="/device-lifecycle-managed-services" className="contextual-internal-link">{"device management"}</Link>{" suited to production workflows and short-term project teams."}</>
      },
      {
        "q": "Do you work with suppliers to the public sector in Wales?",
        "a": <>{"Yes. We help suppliers put in place the security controls public sector buyers commonly ask for, such as "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{"."}</>
      }
    ]
  },
  {
    "slug": "swansea",
    "name": "Swansea",
    "country": "UK",
    "region": "Wales",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Swansea is Wales's second city, with an economy built on "}<Link href="/industries/public-sector" className="contextual-internal-link">{"public sector"}</Link>{" employers, "}<Link href="/industries/education" className="contextual-internal-link">{"higher education"}</Link>{", "}<Link href="/industries/healthcare" className="contextual-internal-link">{"healthcare"}</Link>{" and manufacturing across the surrounding region. Organisations here are modernising their systems and need practical cloud and security support that fits their budgets."}</>,
    "industries": [
      "public-sector",
      "education",
      "healthcare",
      "manufacturing"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Swansea organisations, delivered remotely from London"}</>,
      "Practical, phased modernisation for organisations with older systems",
      <>{"24/7/365 support with a < 15 min "}<Link href="/service-level-agreements" className="contextual-internal-link">{"P1 response target"}</Link></>
    ],
    "faqs": [
      {
        "q": "Do you provide IT services in Swansea?",
        "a": "Yes. We provide managed IT, cloud and security services to Swansea organisations remotely from our London office, with 24/7/365 coverage. We do not have a Swansea office."
      },
      {
        "q": "Can you help us modernise older systems in stages?",
        "a": <>{"Yes. We assess what you have, prioritise the highest-risk systems and move workloads to the cloud or "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" in manageable phases."}</>
      },
      {
        "q": "Do you support manufacturers in the Swansea Bay area?",
        "a": <>{"Yes. We support "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturers"}</Link>{" remotely, covering office IT, cloud applications and security for production environments."}</>
      }
    ]
  },
  {
    "slug": "newport",
    "name": "Newport",
    "country": "UK",
    "region": "Wales",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Newport sits on the M4 corridor and is part of South Wales's compound semiconductor cluster, while also hosting large "}<Link href="/industries/public-sector" className="contextual-internal-link">{"public sector"}</Link>{" bodies such as the Office for National Statistics and the Intellectual Property Office. Its position also makes it a base for "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" and distribution businesses serving Wales and the South West."}</>,
    "industries": [
      "manufacturing",
      "public-sector",
      "logistics-transportation",
      "technology-software"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "Cyber Essentials",
      "Cyber Essentials Plus (for government and defence supply chains)"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{", cloud and security for Newport "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturers"}</Link>{", logistics firms and public sector suppliers"}</>,
      "Protection for high-value intellectual property and production data",
      "24/7/365 coverage from our London team"
    ],
    "faqs": [
      {
        "q": "Do you support businesses in Newport?",
        "a": <>{"Yes. We support Newport businesses remotely from London with 24/7/365 monitoring and "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" cover. We do not have a Newport office."}</>
      },
      {
        "q": "Can you help technology manufacturers protect their intellectual property?",
        "a": "Yes. We put in place access controls, data loss prevention, encryption and monitoring to protect designs and process data."
      },
      {
        "q": "Can you help us bid for public sector contracts?",
        "a": <>{"We help suppliers put in place the controls behind "}<Link href="/cyber-essentials-certification-managed-services" className="contextual-internal-link">{"Cyber Essentials"}</Link>{" and Cyber Essentials Plus, which many government contracts require."}</>
      }
    ]
  },
  {
    "slug": "belfast",
    "name": "Belfast",
    "country": "UK",
    "region": "Northern Ireland",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Belfast has a well-established "}<Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"cyber security"}</Link>{" and software sector, a growing financial and "}<Link href="/industries/financial-services" className="contextual-internal-link">{"fintech"}</Link>{" community, and a film and TV production industry. Many businesses here trade across the border with the Republic of Ireland, so they handle data under both UK and EU rules."}</>,
    "industries": [
      "technology-software",
      "financial-services",
      "media-entertainment",
      "professional-services"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "EU GDPR (for cross-border work with the Republic of Ireland)",
      "Cyber Essentials",
      "FCA operational resilience requirements"
    ],
    "localPoints": [
      <><Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{", cloud and security for Belfast organisations, delivered remotely from London"}</>,
      "Data residency and protection set-ups for businesses trading in both the UK and the EU",
      "24/7/365 monitoring and support"
    ],
    "faqs": [
      {
        "q": "Do you support businesses in Belfast?",
        "a": "Yes. We support Belfast organisations remotely from our London office, with 24/7/365 coverage. We do not have an office in Northern Ireland."
      },
      {
        "q": "Can you help with data protection for UK and EU customers?",
        "a": "Yes. We help configure cloud data location, access controls and records of processing so you can meet both UK GDPR and EU GDPR obligations."
      },
      {
        "q": "Do you work with software and fintech companies in Belfast?",
        "a": <>{"Yes. We provide "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud operations"}</Link>{", "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" and security support for software and fintech businesses, including help with customer security requirements."}</>
      }
    ]
  },
  {
    "slug": "derry",
    "name": "Derry",
    "country": "UK",
    "region": "Northern Ireland",
    "nearestOffice": "london",
    "timezone": "GMT / BST",
    "intro": <>{"Derry~Londonderry is the main city of Northern Ireland's North West, with an economy that includes "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{", public services, "}<Link href="/industries/education" className="contextual-internal-link">{"higher education"}</Link>{" at Ulster University's Magee campus and a growing digital sector. Its location on the border means many businesses serve customers in County Donegal and across Ireland as well as the UK."}</>,
    "industries": [
      "manufacturing",
      "public-sector",
      "education",
      "technology-software"
    ],
    "regulations": [
      "UK GDPR and Data Protection Act 2018",
      "EU GDPR (for cross-border work with the Republic of Ireland)",
      "Cyber Essentials"
    ],
    "localPoints": [
      <>{"Remote "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" for Derry organisations, from our London office"}</>,
      "Support for cross-border businesses handling data under UK and EU rules",
      <>{"24/7/365 "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" and monitoring"}</>
    ],
    "faqs": [
      {
        "q": "Do you provide IT support in Derry~Londonderry?",
        "a": "Yes, remotely. Our London team supports organisations in Derry with 24/7/365 monitoring and service desk cover. We do not have a local office or staff in Northern Ireland."
      },
      {
        "q": "Can you support businesses with staff or customers on both sides of the border?",
        "a": "Yes. We set up identity, devices, collaboration tools and data protection controls that work for teams and customers in both Northern Ireland and the Republic of Ireland."
      },
      {
        "q": "Do you work with smaller organisations in the North West?",
        "a": <>{"Yes. We support organisations of different sizes, from small firms that need a complete "}<Link href="/outsourced-it-support-managed-services" className="contextual-internal-link">{"outsourced IT"}</Link>{" function to larger ones that want help with specific cloud or security projects."}</>
      }
    ]
  },
  {
    "slug": "hyderabad",
    "name": "Hyderabad",
    "country": "India",
    "region": "Telangana",
    "nearestOffice": "bengaluru",
    "timezone": "India Standard Time",
    "intro": <>{"Hyderabad's HITEC City and Gachibowli corridors host a dense mix of software firms, global capability centres and pharmaceutical and "}<Link href="/industries/healthcare" className="contextual-internal-link">{"life sciences"}</Link>{" companies. These organisations run "}<Link href="/hybrid-cloud-managed-services" className="contextual-internal-link">{"hybrid estates"}</Link>{" that span on-premises labs, "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{", AWS and Microsoft 365, often supporting users in several time zones. Managed IT and cloud operations keep those estates patched, monitored and cost-controlled without stretching in-house teams."}</>,
    "industries": [
      "technology-software",
      "healthcare",
      "financial-services"
    ],
    "regulations": [
      "Digital Personal Data Protection Act 2023",
      "CERT-In directions",
      "ISO 27001"
    ],
    "localPoints": [
      "Remote delivery for Hyderabad organisations from our Embassy Golf Links office in Bengaluru, working in India Standard Time.",
      <>{"24/7/365 monitoring with a < 15 min P1 response for cloud, endpoint and "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" incidents."}</>,
      "Experience supporting technology, global capability centre and life sciences workloads that follow round-the-clock delivery models."
    ],
    "faqs": [
      {
        "q": "Do you have engineers based in Hyderabad?",
        "a": "No. We support Hyderabad clients remotely from our Bengaluru office, with 24/7/365 monitoring and a < 15 min response target for P1 incidents."
      },
      {
        "q": "Can you support a global capability centre that works with teams overseas?",
        "a": <>{"Yes. Our "}<Link href="/it-support-managed-services" className="contextual-internal-link">{"service desk"}</Link>{" and monitoring run around the clock, so incidents raised by colleagues in the UK, US or elsewhere are handled whatever the hour in Hyderabad."}</>
      },
      {
        "q": "How do you help with CERT-In reporting obligations?",
        "a": "We keep the logs, time synchronisation and incident records CERT-In directions expect, and escalate reportable incidents quickly so your team can meet the notification window."
      }
    ]
  },
  {
    "slug": "mumbai",
    "name": "Mumbai",
    "country": "India",
    "region": "Maharashtra",
    "nearestOffice": "bengaluru",
    "timezone": "India Standard Time",
    "intro": <>{"Mumbai is India's financial capital, home to the Reserve Bank of India, the BSE and the NSE, alongside a large media and entertainment industry and busy port-led trade. Banks, NBFCs, brokers and "}<Link href="/industries/financial-services" className="contextual-internal-link">{"fintechs"}</Link>{" here work under close regulatory scrutiny, where downtime and data loss carry real consequences. Well-run "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" help them meet supervisory expectations while keeping trading, payments and customer platforms available."}</>,
    "industries": [
      "financial-services",
      "media-entertainment",
      "retail-ecommerce",
      "logistics-transportation"
    ],
    "regulations": [
      "RBI guidelines",
      "SEBI Cybersecurity and Cyber Resilience Framework",
      "Digital Personal Data Protection Act 2023",
      "CERT-In directions"
    ],
    "localPoints": [
      "Mumbai businesses are served remotely from our Bengaluru office, with no on-site dependency for day-to-day operations.",
      <><Link href="/detection-response-managed-services" className="contextual-internal-link">{"Security monitoring"}</Link>{" and incident response aligned to the controls RBI and SEBI expect from regulated entities."}</>,
      "Cloud platforms run against a 99.99% target availability, with 24/7/365 coverage for trading, payments and streaming workloads."
    ],
    "faqs": [
      {
        "q": "Can you support RBI-regulated entities in Mumbai?",
        "a": "Yes. We run operations with the audit trails, access controls and incident handling that RBI guidelines call for, and provide evidence your compliance team can use in inspections."
      },
      {
        "q": "Is support delivered from Mumbai?",
        "a": "No. Services are delivered remotely from our Bengaluru office in India Standard Time, with 24/7/365 coverage."
      },
      {
        "q": "Do you work with media and entertainment companies as well as finance?",
        "a": "Yes. We manage storage, content pipelines and cloud capacity for media firms, where large file workloads and release deadlines shape how the platform is run."
      }
    ]
  },
  {
    "slug": "pune",
    "name": "Pune",
    "country": "India",
    "region": "Maharashtra",
    "nearestOffice": "bengaluru",
    "timezone": "India Standard Time",
    "intro": <>{"Pune combines a large automotive and engineering "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{" base around Chakan and Pimpri-Chinchwad with IT parks in Hinjewadi and Kharadi and a strong cluster of "}<Link href="/industries/education" className="contextual-internal-link">{"universities"}</Link>{" and colleges. Factories increasingly connect plant systems to ERP and "}<Link href="/cloud-data-platform-managed-services" className="contextual-internal-link">{"cloud analytics"}</Link>{", while software firms run delivery centres for overseas clients. Managed IT gives both groups stable networks, secure remote access and predictable cloud spend."}</>,
    "industries": [
      "manufacturing",
      "technology-software",
      "education"
    ],
    "regulations": [
      "Digital Personal Data Protection Act 2023",
      "CERT-In directions",
      "ISO 27001"
    ],
    "localPoints": [
      "Pune clients receive remote managed services from our Bengaluru office, with 24/7/365 monitoring.",
      <>{"Practical support for manufacturers linking shop-floor systems, ERP and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud platforms"}</Link>{" securely."}</>,
      "A < 15 min P1 response for incidents affecting software delivery centres and campus IT."
    ],
    "faqs": [
      {
        "q": "Do you provide on-site support in Pune?",
        "a": "Our services for Pune are delivered remotely from Bengaluru. Most monitoring, patching, cloud and security work is handled without a site visit."
      },
      {
        "q": "Can you help a manufacturer secure connected plant systems?",
        "a": "Yes. We segment networks, control remote access for vendors and monitor the links between operational systems and corporate IT."
      },
      {
        "q": "Do you work with colleges and universities?",
        "a": <>{"Yes. We manage "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{", identity and cloud services for education organisations, including the access controls needed for large student populations."}</>
      }
    ]
  },
  {
    "slug": "coimbatore",
    "name": "Coimbatore",
    "country": "India",
    "region": "Tamil Nadu",
    "nearestOffice": "chennai",
    "timezone": "India Standard Time",
    "intro": <>{"Coimbatore is known for its textile mills and for engineering firms that make pumps, motors and machine components, with a growing IT services presence alongside them. Many of these businesses are family-run or mid-sized and are modernising ERP, email and file storage at the same time. "}<Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" give them dependable systems and security without building a large internal team."}</>,
    "industries": [
      "manufacturing",
      "construction-engineering",
      "technology-software"
    ],
    "regulations": [
      "Digital Personal Data Protection Act 2023",
      "CERT-In directions",
      "ISO 27001"
    ],
    "localPoints": [
      "Coimbatore businesses are supported remotely from our Guindy office in Chennai, within Tamil Nadu.",
      <>{"Focus on "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{" and engineering firms moving ERP, design files and email to the cloud."}</>,
      "24/7/365 coverage with a < 15 min P1 response, so production systems are not left waiting overnight."
    ],
    "faqs": [
      {
        "q": "Which office supports Coimbatore?",
        "a": "Our Chennai office in Guindy Industrial Estate delivers services to Coimbatore clients remotely."
      },
      {
        "q": "We are a mid-sized manufacturer. Is managed IT suitable for us?",
        "a": <>{"Yes. Many mid-sized firms use us as their IT team or alongside a small internal team, covering servers, endpoints, "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{", "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backups"}</Link>{" and security."}</>
      },
      {
        "q": "Can you migrate our on-premises ERP to the cloud?",
        "a": <>{"We plan and run "}<Link href="/cloud-migration-managed-services" className="contextual-internal-link">{"cloud migrations"}</Link>{", including assessment, testing and cutover, and then manage the environment afterwards."}</>
      }
    ]
  },
  {
    "slug": "kochi",
    "name": "Kochi",
    "country": "India",
    "region": "Kerala",
    "nearestOffice": "chennai",
    "timezone": "India Standard Time",
    "intro": <>{"Kochi is Kerala's commercial hub, with a major port and container terminal at Vallarpadam, Cochin Shipyard, the Infopark technology campus and a long-established trade in spices and seafood. Shipping agents, exporters and software firms here depend on reliable connectivity and systems that keep cargo and customer data moving. "}<Link href="/it-managed-services" className="contextual-internal-link">{"Managed IT"}</Link>{" and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" keep those operations available and protected."}</>,
    "industries": [
      "logistics-transportation",
      "technology-software",
      "healthcare"
    ],
    "regulations": [
      "Digital Personal Data Protection Act 2023",
      "CERT-In directions",
      "ISO 27001"
    ],
    "localPoints": [
      "Kochi clients are served remotely from our Chennai office, in the same India Standard Time working day.",
      <>{"Support for "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{", export and port-linked businesses that need dependable networks and "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backups"}</Link>{"."}</>,
      "24/7/365 monitoring for software firms at Infopark and across the city, with a < 15 min P1 response."
    ],
    "faqs": [
      {
        "q": "Do you have a team in Kochi?",
        "a": "No. Kochi organisations are supported remotely from our Chennai office, with round-the-clock monitoring and incident response."
      },
      {
        "q": "Can you help exporters and logistics firms protect shipment data?",
        "a": "Yes. We secure email, cloud applications and backups, which are common targets for invoice fraud and ransomware in trade businesses."
      },
      {
        "q": "Do you support hospitals and clinics?",
        "a": <>{"Yes. We manage infrastructure and security for "}<Link href="/industries/healthcare" className="contextual-internal-link">{"healthcare"}</Link>{" providers, with access controls and backups suited to patient data under the DPDP Act."}</>
      }
    ]
  },
  {
    "slug": "thoothukudi",
    "name": "Thoothukudi",
    "country": "India",
    "region": "Tamil Nadu",
    "nearestOffice": "chennai",
    "timezone": "India Standard Time",
    "intro": "Thoothukudi, also known as Tuticorin, is home to V.O. Chidambaranar Port, salt production, thermal power generation and a range of industrial and seafood-processing businesses. Port-linked and industrial firms here need resilient networks and well-protected systems, often across sites with limited local IT staff. Devopstrio's Innovation Hub at 4/ 367, Rajeev Colony, Pasuvanthanai, Thoothukudi is an engineering centre for our services, while client operations are run from our Chennai office.",
    "industries": [
      "logistics-transportation",
      "energy-utilities",
      "manufacturing"
    ],
    "regulations": [
      "Digital Personal Data Protection Act 2023",
      "CERT-In directions",
      "ISO 27001"
    ],
    "localPoints": [
      "Client services for Thoothukudi are delivered remotely from our Guindy office in Chennai.",
      "Our Innovation Hub at 4/ 367, Rajeev Colony, Pasuvanthanai, 628718 Thoothukudi, Tamilnadu, is an engineering centre that builds and improves our tooling and automation.",
      "24/7/365 coverage for port, energy and industrial operations, with a < 15 min P1 response."
    ],
    "faqs": [
      {
        "q": "Is the Thoothukudi Innovation Hub a client support office?",
        "a": "No. The Innovation Hub at 4/ 367, Rajeev Colony, Pasuvanthanai is an engineering centre. Client services for Thoothukudi are managed from our Chennai office."
      },
      {
        "q": "Can you support businesses operating around the port?",
        "a": <>{"Yes. We manage networks, "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" and security for "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" and port-linked businesses, with 24/7/365 monitoring."}</>
      },
      {
        "q": "Do you work with industrial and energy operators?",
        "a": "Yes. We help separate operational technology from corporate networks, control remote access and monitor for threats, drawing on IEC 62443 practices."
      }
    ]
  },
  {
    "slug": "mt-juliet",
    "name": "Mt. Juliet",
    "country": "US",
    "region": "Tennessee",
    "nearestOffice": "nashville",
    "timezone": "US Central Time",
    "intro": <>{"Mt. Juliet, in Wilson County just east of Nashville, has grown quickly as a base for distribution centers, "}<Link href="/industries/healthcare" className="contextual-internal-link">{"healthcare"}</Link>{" practices and small and midsize businesses serving the wider Nashville region. Many of these firms are adding "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud services"}</Link>{" and remote work faster than their IT capacity. Mt. Juliet is home to our US office, which runs "}<Link href="/it-managed-services" className="contextual-internal-link">{"managed IT"}</Link>{" and cloud services for clients across the area."}</>,
    "industries": [
      "healthcare",
      "logistics-transportation",
      "professional-services",
      "technology-software"
    ],
    "regulations": [
      "Tennessee Information Protection Act",
      "HIPAA",
      "SOC 2",
      "PCI-DSS"
    ],
    "localPoints": [
      "Our US office is at 522 Aventura Dr, Mt Juliet, Tennessee 37122, serving clients in Mt. Juliet and the Nashville area.",
      "24/7/365 monitoring and a < 15 min P1 response, run in US Central Time.",
      <>{"Focus on healthcare practices, distribution and "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" firms, and growing local businesses."}</>
    ],
    "faqs": [
      {
        "q": "Where is your US office?",
        "a": "Our US office is at 522 Aventura Dr, Mt Juliet, Tennessee 37122, in the Nashville area."
      },
      {
        "q": "Do you help healthcare practices with HIPAA?",
        "a": <>{"Yes. We manage systems handling protected health information with the access controls, encryption, logging and "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backups"}</Link>{" HIPAA requires."}</>
      },
      {
        "q": "What does the Tennessee Information Protection Act mean for my business?",
        "a": "It gives Tennessee residents rights over their personal data and applies to larger businesses that meet its thresholds. We help you map where that data lives and secure it."
      }
    ]
  },
  {
    "slug": "austin",
    "name": "Austin",
    "country": "US",
    "region": "Texas",
    "nearestOffice": "nashville",
    "timezone": "US Central Time",
    "intro": <>{"Austin is the Texas state capital and a major technology hub, with software companies, semiconductor "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturers"}</Link>{", a large startup community and the University of Texas. Fast-growing "}<Link href="/industries/technology-software" className="contextual-internal-link">{"SaaS firms"}</Link>{" here often scale "}<Link href="/cloud-cost-optimization-managed-services" className="contextual-internal-link">{"cloud spend"}</Link>{" and headcount faster than their security and operations practices. Managed cloud, DevOps and security services help them stay reliable and audit-ready as they grow."}</>,
    "industries": [
      "technology-software",
      "public-sector",
      "education"
    ],
    "regulations": [
      "Texas Data Privacy and Security Act",
      "SOC 2",
      "HIPAA",
      "PCI-DSS"
    ],
    "localPoints": [
      "Austin clients are supported remotely from our Mt. Juliet office in the Nashville area, in the same US Central Time zone.",
      <><Link href="/devops-managed-services" className="contextual-internal-link">{"Managed DevOps"}</Link>{", "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{" and cloud cost optimization for SaaS and startup teams."}</>,
      "24/7/365 coverage with a < 15 min P1 response for production incidents."
    ],
    "faqs": [
      {
        "q": "Do you have an office in Austin?",
        "a": "No. We serve Austin remotely from our Mt. Juliet, Tennessee office, which shares Austin's Central Time working day."
      },
      {
        "q": "Can you help us prepare for a SOC 2 audit?",
        "a": <>{"Yes. We implement and operate the technical controls auditors test, such as access reviews, logging, change management and "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backups"}</Link>{", and help you gather evidence."}</>
      },
      {
        "q": "Does the Texas Data Privacy and Security Act apply to us?",
        "a": "It applies to many businesses that process Texans' personal data. We help you identify that data, limit access and secure it, and your legal advisers can confirm your obligations."
      }
    ]
  },
  {
    "slug": "dallas",
    "name": "Dallas",
    "country": "US",
    "region": "Texas",
    "nearestOffice": "nashville",
    "timezone": "US Central Time",
    "intro": <>{"Dallas and the wider Dallas-Fort Worth area host a large number of corporate headquarters, a significant "}<Link href="/industries/financial-services" className="contextual-internal-link">{"banking"}</Link>{" and financial services sector, telecom companies and a "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" hub built around DFW International Airport. Organizations here typically run multi-site, "}<Link href="/multi-cloud-managed-services" className="contextual-internal-link">{"multi-cloud"}</Link>{" estates that must stay available across regions. Managed IT and cloud services give them consistent operations, security and cost control."}</>,
    "industries": [
      "financial-services",
      "logistics-transportation",
      "technology-software",
      "professional-services"
    ],
    "regulations": [
      "Texas Data Privacy and Security Act",
      "PCI-DSS",
      "SOC 2"
    ],
    "localPoints": [
      "Dallas organizations receive remote managed services from our Mt. Juliet office near Nashville.",
      <>{"Multi-site "}<Link href="/network-managed-services" className="contextual-internal-link">{"network management"}</Link>{" and multi-cloud operations for headquarters, branches and distribution centers."}</>,
      <><Link href="/cloud-managed-services" className="contextual-internal-link">{"Cloud platforms"}</Link>{" run against a 99.99% target availability, with 24/7/365 monitoring."}</>
    ],
    "faqs": [
      {
        "q": "Can you manage IT across multiple Dallas-Fort Worth sites?",
        "a": "Yes. We manage networks, endpoints and cloud services remotely across offices, branches and warehouses from our Mt. Juliet office."
      },
      {
        "q": "Do you support PCI-DSS environments?",
        "a": <>{"Yes. We operate cardholder data environments with segmentation, logging, "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability management"}</Link>{" and patching aligned to PCI-DSS requirements."}</>
      },
      {
        "q": "Can you work alongside our internal IT team?",
        "a": <>{"Yes. Our "}<Link href="/co-managed-it-managed-services" className="contextual-internal-link">{"co-managed IT"}</Link>{" service covers the areas you choose, such as after-hours monitoring or security, while your team keeps the rest."}</>
      }
    ]
  },
  {
    "slug": "new-york",
    "name": "New York",
    "country": "US",
    "region": "New York",
    "nearestOffice": "nashville",
    "timezone": "US Eastern Time",
    "intro": <>{"New York City is a global center for "}<Link href="/industries/financial-services" className="contextual-internal-link">{"banking"}</Link>{", asset management, insurance, "}<Link href="/industries/professional-services" className="contextual-internal-link">{"law firms"}</Link>{", media and "}<Link href="/industries/healthcare" className="contextual-internal-link">{"healthcare"}</Link>{". Financial firms here are subject to the NYDFS Cybersecurity Regulation, and businesses holding New Yorkers' data must meet the SHIELD Act's security requirements. Managed IT, security and cloud services help these organizations keep up with regulatory demands and around-the-clock operations."}</>,
    "industries": [
      "financial-services",
      "professional-services",
      "media-entertainment",
      "healthcare"
    ],
    "regulations": [
      "NYDFS Cybersecurity Regulation",
      "New York SHIELD Act",
      "SOC 2",
      "HIPAA"
    ],
    "localPoints": [
      "New York clients are served remotely from our Mt. Juliet office, one hour behind in US Central Time, with 24/7/365 coverage.",
      <><Link href="/detection-response-managed-services" className="contextual-internal-link">{"Managed detection and response"}</Link>{", "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability management"}</Link>{" and access controls aligned to NYDFS expectations."}</>,
      "Support for financial, legal, media and healthcare firms with a < 15 min P1 response."
    ],
    "faqs": [
      {
        "q": "Can you help us meet the NYDFS Cybersecurity Regulation?",
        "a": "Yes. We operate controls the regulation requires, including multi-factor authentication, logging, vulnerability management and incident response, and provide records for your annual certification."
      },
      {
        "q": "Do you have staff in New York?",
        "a": "No. New York clients are supported remotely from our Mt. Juliet, Tennessee office, with monitoring that runs 24/7/365."
      },
      {
        "q": "What does the SHIELD Act require?",
        "a": "It requires businesses holding New York residents' private information to maintain reasonable administrative, technical and physical safeguards. We help put the technical safeguards in place and keep them running."
      }
    ]
  },
  {
    "slug": "san-francisco",
    "name": "San Francisco",
    "country": "US",
    "region": "California",
    "nearestOffice": "nashville",
    "timezone": "US Pacific Time",
    "intro": <>{"San Francisco and the Bay Area are home to a dense concentration of "}<Link href="/industries/technology-software" className="contextual-internal-link">{"SaaS companies"}</Link>{", "}<Link href="/industries/financial-services" className="contextual-internal-link">{"fintechs"}</Link>{", AI startups and, in South San Francisco, biotech firms. These companies are usually cloud-native but often short on time for operations, security and cost control. Managed cloud and security services let engineering teams focus on product while meeting CCPA/CPRA and customer audit requirements."}</>,
    "industries": [
      "technology-software",
      "financial-services",
      "healthcare"
    ],
    "regulations": [
      "California Consumer Privacy Act (CCPA/CPRA)",
      "SOC 2",
      "HIPAA",
      "PCI-DSS"
    ],
    "localPoints": [
      "San Francisco teams are supported remotely from our Mt. Juliet office, with 24/7/365 coverage across the Pacific Time working day and beyond.",
      <>{"Managed "}<Link href="/kubernetes-managed-services" className="contextual-internal-link">{"Kubernetes"}</Link>{", "}<Link href="/devops-managed-services" className="contextual-internal-link">{"DevOps"}</Link>{" and "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{", Azure and Google Cloud cost optimization for cloud-native companies."}</>,
      <><Link href="/cybersecurity-managed-services" className="contextual-internal-link">{"Security operations"}</Link>{" that support SOC 2 audits and CCPA/CPRA data handling, with a < 15 min P1 response."}</>
    ],
    "faqs": [
      {
        "q": "We are cloud-native. What does a managed service add?",
        "a": "We take on monitoring, on-call, patching, cost reviews and security operations, so your engineers spend less time on operational work."
      },
      {
        "q": "Can you support us in Pacific Time when your office is in Tennessee?",
        "a": "Yes. Our monitoring and incident response run 24/7/365, so coverage does not depend on time zone."
      },
      {
        "q": "How do you help with CCPA/CPRA?",
        "a": "We help you locate personal data across cloud systems, restrict and log access, and secure it, which supports your privacy team's compliance work."
      }
    ]
  },
  {
    "slug": "seattle",
    "name": "Seattle",
    "country": "US",
    "region": "Washington",
    "nearestOffice": "nashville",
    "timezone": "US Pacific Time",
    "intro": <>{"Seattle is a major center for cloud computing and software, with a strong aerospace "}<Link href="/industries/manufacturing" className="contextual-internal-link">{"manufacturing"}</Link>{" base, a large international port and a substantial "}<Link href="/industries/healthcare" className="contextual-internal-link">{"healthcare"}</Link>{" and life sciences sector. Many local companies run heavily on "}<Link href="/aws-managed-services" className="contextual-internal-link">{"AWS"}</Link>{" or Azure and handle sensitive health or customer data. Managed cloud and security services help them control costs and comply with Washington's My Health My Data Act."}</>,
    "industries": [
      "technology-software",
      "healthcare",
      "manufacturing",
      "logistics-transportation"
    ],
    "regulations": [
      "Washington My Health My Data Act",
      "HIPAA",
      "SOC 2"
    ],
    "localPoints": [
      "Seattle organizations are served remotely from our Mt. Juliet office near Nashville, with 24/7/365 monitoring.",
      <>{"AWS and "}<Link href="/azure-managed-services" className="contextual-internal-link">{"Azure"}</Link>{" managed services and cost optimization for software and life sciences teams."}</>,
      "Data protection controls for consumer health data covered by the My Health My Data Act."
    ],
    "faqs": [
      {
        "q": "Do you provide on-site IT support in Seattle?",
        "a": <>{"No. We deliver services remotely from our Mt. Juliet, Tennessee office. Cloud, security, "}<Link href="/microsoft-365-managed-services" className="contextual-internal-link">{"Microsoft 365"}</Link>{" and monitoring work does not require a site visit."}</>
      },
      {
        "q": "What is the Washington My Health My Data Act?",
        "a": "It is a Washington law that protects consumer health data, including data outside HIPAA's scope. We help secure and restrict access to that data across your systems."
      },
      {
        "q": "Can you reduce our AWS or Azure bill?",
        "a": "Yes. We review usage, rightsize resources, manage commitments and remove waste, then keep reviewing spend as part of the ongoing service."
      }
    ]
  },
  {
    "slug": "atlanta",
    "name": "Atlanta",
    "country": "US",
    "region": "Georgia",
    "nearestOffice": "nashville",
    "timezone": "US Eastern Time",
    "intro": <>{"Atlanta has one of the largest payments and "}<Link href="/industries/financial-services" className="contextual-internal-link">{"fintech"}</Link>{" sectors in the US, a "}<Link href="/industries/logistics-transportation" className="contextual-internal-link">{"logistics"}</Link>{" hub centered on Hartsfield-Jackson International Airport, a strong film and television production industry and major "}<Link href="/industries/healthcare" className="contextual-internal-link">{"healthcare"}</Link>{" and public health institutions. Payment processors and logistics firms here need secure, highly available systems that run around the clock. Managed IT and cloud services help them meet PCI-DSS and customer security requirements."}</>,
    "industries": [
      "financial-services",
      "logistics-transportation",
      "media-entertainment",
      "healthcare"
    ],
    "regulations": [
      "PCI-DSS",
      "HIPAA",
      "SOC 2"
    ],
    "localPoints": [
      "Atlanta clients are supported remotely from our Mt. Juliet office in the Nashville area.",
      <>{"Security and "}<Link href="/cloud-managed-services" className="contextual-internal-link">{"cloud operations"}</Link>{" for payments, fintech and logistics platforms that cannot afford downtime."}</>,
      "24/7/365 coverage with a < 15 min P1 response and a 99.99% target availability for managed cloud platforms."
    ],
    "faqs": [
      {
        "q": "Can you support payment and fintech companies in Atlanta?",
        "a": <>{"Yes. We run cardholder data environments and cloud platforms with the segmentation, monitoring and "}<Link href="/vulnerability-managed-services" className="contextual-internal-link">{"vulnerability management"}</Link>{" PCI-DSS requires."}</>
      },
      {
        "q": "Is there a Devopstrio office in Atlanta?",
        "a": "No. Atlanta is served remotely from our Mt. Juliet, Tennessee office, with 24/7/365 coverage."
      },
      {
        "q": "Do you work with film and media production companies?",
        "a": <>{"Yes. We manage storage, "}<Link href="/backup-disaster-recovery-managed-services" className="contextual-internal-link">{"backups"}</Link>{", networks and cloud capacity for media firms handling large files and tight production schedules."}</>
      }
    ]
  }
];
