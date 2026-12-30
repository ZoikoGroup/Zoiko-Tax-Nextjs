import {
  ArrowLeftRight,
  BookOpen,
  Building2,
  Calculator,
  ChartNoAxesColumnIncreasing,
  Clock,
  CodeXml,
  Cpu,
  Database,
  FlaskConical,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  LifeBuoy,
  MapPin,
  MessageSquareMore,
  Plug,
  RadioTower,
  ReceiptText,
  Scale,
  ShieldCheck,
  Star,
  type LucideIcon,
} from "lucide-react";

export type MenuItem = {
  label: string;
  /** Omitted for pending items, which render as plain text with a badge. */
  href?: string;
  /** The section's landing page, highlighted while nothing else is hovered. */
  featured?: boolean;
};

export type MenuSection = {
  title: string;
  icon: LucideIcon;
  items: MenuItem[];
};

export type NavMenu = {
  label: string;
  sections: MenuSection[];
};

// Items without a built page yet fall back to "#", matching the footer.
const item = (label: string, href = "#"): MenuItem => ({ label, href });
const featured = (label: string, href: string): MenuItem => ({ label, href, featured: true });
const pending = (label: string): MenuItem => ({ label });

/** Main navigation dropdowns. */
export const megaMenus: NavMenu[] = [
  {
    label: "Platform",
    sections: [
      {
        title: "Overview & Operating Models",
        icon: Layers,
        items: [
          featured("Platform Overview", "/platform-overview"),
          item("Operating Models", "/platform-overview#operating-models"),
          item("Migration & Onboarding", "/migration-onboarding"),
        ],
      },
      {
        title: "Determination & Obligations",
        icon: Calculator,
        items: [
          item("Tax Determination", "/determination"),
          item("Exemptions & Certificates", "/exemptions-certificates"),
          item("Regulatory Obligations", "/regulatory-obligations"),
        ],
      },
      {
        title: "Compliance Workflow",
        icon: ArrowLeftRight,
        items: [
          item("Compliance & Filing", "/compliance-filing"),
          item("Remittance Orchestration", "/remittance-orchestration"),
          item("E-Invoicing & CTC", "/e-invoicing-ctc"),
          item("Reconciliation", "/reconciliation"),
        ],
      },
      {
        title: "Assurance & Intelligence",
        icon: ChartNoAxesColumnIncreasing,
        items: [
          item("Evidence & Replay", "/evidence-auditability#replay"),
          item("Shadow Assurance", "/shadow-assurance"),
          item("Intelligence Fabric", "/intelligence-fabric"),
          item("Dashboard & Analytics", "/assurance&intelligence-dashboard&analytics"),
        ],
      },
    ],
  },
  {
    label: "Solutions",
    sections: [
      {
        title: "Telecom Operator Models",
        icon: RadioTower,
        items: [
          item("Mobile Network Operators", "/mobile-network-operators"),
          item("MVNOs", "/mvno"),
          item("MVNEs & MVNAs", "/mvne-mvna"),
          item("Voice, VoIP & SIP", "/voice-voip-sip"),
        ],
      },
      {
        title: "Communications Services",
        icon: MessageSquareMore,
        items: [
          item("UCaaS, CCaaS & CPaaS", "/ucaas-ccaas-cpaas"),
          item("Broadband, ISP & Fixed Wireless", "/broadband-fixed-wireless"),
          item("IoT, M2M & Satellite", "/iot-m2m-satellite"),
        ],
      },
      {
        title: "Finance & Fiscal Teams",
        icon: Landmark,
        items: [
          item("Tax & Regulatory", "/tax-regulatory-compliance"),
          item("CFO & Finance", "/cfo-finance"),
          item("Revenue Assurance", "/revenue-assurance"),
        ],
      },
      {
        title: "Technology & Commercial",
        icon: Cpu,
        items: [
          item("Billing & BSS Engineering", "/billing-bss"),
          item("Product & Commercial"),
          item("Technology Leaders", "/technology-leaders"),
        ],
      },
    ],
  },
  {
    label: "Coverage",
    sections: [
      {
        title: "Coverage Authority",
        icon: Globe,
        items: [
          featured("Coverage Overview", "/coverage-overview"),
          item("Country & Regulatory Packs", "/country-regulatorypacks"),
          item("Status & Releases", "/status-and-releases"),
        ],
      },
      {
        title: "Published Markets",
        icon: MapPin,
        items: [
          item("United States", "/coverage-united-states"),
          item("European Union", "/european-union"),
          item("United Kingdom", "/united-kingdom-coverage"),
        ],
      },
      {
        title: "Conditional Detail",
        icon: Clock,
        items: [
          pending("Approved country pages"),
          pending("Approved subnational jurisdictions"),
          pending("Approved pack release"),
        ],
      },
    ],
  },
  {
    label: "Developers",
    sections: [
      {
        title: "Start & Understand",
        icon: BookOpen,
        items: [
          featured("Developer Portal", "/developers-portal"),
          item("Getting Started", "/developer-overview"),
          item("Authentication & Environments"),
        ],
      },
      {
        title: "Build & Operate",
        icon: CodeXml,
        items: [
          item("API Reference", "/api-reference"),
          item("SDKs & Libraries", "/sdks"),
          item("Webhooks & Events", "/webhooks-events"),
          item("Bulk & Batch", "/bulk-batch"),
        ],
      },
      {
        title: "Implement & Validate",
        icon: FlaskConical,
        items: [
          item("Integration Guides", "/integration-guides"),
          item("Sandbox Guidance", "/sandbox"),
          item("API Changelog", "/api-changelog"),
        ],
      },
    ],
  },
  {
    label: "Integrations",
    sections: [
      {
        title: "Overview & Governance",
        icon: Plug,
        items: [
          // No integrations landing page exists yet.
          featured("Integrations Overview", "#"),
          pending("Verified Connector Details"),
        ],
      },
      {
        title: "Enterprise Operations",
        icon: Building2,
        items: [
          item("Billing & BSS", "/billing-bss"),
          item("ERP & General Ledger", "/erp-general-ledger"),
        ],
      },
      {
        title: "Fiscal Ecosystem",
        icon: ReceiptText,
        items: [
          item("Existing Tax Engines", "/existing-tax-engines"),
          item("E-Invoicing Networks", "/e-invoicing-networks"),
        ],
      },
      {
        title: "Data & Partners",
        icon: Database,
        items: [
          item("Data & Enterprise Systems", "/data-enterprise-systems"),
          item("OEM & Embedded Partners", "/oem-embedded"),
        ],
      },
    ],
  },
  {
    label: "Trust",
    sections: [
      {
        title: "Trust Overview",
        icon: ShieldCheck,
        items: [
          featured("Trust Center", "/trust-center"),
          item("Security", "/trust-center-security"),
          item("Privacy & Data Protection", "/privacy-data-protection"),
        ],
      },
      {
        title: "Governance & Proof",
        icon: Scale,
        items: [
          item("AI Governance", "/ai-governance"),
          item("Evidence & Auditability", "/evidence-auditability"),
          item("Certifications", "/certifications"),
        ],
      },
      {
        title: "Assurance & Resilience",
        icon: LifeBuoy,
        items: [
          item("Accessibility", "/accessibility"),
          item("Data Processing & Residency", "/data-processing-residency"),
          item("Continuity & Resilience"),
          item("Responsible Disclosure", "/responsible-disclosure"),
        ],
      },
    ],
  },
  {
    label: "Resources",
    sections: [
      {
        title: "Learn",
        icon: GraduationCap,
        items: [
          // No resources landing page exists yet.
          featured("Resources Overview", "#"),
          item("Telecom Tax Insights", "/telecom-tax-insights"),
          item("Regulatory Change", "/regulatory-change"),
        ],
      },
      {
        title: "Reference",
        icon: BookOpen,
        items: [
          item("Guides & Reports", "/guides-reports"),
          item("Glossary", "/glossary"),
          item("Frequently Asked Questions", "/resources-faq"),
        ],
      },
      {
        title: "Future Approved Editorial",
        icon: Star,
        items: [pending("Verified Case Studies"), pending("Telecom Tax Topics")],
      },
    ],
  },
];

/** Dropdowns in the slim bar above the main navigation. */
export const utilityMenus: NavMenu[] = [
  {
    label: "Company",
    sections: [
      {
        title: "Company",
        icon: Building2,
        items: [
          item("About ZoikoTax", "/about-us"),
          item("Careers", "/careers"),
          item("Newsroom", "/newsroom"),
          item("Contact", "/contact"),
          item("Sales Inquiry", "/sales-inquiry"),
          pending("Partnerships"),
        ],
      },
    ],
  },
  {
    label: "Support",
    sections: [
      {
        title: "How can we help?",
        icon: LifeBuoy,
        items: [
          item("Customer Support", "/customer-support"),
          item("Documentation", "/documentation"),
          item("Technical Support", "/technical-support"),
          item("Account Access Support"),
        ],
      },
    ],
  },
];
