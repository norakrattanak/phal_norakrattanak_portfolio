export interface ExperienceRole {
  role: string;
  organization: string;
  period: string;
  track: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: "Marketing" | "AI" | "Management";
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    role: "Senior Marketing Officer & Senior Video Producer",
    organization: "Borey Mekong Land",
    period: "2025 – Present",
    track: "Marketing Strategy · Real Estate · Production",
    highlights: [
      "Conceptualized and spearheaded the inaugural Bun Phum Mekong Land KNY festival spanning all three residential developments.",
      "Lead end-to-end video content production for property launches, events, and digital marketing campaigns.",
      "Manage concept development, pre-production scheduling, talent coordination, and cross-functional marketing execution.",
    ],
  },
  {
    role: "Founder & Regional Campaign Lead",
    organization: "Visit Kratié (visitkratie.info)",
    period: "2024 – Present",
    track: "Founder · Tourism · Social Impact",
    highlights: [
      "Founded a youth-led bilingual tourism platform and lead a 10+ member creative and tech team promoting northeastern Cambodia.",
      "Partnered with the Ministry of Tourism on the 10th River Festival digital campaign (42 assets, 2.85M+ views, 300K+ attendees).",
      "Earned formal Ministerial Recognition from H.E. Huot Hak, Minister of Tourism, in February 2026.",
    ],
  },
  {
    role: "Content Creator – Media Team Lead",
    organization: "Cambodia Bonding Concert by Cambodia Beer",
    period: "2024 – 2025",
    track: "Team Leadership · Live Social Coverage",
    highlights: [
      "Led an on-the-ground creative crew delivering real-time social coverage across major concert dates.",
      "Managed the rapid-response pipeline for edited photo albums, event highlights, vertical reels, and copywriting.",
    ],
  },
  {
    role: "Videographer, Editor & Assistant Director",
    organization: "KiloTRAVEL",
    period: "2024 – 2025",
    track: "Production · Tourism · Creative Direction",
    highlights: [
      "Developed travel & cultural video concepts and directed pre-production logistics across Siem Reap, Kampot, and Tbong Khmum.",
      "Coordinated on-set operations, talent, and field administration alongside hands-on camera and drone work.",
    ],
  },
  {
    role: "Social Media Advisor",
    organization: "Svay Rieng Cup",
    period: "2022 – 2024",
    track: "Advisory · Sports Media · Training",
    highlights: [
      "Advised and trained the tournament media crew on camera operations and live match livestreaming.",
      "Structured social media management workflows and tournament content planning.",
    ],
  },
  {
    role: "Social Media / Content Manager",
    organization: "ASEAN Center for Digital Education",
    period: "2021 – 2023",
    track: "Content Management · Education",
    highlights: [
      "Led and produced multimedia content spanning educational video and poster design.",
      "Managed official social channels and daily community moderation.",
    ],
  },
  {
    role: "Media Official",
    organization: "Preah Khan Reach Svay Rieng FC",
    period: "2021 – 2023",
    track: "Sports Journalism · Photography · Social",
    highlights: [
      "Covered matchdays and club initiatives with photography, graphic design, and real-time social storytelling.",
      "Managed club social channels and supporter community moderation.",
    ],
  },
];

export const MINISTERIAL_RECOGNITION = {
  title: "Ministerial Recognition",
  honorer: "H.E. Huot Hak, Minister of Tourism of Cambodia",
  event: "2025–2026 Ministry of Tourism Annual Review & Direction Conference",
  date: "February 2026 · Phnom Penh",
  summary:
    "Formally commended by H.E. Huot Hak, Minister of Tourism, for initiating and scaling the Visit Kratié (ទស្សនាខេត្តក្រចេះ) youth platform and contributing to national domestic and ecotourism promotion in front of 2,000+ delegates and diplomatic missions.",
  photoId: "ministerial-award-portrait",
  secondaryPhotoId: "ministerial-hall-wide",
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Digital Marketing Specialization",
    issuer: "University of Illinois Urbana-Champaign",
    category: "Marketing",
  },
  {
    title: "Generative AI for Digital Marketing Specialization",
    issuer: "IBM – SkillUp",
    category: "AI",
  },
  {
    title: "Google AI Essentials",
    issuer: "Google",
    category: "AI",
  },
  {
    title: "Google Digital Marketing & E-commerce",
    issuer: "Google",
    category: "Marketing",
  },
  {
    title: "Social Media Management",
    issuer: "Meta (Facebook)",
    category: "Marketing",
  },
  {
    title: "Principles of Management",
    issuer: "Johns Hopkins University",
    category: "Management",
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor's Degree — Human Resource Management",
    school: "University of Management and Economics (UME)",
    period: "2025 – Present",
  },
  {
    degree: "High School Diploma (Baccalaureate)",
    school: "Sela Veti Keat Chhun High School",
    period: "2016 – 2019",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Marketing, Events & AI",
    items: [
      "Digital Marketing Strategy",
      "Campaign Planning & Execution",
      "Event Ideation & Organization",
      "Social Media Management",
      "Generative AI Workflows",
      "Copywriting & Analytics",
    ],
  },
  {
    title: "Production Leadership",
    items: [
      "Pre-Production Planning",
      "Team Leadership & Training",
      "On-Set & Talent Coordination",
      "Rapid-Response Live Coverage",
      "Stakeholder Coordination",
    ],
  },
  {
    title: "Camera, Drone & Post",
    items: [
      "Camera Operation",
      "Drone Piloting (Aerial)",
      "Event & Sports Photography",
      "Video Editing & Reels",
      "Photo Grading & Graphic Design",
      "Livestreaming",
    ],
  },
];

export const LANGUAGES = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Proficient" },
];
