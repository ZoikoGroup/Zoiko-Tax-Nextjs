export type NavLink = {
  label: string;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: string;
  width: number;
  height: number;
};

export type Office = {
  title: string;
  lines: string[];
  phone?: string;
};

export type TrustNote = {
  title: string;
  body: string;
  icon: string;
  iconSize: number;
};

/** Footer labels that have a built page; anything not listed links to "#". */
const PAGE_HREFS: Record<string, string> = {
  "Platform Overview": "/platform-overview",
  "Tax Determination": "/determination",
  "Exemptions & Certificates": "/exemptions-certificates",
  "Regulatory Obligations": "/regulatory-obligations",
  "Compliance & Filing": "/compliance-filing",
  "Remittance Orchestration": "/remittance-orchestration",
  "E-Invoicing & CTC": "/e-invoicing-ctc",
  Reconciliation: "/reconciliation",
  "Shadow Assurance": "/shadow-assurance",
  "Migration & Onboarding": "/migration-onboarding",
  "Intelligence Fabric": "/intelligence-fabric",
  "Evidence & Auditability": "/evidence-auditability",
  "Billing & BSS": "/billing-bss",
  "API Changelog": "/api-changelog",
  "API Reference": "/api-reference",
  "Developer Overview": "/developer-overview",
  "Developer Portal": "/developers-portal",
  "Data & Enterprise": "/data-enterprise-systems",
  "SDKs & Libraries": "/sdks",
  "Coverage Overview": "/coverage-overview",
  "Country & Regulatory Packs": "/country-regulatorypacks",
  "Status & Releases": "/status-and-releases",
  Production: "/coverage-production",
  "Coverage — Production": "/coverage-production",
  MVNOs: "/mvno",
  "MVNEs & MVNAs": "/mvne-mvna",
  "Voice, VoIP & SIP": "/voice-voip-sip",
  "UCaaS & CPaaS": "/ucaas-ccaas-cpaas",
  "UCaaS & CCaaS": "/ucaas-ccaas-cpaas",
  "Broadband & Fixed Wireless": "/broadband-fixed-wireless",
  "IoT & Satellite": "/iot-m2m-satellite",
  "Technology Leaders": "/technology-leaders",
  "Revenue Assurance": "/revenue-assurance",
  "CFO & Finance": "/cfo-finance",
  "Integration Guides": "/integration-guides",
  "Tax Engines": "/existing-tax-engines",
  "OEM & Partners": "/oem-embedded",
  "Privacy & Data Protection": "/privacy-data-protection",
  "AI Governance": "/ai-governance",
  Accessibility: "/accessibility",
  FAQ: "/resources-faq",
  Glossary: "/glossary",
  "Guides & Reports": "/guides-reports",
  "Regulatory Change": "/regulatory-change",
  "Telecom Tax Insights": "/telecom-tax-insights",
  "Insights & Blog": "/telecom-tax-insights",
  "Social Media": "/social-media",
  Careers: "/careers",
  Events: "/events",
  "Regulatory Compliance": "/regulatory-compliance",
  Certifications: "/certifications",
  "Industry Standards": "/industry-standards",
  "Customer Support": "/customer-support",
  "Dashboard & Analytics": "/assurance&intelligence-dashboard&analytics",
  "United States": "/coverage-united-states",
  "United Kingdom": "/united-kingdom-coverage",
  "European Union": "/european-union",
  Documentation: "/documentation",
  "System Status": "/system-status",
  "Community Forum": "/community-forum",
  "General Contact": "/contact",
  "Sales Inquiry": "/sales-inquiry",
  Newsroom: "/newsroom",
  Newsletter: "/newsletter",
};


const links = (...labels: string[]): NavLink[] =>
  labels.map((label) => ({ label, href: PAGE_HREFS[label] ?? "#" }));


export const footerColumns: FooterColumn[] = [
  {
    title: "Platform",
    links: links(
      "Platform Overview",
      "Tax Determination",
      "Exemptions & Certificates",
      "Regulatory Obligations",
      "Compliance & Filing",
      "Remittance Orchestration",
      "E-Invoicing & CTC",
      "Reconciliation",
    ),
  },
  {
    title: "Assurance & Intelligence",
    links: links(
      "Evidence & Replay",
      "Shadow Assurance",
      "Migration & Onboarding",
      "Intelligence Fabric",
      "Dashboard & Analytics",
    ),
  },
  {
    title: "Telecom Solutions",
    links: links(
      "MNOs",
      "MVNOs",
      "MVNEs & MVNAs",
      "Voice, VoIP & SIP",
      "UCaaS & CCaaS",
      "Broadband & Fixed Wireless",
      "IoT & Satellite",
    ),
  },
  {
    title: "Teams",
    links: links(
      "Tax & Regulatory",
      "CFO & Finance",
      "Billing & BSS",
      "Revenue Assurance",
      "Product & Commercial",
      "Technology Leaders",
    ),
  },
  {
    title: "Coverage",
    links: links(
      "Coverage Overview",
      "Country & Regulatory Packs",
      "Status & Releases",
      "United States",
      "European Union",
      "United Kingdom",
    ),
  },
  {
    title: "Developers",
    links: links(
      "Developer Portal",
      "API Reference",
      "SDKs & Libraries",
      "Integration Guides",
      "Sandbox",
      "API Changelog",
    ),
  },
  {
    title: "Integrations",
    links: links(
      "Billing & BSS",
      "ERP & General Ledger",
      "Tax Engines",
      "E-Invoicing Networks",
      "Data & Enterprise",
      "OEM & Partners",
    ),
  },
  {
    title: "Trust & Governance",
    links: links(
      "Trust Center",
      "Security",
      "Privacy & Data Protection",
      "AI Governance",
      "Evidence & Auditability",
      "Certifications",
    ),
  },
  {
    title: "Resources",
    links: links("Insights & Blog", "Regulatory Change", "Guides & Reports", "Glossary", "FAQ"),
  },
  {
    title: "Company",
    links: [
      { label: "About ZoikoTax", href: "/about-us" },
      ...links("Zoiko Group", "Careers", "Newsroom", "Press & Media"),
    ],
  },
  {
    title: "Support & Status",
    links: links("Customer Support", "Documentation", "System Status", "Community Forum"),
  },
  {
    title: "Offices & Contact",
    links: links("Sales Inquiry", "Technical Support", "Partnerships", "General Contact"),
  },
];

export const offices: Office[] = [
  {
    title: "Global Headquarter",
    lines: ["Sacramento, California", "United States, Suite R"],
  },
  {
    title: "European Headquarter",
    lines: ["167–169 Great Portland", "Street 5th Floor London W1W 5PF", "United Kingdom"],
  },
  {
    title: "Pan African Headquarter",
    lines: ["9th Floor 5th Street Sandhurst,", "Sandton Johannesburg, Gauteng", "2196 South Africa"],
  },
  {
    title: "Pan Asian Headquarters",
    lines: [
      "No. 17, 2nd Floor 7th Main Road, II",
      "Stage Hoysala Nagar, Indiranagar",
      "Bengaluru North, Bengaluru",
      "Karnataka 560038, India",
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "#", icon: "/layout/footer-icon-linkedin.svg", width: 24, height: 24 },
  { label: "YouTube", href: "#", icon: "/layout/footer-icon-youtube.svg", width: 25, height: 25 },
  { label: "X", href: "#", icon: "/layout/footer-icon-x.svg", width: 21, height: 21 },
  { label: "Instagram", href: "#", icon: "/layout/footer-icon-instagram.svg", width: 23, height: 23 },
];

export const trustNotes: TrustNote[] = [
  {
    title: "Coverage Truth",
    body: "ZoikoTax is engineered globally but capability is activated through governed country and regulatory packs. Not all services are available everywhere. Current availability is shown in the Coverage portal.",
    icon: "/layout/footer-icon-coverage.svg",
    iconSize: 46,
  },
  {
    title: "Professional Advice",
    body: "ZoikoTax is not a substitute for legal, tax, accounting or regulatory advice. Consult qualified professionals for your specific situation. All determinations are subject to your review and approval.",
    icon: "/layout/footer-icon-advice.svg",
    iconSize: 50,
  },
  {
    title: "AI Authority",
    body: "AI assists with research, extraction and explanation. Automation, fiscal outcomes and decisions are governed by rules, not autonomous AI. Approval and responsibility remain with you.",
    icon: "/layout/footer-icon-ai.svg",
    iconSize: 48,
  },
];

export const legalLinks: NavLink[] = links(
  "Privacy Policy",
  "Terms of Service",
  "Security",
  "Accessibility",
  "Cookie Policy",
  "Sitemap",
);
