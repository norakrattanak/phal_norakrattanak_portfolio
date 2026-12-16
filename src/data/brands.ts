export interface BrandEntry {
  name: string;
  khmer?: string;
  sector: string;
  href?: string;
}

export interface BrandGroup {
  id: "direct" | "indirect" | "side-projects";
  label: string;
  description: string;
  items: BrandEntry[];
}

export const BRAND_GROUPS: BrandGroup[] = [
  {
    id: "direct",
    label: "Direct Partnerships",
    description: "Organizations and brands worked with directly across marketing, events, and media production.",
    items: [
      { name: "Ministry of Tourism", khmer: "ក្រសួងទេសចរណ៍", sector: "Government · Tourism" },
      { name: "Borey Mekong Land", khmer: "បុរី មេគង្គលែន", sector: "Real Estate" },
      { name: "ABA Bank", sector: "Banking · SEA Games" },
      { name: "Cambodia Beer", sector: "Beverage · Live Concerts" },
      { name: "Preah Khan Reach Svay Rieng FC", sector: "Professional Football" },
      { name: "FUN Entertainment", sector: "Events & Production" },
      { name: "KiloTRAVEL", sector: "Travel Media" },
      { name: "Svay Rieng Cup", sector: "Sports Tournament" },
      { name: "Branch Center", khmer: "មជ្ឈមណ្ឌលកែលម្អ", sector: "Education & Community" },
      { name: "ASEAN Center for Digital Education", sector: "Digital Education" },
    ],
  },
  {
    id: "indirect",
    label: "Agency & Project Collaborations",
    description: "Campaigns and productions delivered through agency partnerships and cross-brand collaborations.",
    items: [
      { name: "Ganzberg", sector: "Beverage · Events" },
      { name: "Tube Coffee", sector: "F&B Brand" },
      { name: "Khmer Enterprise", khmer: "សហគ្រិនខ្មែរ", sector: "Entrepreneurship" },
      { name: "Bon Phum", khmer: "បុណ្យភូមិ", sector: "Cultural Festival" },
      { name: "Siem Reap Tourism Dept.", khmer: "មន្ទីរទេសចរណ៍សៀមរាប", sector: "Regional Tourism" },
      { name: "Ministry of Environment", khmer: "ក្រសួងបរិស្ថាន", sector: "Public Initiative" },
    ],
  },
  {
    id: "side-projects",
    label: "Founder & Youth Initiatives",
    description: "Community-driven digital platforms and media networks built alongside corporate work.",
    items: [
      {
        name: "Visit Kratié",
        khmer: "ទស្សនាខេត្តក្រចេះ",
        sector: "Founder · 10+ Youth Team",
        href: "https://visitkratie.info",
      },
      {
        name: "The Enknow",
        sector: "Youth Science & Tech Media",
      },
      {
        name: "Hiraeth",
        sector: "Creative & Media Collective",
      },
    ],
  },
];
