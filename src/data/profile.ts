export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface HatItem {
  role: string;
  tagline: string;
  imageId: string;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Phal Norakrattanak",
  shortName: "Rattanak",
  khmerName: "ផល នរៈរតនៈ",
  headlineRole: "Senior Marketing Officer & Campaign Strategist",
  secondaryRole: "Multimedia Producer · Event Organizer · Drone Pilot",
  currentOrg: "Borey Mekong Land",
  location: "Phnom Penh, Cambodia",
  availability: "Available for strategic collaborations & select productions across Cambodia",
  heroLead:
    "Translating creative visual execution into measurable business growth—bridging digital strategy, live event activations, AI workflows, and hands-on camera & drone production.",
  aboutIntro:
    "My journey from multimedia producer to strategic marketer was forged in fast-paced, high-stakes environments that demand leadership, adaptability, and data-driven decisions.",
  aboutParagraphs: [
    "Currently serving as Senior Marketing Officer and Senior Video Producer at Borey Mekong Land, I pair corporate campaign strategy and event ideation with hands-on execution across camera operation, drone piloting, and post-production.",
    "Beyond corporate real estate, I founded Visit Kratié (ទស្សនាខេត្តក្រចេះ)—a youth-led bilingual tourism platform and 10+ member creative team whose regional campaigns earned formal Ministerial Recognition from H.E. Huot Hak, Minister of Tourism.",
    "Backed by six digital marketing, management, and Generative AI credentials from Google, Meta, IBM, UIUC, and Johns Hopkins, I continuously evolve my craft to turn compelling visual stories into real-world impact.",
  ],
  philosophy:
    "\"A jack of all trades is a master of none, but oftentimes better than a master of one.\"",
  portraitId: "hero-cutout-nak",
  awardPhotoId: "ministerial-award-portrait",
  heroMediaIds: {
    primary: "mekong-land-twilight",
    secondary: "drive-morodok-stadium",
    tertiary: "drive-smile-angkor",
  },
  stats: [
    {
      value: "4.5M+",
      label: "Organic Social Views",
      sublabel: "98.6% non-follower reach",
    },
    {
      value: "2.85M",
      label: "River Festival Views",
      sublabel: "42 campaign assets shipped",
    },
    {
      value: "300K+",
      label: "Live Event Attendance",
      sublabel: "10th River Festival, Kratié",
    },
    {
      value: "14+",
      label: "Provinces Covered",
      sublabel: "Cambodia & Southern Laos",
    },
  ] as StatItem[],
  analyticsHighlight: {
    label: "Verified Social Growth Snapshot",
    period: "Campaign Peak Window",
    metrics: [
      { label: "Total Views", value: "4.5M", delta: "+6.7K%" },
      { label: "Unique Viewers", value: "1,226,520", delta: "+3.4K%" },
      { label: "Non-Follower Reach", value: "98.6%", delta: "+13.3%" },
      { label: "Profile Visits", value: "46.9K", delta: "+5.6K%" },
    ],
  },
  capabilities: [
    {
      index: "01",
      title: "Campaign Coordination, Events & AI Marketing",
      summary:
        "Architect and execute public campaigns and corporate brand activations from proposal to ground operations—blending marketing fundamentals with modern Generative AI workflows.",
      highlights: [
        "Concept pitching & event ideation (Bun Phum Mekong Land)",
        "Corporate real estate & regional tourism campaign execution",
        "Generative AI workflows for copy, research & creative velocity",
      ],
    },
    {
      index: "02",
      title: "Strategic Social Media & Team Management",
      summary:
        "Lead multidisciplinary creative teams in high-pressure live environments, turning real-time event coverage into sustained organic reach and community momentum.",
      highlights: [
        "Real-time concert & festival content pipelines",
        "Content calendars, community moderation & growth analytics",
        "Team coaching on camera ops, livestreaming & social strategy",
      ],
    },
    {
      index: "03",
      title: "End-to-End Media Production & Creative Direction",
      summary:
        "Own the full production lifecycle as a hands-on execution superpower—from concept and pre-production logistics to aerial cinematography and final editorial delivery.",
      highlights: [
        "Pre-production planning, scheduling & talent coordination",
        "Camera operation, photography & licensed-style drone piloting",
        "Fast-turnaround editing, short-form reels & graphic direction",
      ],
    },
  ] as CapabilityPillar[],
  fiveHats: [
    {
      role: "Digital Marketer",
      tagline: "Data-driven regional & real estate campaigns",
      imageId: "ministerial-award-portrait",
    },
    {
      role: "Team Lead",
      tagline: "Directing live creative & media crews",
      imageId: "hat-team-lead",
    },
    {
      role: "Event Organizer",
      tagline: "Conceptualizing community festivals & activations",
      imageId: "hat-event-organizer",
    },
    {
      role: "Drone Pilot",
      tagline: "Aerial storytelling across 14+ provinces",
      imageId: "hat-drone-pilot",
    },
    {
      role: "Cameraman",
      tagline: "Hands-on cinema & high-speed sports capture",
      imageId: "hat-cameraman",
    },
  ] as HatItem[],
  contact: {
    email: "norakrattanakphal@gmail.com",
    phoneDisplay: "+855 88 71 22 152",
    phoneHref: "tel:+855887122152",
    telegramHref: "https://t.me/+855887122152",
    visitKratieUrl: "https://visitkratie.info",
    visitKratieLabel: "visitkratie.info",
  },
} as const;
