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

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  alternateName: PROFILE.khmerName,
  jobTitle: PROFILE.headlineRole,
  description: PROFILE.heroLead,
  email: `mailto:${PROFILE.contact.email}`,
  telephone: PROFILE.contact.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Phnom Penh",
    addressCountry: "KH",
  },
  worksFor: {
    "@type": "Organization",
    name: PROFILE.currentOrg,
  },
  founder: {
    "@type": "Organization",
    name: "Visit Kratié",
    url: PROFILE.contact.visitKratieUrl,
  },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <LayoutChrome>{children}</LayoutChrome>
      </body>
    </html>
  );
}
