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
    role: "Content Manager & Graphic Designer",
    organization: "The Enknow",
    period: "2024 – Present",
    track: "Editorial · Content Strategy · Design",
    highlights: [
      "Head content management for The Enknow, a Khmer tech & digital-lifestyle media page — planning, editing, and publishing articles and posts.",
      "Design the page’s graphics and visual identity across articles and social posts.",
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
    role: "Official Photo Producer — SEA Games 2023 Ceremonies",
    organization: "ABA Bank",
    period: "2023",
    track: "Event Photography · Sponsor Coverage",
    highlights: [
      "Produced official ceremony photography for ABA Bank during the 32nd SEA Games hosted in Cambodia.",
      "Delivered fast-turnaround, brand-ready imagery for sponsor channels from Morodok Techo National Stadium.",
    ],
  },
  {
    role: "Social Media / Content Manager",
    organization: "ASEAN Center for Digital Education (CDDE)",
    period: "2021 – 2023",
    track: "Content Management · Education · Events",
    highlights: [
      "Led and produced multimedia content spanning educational video and poster design; managed official social channels and daily moderation.",
      "Headed the organizing & promotion team for the national short-video contest “Digital Education in Cambodia” (2023).",
      "Organizing & promotion team for the “Science, Technology & Digital Education” showcase (2023) and the inauguration of the ASEAN Center for Digital Education (2022).",
      "Technical lead for a published children’s art anthology on digital education, science, and ASEAN cooperation (2022).",
    ],
  },
  {
    role: "Photo & Video Producer",
    organization: "Cambodian Jet Ski Federation",
    period: "2022",
    track: "Sports Production · National Events",
    highlights: [
      "Produced photo and video coverage of the federation’s national jet-ski sporting event.",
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
  {
    role: "Graphic Designer",
    organization: "Cambodia Green Will",
    period: "2021",
    track: "Design · Environmental Advocacy",
    highlights: [
      "Designed visuals and social graphics for Cambodia Green Will’s environmental campaigns.",
    ],
  },
  {
    role: "Digital Marketing Officer & Photographer",
    organization: "Kirirom Institute of Technology (KIT)",
    period: "2020 – 2022",
    track: "Digital Marketing · Photography · Education",
    highlights: [
      "Handled digital marketing and photography for the institute while studying there — covering campus life, events, and social content.",
    ],
  },
];

export interface EngagementItem {
  year: string;
  title: string;
  role: string;
}

/** Project-based organizing, volunteering and leadership engagements. */
export const ENGAGEMENTS: EngagementItem[] = [
  {
    year: "2023",
    title: "Angkor Sangkranta Parade — “Dreams & Hope”",
    role: "Organizing & Promotion Team",
  },
  {
    year: "2023",
    title: "“Digital Education in Cambodia” Short-Video Contest",
    role: "Head of Organizing & Promotion",
  },
  {
    year: "2022",
    title: "Inauguration of the ASEAN Center for Digital Education",
    role: "Organizing & Promotion Team",
  },
  {
    year: "2022",
    title: "University Experience Talk — Bos Khnor High School",
    role: "Youth Volunteer Speaker",
  },
  {
    year: "2019",
    title: "Khmer New Year Festival — Sela Veti Keat Chhun High School",
    role: "Program Manager",
  },
];

export interface TrainingItem {
  year: string;
  title: string;
  provider: string;
}

/** Short courses, bootcamps and internships. */
export const TRAINING: TrainingItem[] = [
  { year: "2022", title: "Sports Photography Masterclass", provider: "Sony Cambodia · Kim Sovanna" },
  { year: "2022", title: "“Photography First” Internship", provider: "Fujifilm" },
  { year: "2022", title: "Problem Solving (Basic & Intermediate)", provider: "HackerRank" },
  { year: "2021", title: "Sports Journalism — SEA Games Preparation", provider: "SEA Games 2023 Media Preparation" },
  { year: "2021", title: "Python (Basic & Intermediate)", provider: "HackerRank" },
  { year: "2021", title: "10-Week Business Incubation Program", provider: "Techo Startup Center" },
  { year: "2020", title: "Website Building Course", provider: "ASEAN Foundation" },
  { year: "2020", title: "Angkor 500 Business Training Program", provider: "Angkor 500" },
  { year: "2020", title: "Digital Marketing Course", provider: "WACA Japan" },
];

export const MINISTERIAL_RECOGNITION = {
  title: "Ministerial Recognition",
  honorer: "H.E. Huot Hak, Minister of Tourism of Cambodia",
  event: "2025–2026 Ministry of Tourism Annual Review & Direction Conference",
  date: "February 2026 · Phnom Penh",
  summary:
    "Formally commended by H.E. Huot Hak, Minister of Tourism, for initiating and scaling the Visit Kratié (ទស្សនាខេត្តក្រចេះ) youth platform and contributing to national domestic and ecotourism promotion in front of 2,000+ delegates and diplomatic missions.",
  photoId: "ministerial-award-portrait",
  secondaryPhotoId: "ministerial-award-handover",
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

export interface ToolItem {
  name: string;
  role: string;
}

export interface ToolGroup {
  id: "ai" | "creative" | "marketing";
  title: string;
  subtitle: string;
  items: ToolItem[];
}

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: "ai",
    title: "AI & Automation",
    subtitle: "Research, strategy, visual ideation & AI-accelerated workflows",
    items: [
      { name: "Gemini", role: "Strategy & Multimodal" },
      { name: "ChatGPT", role: "Copy & Ideation" },
      { name: "Claude", role: "Research & Writing" },
      { name: "NotebookLM", role: "Briefs & Synthesis" },
      { name: "Midjourney", role: "Visual Concepts" },
      { name: "Kling / Runway", role: "AI Video" },
      { name: "Higgsfield AI", role: "AI Cinema & Video" },
      { name: "Antigravity", role: "AI Web & Workflows" },
    ],
  },
  {
    id: "creative",
    title: "Video, 3D, Photo & Design",
    subtitle: "Post-production, 3D archviz, color grading & aerial flight ops",
    items: [
      { name: "DaVinci Resolve", role: "Color & Edit" },
      { name: "Adobe Premiere Pro", role: "Video Editing" },
      { name: "After Effects", role: "Motion Graphics" },
      { name: "Lightroom", role: "Photo Grading" },
      { name: "Photoshop", role: "Retouching" },
      { name: "CapCut", role: "Short-Form Reels" },
      { name: "Canva", role: "Campaign Design" },
      { name: "Twinmotion", role: "3D ArchViz & Renders" },
      { name: "Blender", role: "3D Modeling & VFX" },
      { name: "DJI Fly", role: "Aerial Drone Ops" },
    ],
  },
  {
    id: "marketing",
    title: "Marketing, Ops & Web",
    subtitle: "Paid campaigns, analytics, project boards & web publishing",
    items: [
      { name: "Meta Business Suite", role: "Social & Ads" },
      { name: "TikTok Ads Manager", role: "Paid Short-Form" },
      { name: "Google Ads", role: "Search & Display" },
      { name: "Google Analytics", role: "Performance" },
      { name: "Google Search Console", role: "SEO & Indexing" },
      { name: "Trello", role: "Campaign Boards" },
      { name: "Notion", role: "Docs & Planning" },
      { name: "Google Workspace", role: "Team Ops" },
      { name: "Next.js / Tailwind", role: "Web Publishing" },
    ],
  },
];

export const LANGUAGES = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Proficient" },
];
