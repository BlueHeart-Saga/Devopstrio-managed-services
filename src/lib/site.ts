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
  // TODO(owner): Confirm if primary UK phone number is "+44 1784 640216" or if phone should be removed everywhere (NONE)
  phone: "+44 1784 640216",
  phoneDisplay: "+44 (0) 1784 640216",
  whatsapp: "+44 7471 482903",
  whatsappUrl: "https://wa.me/447471482903",
  email: "info@devopstrioglobal.com",
  supportEmail: "support@devopstrio.co.uk",
  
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
      address: "128 City Road, London, EC1V 2NX",
      country: "United Kingdom",
      phone: "+44 1784 640216",
      email: "info@devopstrioglobal.com",
      mapUrl: "https://www.google.com/maps/place/Devopstrio+Ltd/@51.5272749,-0.0913978,646m/data=!3m2!1e3!4b1!4m6!3m5!1s0x48761de53ed821b3:0x76b8b1beb8ae8846!8m2!3d51.5272749!4d-0.0888229!16s%2Fg%2F11xl88t9lx",
      isHeadquarters: true,
    },
    {
      city: "London",
      role: "Support & Field Office",
      address: "167-169 Great Portland Street, 5th Floor, London, W1W 5PF",
      country: "United Kingdom",
      phone: "+44 1784 640216",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=167-169+Great+Portland+Street,+London,+W1W+5PF",
    },
    {
      city: "Tennessee",
      role: "Americas Operations",
      address: "522 Aventura Dr, Mt Juliet, Tennessee 37122",
      country: "United States",
      phone: "+1 615 555 0198",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=522+Aventura+Dr,+Mt+Juliet,+Tennessee+37122+United+States",
    },
    {
      city: "Bengaluru",
      role: "Corporate Cloud Center",
      address: "Embassy Golf Links Business Park, Bengaluru, Karnataka 560071",
      country: "India",
      phone: "+91 80 4000 0192",
      mapUrl: "https://maps.app.goo.gl/vdAe8XAb242GweER9",
    },
    {
      city: "Chennai",
      role: "Global 24/7 Operations Center",
      address: "Ground Floor, Primus Building, Door No. SP-7A, Guindy Industrial Estate, SIDCO, Chennai 600032",
      country: "India",
      phone: "+91 44 4000 0192",
      mapUrl: "https://maps.app.goo.gl/uP4V5qLsmbW2qJpC9",
    },
    {
      city: "Thoothukudi",
      role: "R&D and Delivery Hub",
      address: "Harbor View Tech Park, Express Highway, Thoothukudi, Tamil Nadu 628001",
      country: "India",
      phone: "+91 461 2940062",
      mapUrl: "https://maps.app.goo.gl/3fC2H9k5R1xZ4hQy7",
    },
  ] as OfficeLocation[],
};
