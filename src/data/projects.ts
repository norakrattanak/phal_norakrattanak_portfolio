export type ProjectTrack =
  | "Marketing & Strategy"
  | "Events & Activations"
  | "Media & Drone";

export interface CaseStudy {
  slug: string;
  title: string;
  khmerTitle?: string;
  partner: string;
  role: string;
  date: string;
  tracks: ProjectTrack[];
  headlineMetric: string;
  metrics: { value: string; label: string }[];
  summary: string;
  challenge: string;
  execution: string;
  impact: string;
  coverId: string;
  galleryIds: string[];
  liveUrl?: string;
  liveLabel?: string;
  featuredOnHome: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "sea-games-2023-aba-bank",
    title: "32nd SEA Games 2023 ft. ABA Bank",
    khmerTitle: "ស៊ីហ្គេមលើកទី៣២",
    partner: "ABA Bank (Official Agency Partner)",
    role: "On-Site Digital Media Lead & Photographer",
    date: "May 2023",
    tracks: ["Marketing & Strategy", "Media & Drone"],
    headlineMetric: "~3,000 Photos/Day · Real-Time Sponsorship Coverage",
    metrics: [
      { value: "~3,000", label: "Frames Shot Daily" },
      { value: "Live", label: "Same-Hour Turnaround" },
      { value: "Tier-1", label: "Premier Bank Sponsor" },
    ],
    summary:
      "Spearheaded real-time on-site digital media execution as the official agency partner for ABA Bank during Cambodia's historic 32nd SEA Games, celebrating national athletes and amplifying premier sponsorship visibility.",
    challenge:
      "Deliver stadium-grade sports photography and instant social stories across simultaneous venues so ABA Bank's channels led the national conversation in real time.",
    execution:
      "Operated a rapid-capture Sony A1 workflow across Morodok Techo National Stadium, Olympic Stadium, and indoor arenas—shooting up to 3,000 frames per day and feeding curated athlete moments directly into live social publishing.",
    impact:
      "Elevated ABA Bank's sponsorship presence throughout the historic Games with high-engagement albums celebrating Cambodian athletes and national pride.",
    coverId: "drive-seagame-9",
    galleryIds: [
      "drive-seagame-9",
      "seagames-bokator-leap-aba",
      "seagames-volleyball-aba",
      "seagames-kunkhmer-flag",
      "seagames-podium-aba",
      "drive-seagame-6",
      "drive-morodok-stadium",
    ],
    featuredOnHome: true,
  },
  {
    slug: "bun-phum-mekong-land",
    title: "Bun Phum Mekong Land — 1st Edition KNY Event",
    khmerTitle: "បុណ្យភូមិ មេគង្គលែន",
    partner: "Borey Mekong Land",
    role: "Conceptualizer, Senior Marketing Officer & Producer",
    date: "April 2026",
    tracks: ["Marketing & Strategy", "Events & Activations"],
    headlineMetric: "1st Annual KNY Festival · 3 Borey Projects",
    metrics: [
      { value: "1st", label: "Inaugural Edition" },
      { value: "3", label: "Mekong Land Projects" },
      { value: "100%", label: "Concept to Delivery" },
    ],
    summary:
      "Conceptualized, pitched, and spearheaded Borey Mekong Land's inaugural Khmer New Year community festival at Golden Avenue—uniting residents across all three developments through cultural immersion and local commerce.",
    challenge:
      "Create a signature community-first Khmer New Year activation that strengthened homeowner pride, welcomed prospective families, and showcased Borey Mekong Land's lifestyle beyond standard real estate ads.",
    execution:
      "Proposed and designed the end-to-end Bun Phum Mekong Land experience: a curated \"Made in Cambodia\" pop-up market, children's play zone, active traditional Khmer games, twilight architectural branding, and a signature Trot Dance procession touring all three Mekong Land projects.",
    impact:
      "Drove massive homeowner turnout, warm community feedback, and rich social media coverage—establishing Bun Phum Mekong Land as a flagship annual community tradition.",
    coverId: "bun-phum-entrance-arch",
    galleryIds: [
      "bun-phum-entrance-arch",
      "bun-phum-coconut-dance",
      "bun-phum-community-crowd",
      "bun-phum-artisan-market",
      "bun-phum-trot-dance",
      "mekong-land-twilight",
    ],
    featuredOnHome: true,
  },
  {
    slug: "visit-kratie-river-festival",
    title: "Visit Kratié & 10th River Festival Campaign",
    khmerTitle: "ទស្សនាខេត្តក្រចេះ · បុណ្យទន្លេលើកទី១០",
    partner: "Ministry of Tourism & Visit Kratié",
    role: "Founder & Regional Campaign Lead",
    date: "2024 – March 2026",
    tracks: ["Marketing & Strategy", "Events & Activations", "Media & Drone"],
    headlineMetric: "2,851,349 Views · 300K+ Attendees",
    metrics: [
      { value: "2.85M", label: "Campaign Views" },
      { value: "42", label: "Assets Shipped" },
      { value: "300K+", label: "Live Attendees" },
      { value: "10+", label: "Youth Team Members" },
    ],
    summary:
      "Founded a youth-led bilingual tourism platform (visitkratie.info) and partnered closely with the Ministry of Tourism to execute the 10th River Festival digital campaign—driving 2.85M views and earning formal Ministerial Recognition.",
    challenge:
      "Kratié Province held rich ecotourism and cultural potential—from Irrawaddy dolphins to Mekong riverfront heritage—yet lacked structured bilingual digital storytelling to attract domestic and international visitors.",
    execution:
      "Built Visit Kratié from a grassroots side project into a 10+ member youth creative team (writers, photographers, designers, editors, and web developer) and launched visitkratie.info. For the 10th River Festival, coordinated and produced 42 high-impact assets: 19 interactive posters, 15 photo albums, and 8 promotional videos.",
    impact:
      "Surpassed the original 2M-view target to reach 2,851,349 digital views, supporting record-breaking attendance of 300,000+ festivalgoers. Formally commended by H.E. Huot Hak, Minister of Tourism, at the 2025–2026 Ministry of Tourism Annual Conference.",
    coverId: "kratie-riverfront-twilight-aerial",
    galleryIds: [
      "kratie-river-festival-fireworks-2026",
      "kratie-riverfront-twilight-aerial",
      "river-festival-concert-crowd",
      "kratie-stupa-topdown",
      "ministerial-award-handover",
      "ministerial-hall-wide",
    ],
    liveUrl: "https://visitkratie.info",
    liveLabel: "Visit visitkratie.info",
    featuredOnHome: true,
  },
  {
    slug: "cambodia-bonding-concert-festivals",
    title: "Cambodia Bonding Concert & National Festivals",
    khmerTitle: "ប្រគំតន្ត្រី និងព្រឹត្តិការណ៍ជាតិ",
    partner: "Cambodia Beer · FUN Entertainment",
    role: "Content Creator – Media Team Lead",
    date: "2024 – 2026",
    tracks: ["Events & Activations", "Marketing & Strategy"],
    headlineMetric: "Real-Time Live Pipeline · National-Scale Crowds",
    metrics: [
      { value: "Live", label: "Real-Time Reels & Albums" },
      { value: "Multi-City", label: "National Tour & Riverfront" },
      { value: "Team Lead", label: "Crew Direction & Copy" },
    ],
    summary:
      "Led rapid-response creative teams capturing real-time social coverage for Cambodia Beer's Bonding Concert alongside flagship national spectacles including Celebrating Cambodia 2025 and Nokor Sangkran.",
    challenge:
      "Concert and festival energy fades within hours—brands need edited highlights, photo albums, vertical reels, and sharp copy live on social feeds while the crowd is still cheering.",
    execution:
      "Built and led an agile on-the-ground media team handling live capture, instant photo selection, fast-turnaround reels, aerial crowd framing, and brand-aligned copywriting.",
    impact:
      "Captured massive real-time social engagement and amplified brand presence across Cambodia's highest-visibility live entertainment stages.",
    coverId: "drive-hanuman-night",
    galleryIds: [
      "drive-hanuman-night",
      "drive-truefest-5",
      "drive-celebrating-17",
      "drive-celebrating-20",
      "celebrating-cambodia-bts-crew",
      "drive-bun-phumm",
    ],
    featuredOnHome: true,
  },
  {
    slug: "svay-rieng-cup-final",
    title: "Final Svay Rieng Cup — 7th Edition Grand Final",
    khmerTitle: "វគ្គផ្តាច់ព្រ័ត្រ ពានរង្វាន់ខេត្តស្វាយរៀង លើកទី៧",
    partner: "Svay Rieng Cup · UYFC Svay Rieng",
    role: "Media Team Lead & Event Organizer",
    date: "Oct 2025 – 2026",
    tracks: ["Events & Activations", "Media & Drone"],
    headlineMetric: "7th Edition Grand Final · Full Stadium Production & Crew Training",
    metrics: [
      { value: "7th", label: "Edition Grand Final" },
      { value: "Full Crew", label: "Camera · Live · Drone" },
      { value: "Stadium", label: "Svay Rieng Floodlights" },
    ],
    summary:
      "Served as Media Team Lead and Event Organizer for the 7th Svay Rieng Cup Grand Final at Svay Rieng Stadium—leading pitchside coverage, night stadium aerials, event operations, and hands-on crew coaching.",
    challenge:
      "Deliver professional tournament-final production quality across live broadcast, pitchside photography, and rapid social media updates while coaching local provincial youth volunteers in real matchday pressure.",
    execution:
      "Coordinated full-pitch photo/video coverage, twilight and night aerial drone framing of Svay Rieng Stadium, pre-match hype visuals, and on-the-ground workflow training for the Svay Rieng Cup media team.",
    impact:
      "Elevated the visual standard of Svay Rieng Province's flagship football cup and empowered a capable local youth media crew ready for future editions.",
    coverId: "svay-rieng-cup-7th-final",
    galleryIds: [
      "svay-rieng-cup-7th-final",
      "svay-rieng-stadium-night-aerial",
      "svay-rieng-stadium-pitch-night",
      "svay-rieng-stadium-day-aerial",
      "drive-svayrieng-stadium",
    ],
    featuredOnHome: true,
  },
  {
    slug: "kilotravel-tourism-campaigns",
    title: "KiloTRAVEL & Siem Reap Cultural Campaigns",
    khmerTitle: "យុទ្ធនាការទេសចរណ៍ និងវប្បធម៌",
    partner: "KiloTRAVEL · Siem Reap Tourism Dept.",
    role: "Videographer, Editor & Assistant Director",
    date: "2024 – 2025",
    tracks: ["Media & Drone", "Marketing & Strategy"],
    headlineMetric: "Angkor Equinox · Sangkran Magic · 14+ Provinces",
    metrics: [
      { value: "360°", label: "Pre-Prod to Final Edit" },
      { value: "Multi-Role", label: "AD · Cam · Drone" },
      { value: "Regional", label: "Siem Reap · Kampot · TBK" },
    ],
    summary:
      "Developed concepts, managed pre-production logistics, and shot multi-province cultural & tourism campaigns—including Angkor Equinox, Sangkran Magic, Kampot eco-travel, and the Tbong Khmum fish-catching festival.",
    challenge:
      "Coordinate complex multi-location shoots under unpredictable weather, festival crowds, and tight ministry/tourism timelines without sacrificing cinematic craft.",
    execution:
      "Combined Assistant Director scheduling and talent coordination with hands-on camera operation and drone piloting across Angkor Wat, Angkor Sangkranta, Kampot's Mlech valley, and rural Tbong Khmum.",
    impact:
      "Produced signature cultural visuals and destination stories that strengthened partnerships with the Siem Reap Provincial Tourism Department and national travel audiences.",
    coverId: "drive-smile-angkor",
    galleryIds: [
      "drive-smile-angkor",
      "drive-angkor-sangkran-14",
      "angkor-hanuman-sunset",
      "drive-smile-7",
      "drive-khmer-dance",
      "tbong-khmum-fish-festival",
      "bts-camera-rig",
    ],
    featuredOnHome: false,
  },
  {
    slug: "oneprovince-onefly-sports-media",
    title: "OneProvince OneFly & Cambodian Football Media",
    khmerTitle: "ដ្រូនទេសភាព និងកីឡាបាល់ទាត់",
    partner: "Personal Aerial Series · PKR Svay Rieng FC · Svay Rieng Cup",
    role: "Drone Pilot · Media Official · Social Media Advisor",
    date: "2021 – 2026",
    tracks: ["Media & Drone", "Events & Activations"],
    headlineMetric: "14+ Provinces Aerialized · Club & Cup Media Leadership",
    metrics: [
      { value: "14+", label: "Provinces Aerialized" },
      { value: "2021–24", label: "Club & Cup Media" },
      { value: "Trained", label: "Livestream & Cam Crew" },
    ],
    summary:
      "Pairs an ongoing multi-province aerial photography series (OneProvince OneFly) with three years building football media systems, matchday photography, and livestream training for Preah Khan Reach Svay Rieng FC and Svay Rieng Cup.",
    challenge:
      "Showcase Cambodia's architectural, coastal, and provincial beauty from elevated perspectives while simultaneously professionalizing provincial sports coverage and crew capability.",
    execution:
      "Captured high-altitude twilight, sunrise, and top-down aerials across Sihanoukville, Siem Reap, Kratié, Battambang, Svay Rieng, and industrial sites; advised and trained the Svay Rieng Cup media team on camera operations, livestreaming, and content planning.",
    impact:
      "Established a recognizable aerial signature across Cambodia while leaving behind trained provincial media crews and cohesive sports club branding.",
    coverId: "drive-svayrieng-stadium",
    galleryIds: [
      "drive-svayrieng-stadium",
      "drive-song-saa",
      "drive-pkr-squad",
      "drive-pkr-jersey",
      "drive-aff-2022",
      "drive-koh-kong",
    ],
    featuredOnHome: false,
  },
];
