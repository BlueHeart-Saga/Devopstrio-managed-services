import re

with open('src/data/pricingData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

station_board_code = '''
export interface StationPriceItem {
  id: string;
  name: string;
  headline: string;
  fromPrice: string;
  unit: string;
}

export const STATION_PRICE_BOARD: StationPriceItem[] = [
  {
    id: "msp-workplace",
    name: "Workplace IT",
    headline: "Your complete IT department, priced per user",
    fromPrice: "£25",
    unit: "per user / month",
  },
  {
    id: "msp-comanaged",
    name: "Co-Managed IT",
    headline: "Work alongside your IT team.",
    fromPrice: "£12",
    unit: "per user / month",
  },
  {
    id: "msp-m365",
    name: "Microsoft 365 & Devices",
    headline: "Microsoft 365, Intune and Cloud PCs.",
    fromPrice: "£2,450",
    unit: "fixed · 3 days",
  },
  {
    id: "msp-security",
    name: "Cybersecurity & SOC",
    headline: "24/7 SOC and managed detection.",
    fromPrice: "£12",
    unit: "per user / month",
  },
  {
    id: "msp-infra",
    name: "Servers, Network & Data",
    headline: "Servers, networks and databases.",
    fromPrice: "£35",
    unit: "per site / month",
  },
  {
    id: "msp-architecture",
    name: "Architecture",
    headline: "Cloud architecture and landing zones.",
    fromPrice: "£3,950",
    unit: "fixed · 1 week",
  },
  {
    id: "msp-migration",
    name: "Migration & Modernisation",
    headline: "Move to Azure and modernise.",
    fromPrice: "£295",
    unit: "per server",
  },
  {
    id: "msp-cloud",
    name: "Managed Cloud",
    headline: "Azure, AWS and Google Cloud, run for you.",
    fromPrice: "10%",
    unit: "of monthly cloud spend",
  },
  {
    id: "msp-platform",
    name: "Kubernetes & SRE",
    headline: "Kubernetes, pipelines and SRE.",
    fromPrice: "£950",
    unit: "per month",
  },
  {
    id: "msp-devops",
    name: "DevOps Engineering",
    headline: "A DevOps team on subscription.",
    fromPrice: "£2,950",
    unit: "per month",
  },
  {
    id: "msp-dynamics",
    name: "Dynamics 365",
    headline: "Dynamics 365 ERP and CRM.",
    fromPrice: "£9,950",
    unit: "assessment · 4–6 weeks",
  },
  {
    id: "msp-finops",
    name: "FinOps",
    headline: "Cut cloud waste, and keep it down.",
    fromPrice: "3%",
    unit: "of monthly cloud spend",
  },
  {
    id: "msp-backup",
    name: "Backup & DR",
    headline: "Backup, recovery and DR as a service.",
    fromPrice: "£3",
    unit: "per user / month",
  },
  {
    id: "msp-aiops",
    name: "Managed AI Ops",
    headline: "Run AI in production.",
    fromPrice: "£2,950",
    unit: "per month",
  },
  {
    id: "msp-consulting",
    name: "Consulting",
    headline: "Assessments, compliance and vCIO.",
    fromPrice: "£995",
    unit: "per month",
  },
];
'''

with open('src/data/pricingData.ts', 'a', encoding='utf-8') as f:
    f.write(station_board_code)

print("Added STATION_PRICE_BOARD to src/data/pricingData.ts")
