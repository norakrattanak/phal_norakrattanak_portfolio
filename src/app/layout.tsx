import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Kantumruy_Pro,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { LayoutChrome } from "@/components/LayoutChrome";
import { PROFILE } from "@/data/profile";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const khmer = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-khmer",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://phalnorakrattanak.com"),
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/index.md",
    },
  },
  title: {
    default: `${PROFILE.name} (${PROFILE.khmerName}) — ${PROFILE.headlineRole}`,
    template: `%s · ${PROFILE.name}`,
  },
  description:
    "Portfolio of Phal Norakrattanak (ផល នរៈរតនៈ) — Senior Marketing Officer at Borey Mekong Land, Campaign Strategist, Founder of Visit Kratié (visitkratie.info), Event Organizer, and Multimedia & Drone Producer in Phnom Penh, Cambodia.",
  keywords: [
    "Phal Norakrattanak",
    "ផល នរៈរតនៈ",
    "Senior Marketing Officer Cambodia",
    "Borey Mekong Land",
    "Visit Kratie",
    "Campaign Strategist Phnom Penh",
    "Multimedia Producer Cambodia",
    "Drone Pilot Cambodia",
  ],
  openGraph: {
    title: `${PROFILE.name} (${PROFILE.khmerName}) — ${PROFILE.headlineRole}`,
    description: PROFILE.heroLead,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/media/full/mekong-land-twilight.webp",
        width: 1600,
        height: 1199,
        alt: "Phal Norakrattanak Portfolio — Borey Mekong Land Blue Hour Aerial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.headlineRole}`,
    description: PROFILE.heroLead,
    images: ["/media/full/mekong-land-twilight.webp"],
  },
};

const SITE_URL = "https://phalnorakrattanak.com";
const SAME_AS_PROFILES = [
  "https://github.com/norakrattanak",
  PROFILE.contact.visitKratieUrl,
  PROFILE.contact.telegramHref,
];

const STRUCTURED_DATA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PROFILE.name} — Portfolio`,
      alternateName: PROFILE.khmerName,
      description: PROFILE.heroLead,
      inLanguage: ["en", "km"],
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: PROFILE.khmerName,
      url: SITE_URL,
      image: `${SITE_URL}/media/full/mekong-land-twilight.webp`,
      jobTitle: PROFILE.headlineRole,
      description: PROFILE.heroLead,
      email: `mailto:${PROFILE.contact.email}`,
      telephone: PROFILE.contact.phoneDisplay,
      sameAs: SAME_AS_PROFILES,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Phnom Penh",
        addressCountry: "KH",
      },
      worksFor: {
        "@type": "Organization",
        name: PROFILE.currentOrg,
      },
      founder: { "@id": `${SITE_URL}/#organization` },
      award:
        "Ministerial Recognition by H.E. Huot Hak, Minister of Tourism of Cambodia (2026)",
      knowsAbout: [
        "Digital Marketing Strategy",
        "Campaign Coordination",
        "Event Organization",
        "Generative AI for Marketing",
        "Video Production",
        "Drone Cinematography",
        "Social Media Management",
      ],
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: "Phal Norakrattanak Studio & Visit Kratié",
      alternateName: "ទស្សនាខេត្តក្រចេះ · Phal Norakrattanak Creative Practice",
      url: SITE_URL,
      logo: `${SITE_URL}/media/full/mekong-land-twilight.webp`,
      image: `${SITE_URL}/media/full/mekong-land-twilight.webp`,
      description:
        "Independent marketing strategy, live event activation, commercial video production, and aerial drone cinematography practice in Phnom Penh, Cambodia, alongside the Visit Kratié bilingual tourism platform.",
      founder: { "@id": `${SITE_URL}/#person` },
      email: `mailto:${PROFILE.contact.email}`,
      telephone: PROFILE.contact.phoneDisplay,
      sameAs: SAME_AS_PROFILES,
      areaServed: {
        "@type": "Country",
        name: "Cambodia",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Phnom Penh",
        addressCountry: "KH",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "business inquiries",
          email: PROFILE.contact.email,
          telephone: PROFILE.contact.phoneDisplay,
          availableLanguage: ["English", "Khmer"],
        },
      ],
    },
    ...PROFILE.capabilities.map((cap, idx) => ({
      "@type": "Service",
      "@id": `${SITE_URL}/#service-${idx + 1}`,
      name: cap.title,
      description: cap.summary,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "Cambodia",
      },
    })),
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What services does Phal Norakrattanak offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Phal Norakrattanak provides campaign coordination, live event activations, strategic social media growth, Generative AI marketing workflows, commercial video production, photography, and aerial drone cinematography across Cambodia.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Phal Norakrattanak based?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Phal Norakrattanak is based in Phnom Penh, Cambodia, and covers regional campaigns and productions across 14+ Cambodian provinces including Kratié and Siem Reap.",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact Phal Norakrattanak for collaborations or bookings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `You can reach Phal Norakrattanak directly via email at ${PROFILE.contact.email}, by phone or Telegram at ${PROFILE.contact.phoneDisplay}, or through the Contact page at ${SITE_URL}/contact/.`,
          },
        },
      ],
    },
  ],
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('rattanak-theme');
    var theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${jakarta.variable} ${khmer.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA_GRAPH),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <LayoutChrome>{children}</LayoutChrome>
      </body>
    </html>
  );
}
