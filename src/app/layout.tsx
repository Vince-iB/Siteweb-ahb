import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import {version as siteVersion} from "../../package.json";
import { Footer } from "@/components/layout/Footer";
import {PageTrail} from "@/components/layout/PageTrail";
import {Suspense} from "react";
import {connection} from "next/server";
import {PageViewTracker} from "@/components/site/PageViewTracker";
import {StatsTracker} from "@/components/site/StatsTracker";
import {ExperienceTracker} from "@/components/site/ExperienceTracker";
import "./globals.css";
import "./loading.css";
import {refreshScript} from "@/lib/refreshPosition";
import {getHorde} from "@/lib/horde";
import "./supporters/horde.css";
import "./refonte-111.css";
import "./premium.css";
import "./navigation-clan.css";
import "./galerie.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-subtitle",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

import {getPhotoDisplay,getSiteShell,siteUrl} from "@/lib/site";
import {paces} from "@/lib/photoDisplay";
import type {CSSProperties,ReactNode} from "react";
const SITE_URL = siteUrl();
const SITE_DESCRIPTION =
  "Avignon Handball, club de handball du Vaucluse : équipes seniors (Nationale 3, Excellence Région), AH'KADÉMIE, loisirs et actualités du club. La Force d'un Clan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Avignon Handball — Club de handball à Avignon",
    template: "%s | Avignon Handball",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "handball Avignon",
    "club handball Vaucluse",
    "Avignon Handball",
    "Nationale 3 handball",
    "AH'KADÉMIE",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Avignon Handball",
    title: "Avignon Handball — La Force d'un Clan",
    description: SITE_DESCRIPTION,
    images: [{ url: "/images/logo-club.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avignon Handball — La Force d'un Clan",
    description: SITE_DESCRIPTION,
    images: ["/images/logo-club.png"],
  },
  robots: { index: true, follow: true },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: "Avignon Handball",
  sport: "Handball",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-club.png`,
  sameAs: [
    "https://www.instagram.com/avignonhandballofficiel",
    "https://www.instagram.com/nationale3_avignonhandball",
  ],
};

export default async function RootLayout({ children }: {children:ReactNode}) {await connection();const [data,horde,photos]=await Promise.all([getSiteShell(),getHorde(),getPhotoDisplay()]);const valid=(s?:string)=>s&&/^#[0-9a-f]{6}$/i.test(s)?s:undefined;const theme={"--color-club-blue":valid(data.settings.primary),"--color-club-yellow":valid(data.settings.accent)} as CSSProperties;
  return (
    <html
      lang="fr"
      style={{"--pace":paces[photos.speed]} as CSSProperties}
      className={`${bebasNeue.variable} ${barlowCondensed.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: refreshScript }} />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
      </head>
      <body style={theme} className="min-h-full flex flex-col" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-club-yellow focus:px-5 focus:py-2.5 focus:font-subtitle focus:text-sm focus:font-semibold focus:uppercase focus:tracking-wide focus:text-club-blue-darkest"
        >
          Aller au contenu
        </a>
        <Header navigation={data.navigation} logo={data.settings.logo} configured={data.settings.menuConfigured} hordeMenu={horde.hero?.show_menu?horde.hero.title:''}/>
        {!data.available&&<p role="status" className="bg-club-blue text-white text-center px-4 py-3 text-sm">Les données du club sont temporairement indisponibles.</p>}
        {children}
        <Suspense fallback={null}><PageViewTracker/><StatsTracker/><ExperienceTracker/></Suspense>
        <Suspense fallback={null}><PageTrail navigation={data.navigation} configured={data.settings.menuConfigured} hordeMenu={horde.hero?.show_menu?horde.hero.title:''}/></Suspense><Footer trial={process.env.VERCEL_ENV!=='production'} slogan={data.settings.slogan} footer={data.settings.footer} version={siteVersion} hordeMenu={horde.hero?.show_menu?horde.hero.title:undefined} navigation={data.navigation} configured={data.settings.menuConfigured}/>
      </body>
    </html>
  );
}
