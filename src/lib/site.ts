/**
 * Site-wide configuration and contact details.
 * Single source of truth across metadata, JSON-LD, header, footer, contact pages, and emails.
 */

export interface OfficeLocation {
  city: string;
  role: string;
  address: string;
  country: string;
  phone: string;
  email?: string;
  mapUrl: string;
  isHeadquarters?: boolean;
}

export const siteConfig = {
  name: "Devopstrio",
  legalName: "Devopstrio Ltd",
  tagline: "Technology Managed. Business Empowered.",
  url: "https://msp.devopstrio.co.uk",
  corporateUrl: "https://devopstrio.co.uk",
  
  // Contact details
  phone: "+44 1784 640216",
  phoneDisplay: "+44 (0) 1784 640216",
  whatsapp: "+44 7471 482903",
  whatsappUrl: "https://wa.me/447471482903",
  email: "info@devopstrioglobal.com",
  supportEmail: "info@devopstrioglobal.com",
  
  // Social links
  socials: {
    linkedin: "https://www.linkedin.com/company/devopstrio",
    github: "https://github.com/Devopstrio",
    twitter: "https://twitter.com/devopstrio",
  },

  // Operational facts & source of truth (Devopstrio-MSP-Pricing-Guide-2026)
  dayRate: "£650/day",
  dayRateHalf: "£350 half day",
  emergencyOnSiteRate: "£195/hr (2-hr min, 4-hr arrival)",
  outOfHoursRate: "£95/hr",
  managedCloudMinimums: {
    essentials: "£750/month",
    pro: "£1,950/month",
  },
  finOpsManagedMinimum: "£950/month",
  socCoverage: "24/7 follow-the-sun (UK, US, India)",
  cloudAvailabilitySla: "99.99% financially backed availability SLA on Cloud Pro (multi-zone architectures only)",
  aiOpsAvailabilitySla: "99.9% on Managed AI Ops",
  term36MonthDiscount: "5%",
  cloudCostSavings: "typically 20–40%",
  cloudCostSavingsFootnote: "Based on Devopstrio FinOps assessments, 2025–2026. Savings vary by estate.",
  p1SlaByPlan: {
    essentials: "1 hour (business hours)",
    business: "30 min",
    complete: "< 15 min",
    completeSoc: "< 15 min",
  },

  // Office locations
  offices: [
    {
      city: "London",
      role: "Head Office",
      address: "128 City Road, London, United Kingdom, EC1V 2NX",
      country: "United Kingdom",
      phone: "+44 1784 640216",
      email: "info@devopstrioglobal.com",
      mapUrl: "https://www.google.com/maps/place/Devopstrio+ltd/@51.5245288,-0.1367657,14z/data=!3m1!5s0x4875cee4157f1139:0xd249cf37df391616!4m10!1m2!2m1!1sdevopstrio+ltd+uk!3m6!1s0x48760b08b17623d1:0x6617df320c1480ed!8m2!3d51.5272553!4d-0.0887416!15sChFkZXZvcHN0cmlvIGx0ZCB1a5IBEHNvZnR3YXJlX2NvbXBhbnngAQA!16s%2Fg%2F11s90s3cf8",
      isHeadquarters: true,
    },
    {
      city: "London",
      role: "Support Office",
      address: "167-169 Great Portland Street, 5th Floor, London, W1W 5PF",
      country: "United Kingdom",
      phone: "+44 1784 640216",
      mapUrl: "https://www.google.com/maps/place/Devopstrio+Ltd/@51.5217329,-0.1816995,14z/data=!3m1!5s0x48761b2a2ad5bccd:0x14f0e4cbfee2283a!4m10!1m2!2m1!1sdevopstrio+ltd+uk!3m6!1s0x48761bf02b1933c7:0x47453e7d1b549278!8m2!3d51.5217329!4d-0.1435907!15sChFkZXZvcHN0cmlvIGx0ZCB1a5IBHWNvbXB1dGVyX3N1cHBvcnRfYW5kX3NlcnZpY2Vz4AEA!16s%2Fg%2F11zcnb2t_d",
    },
    {
      city: "Tennessee",
      role: "Sub-Regional Office",
      address: "522 Aventura Dr, Mt Juliet, Tennessee, 37122 United States",
      country: "United States",
      phone: "+44 1784 640216",
      email: "info@devopstrioglobal.com",
      mapUrl: "https://maps.google.com/?q=522+Aventura+Dr,+Mt+Juliet,+TN+37122",
    },
    {
      city: "Bengaluru",
      role: "Corporate Office",
      address: "Embassy Golf Links Business Park, Bengaluru, Karnataka-560071, India",
      country: "India",
      phone: "0461 2940062",
      email: "info@devopstrioglobal.com",
      mapUrl: "https://maps.app.goo.gl/vdAe8XAb242GweER9",
    },
    {
      city: "Chennai",
      role: "Technology & Operations Center",
      address: "Ground Floor, Primus Building, Door No. SP – 7A, Guindy Industrial Estate, SIDCO Industrial Estate, Chennai 600032",
      country: "India",
      phone: "0461 2940062",
      email: "info@devopstrioglobal.com",
      mapUrl: "https://maps.app.goo.gl/8pytBuRQstcSHqtR7",
    },
    {
      city: "Thoothukudi",
      role: "Innovation Hub",
      address: "4/ 367, Rajeev Colony, Pasuvanthanai, 628718 Thoothukudi, Tamilnadu, IN",
      country: "India",
      phone: "0461 2940062",
      email: "info@devopstrioglobal.com",
      mapUrl: "https://maps.app.goo.gl/gsrJPp7h2zbzQTPP9",
    },
  ] as OfficeLocation[],
};
