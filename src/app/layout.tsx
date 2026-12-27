import type { Metadata } from "next";
import {
  Cairo,
  IBM_Plex_Sans_Arabic,
  Unbounded,
  Roboto,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { ViewportFrame } from "@/components/ViewportFrame";
import { FloatingUtilities } from "@/components/FloatingUtilities";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Power Gym | صالات القوة الرياضية",
    template: "%s | Power Gym",
  },
  description:
    "Power Gym — 10 branches across Saudi Arabia's Eastern Province (Dammam, Al Khobar, Qatif, and Al-Ahsa). World-class gym equipment, pool, hot & cold jacuzzi, steam room, CrossFit, and group classes open 24 hours.",
  icons: {
    icon: [
      {
        url: "/images/powergym/favicon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    shortcut: "/images/powergym/favicon.png",
    apple: "/images/powergym/apple-icon.png",
  },
  openGraph: {
    siteName: "Power Gym | صالات القوة الرياضية",
    title: "Power Gym | صالات القوة الرياضية",
    description:
      "Power Gym — 10 branches across Dammam, Al Khobar, Qatif, and Al-Ahsa. Modern equipment, swimming pool, jacuzzi, steam room, CrossFit, and certified coaches.",
    images: ["/images/powergym/logo-yellow.png"],
  },
};

const LANG_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('powergym_lang');var l=(s==='ar'||s==='en')?s:'en';var h=document.documentElement;h.lang=l;h.dir=(l==='ar'?'rtl':'ltr');if(l==='ar'){h.setAttribute('data-lang-pending','1');setTimeout(function(){h.removeAttribute('data-lang-pending');},400);}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${cairo.variable} ${ibmArabic.variable} ${unbounded.variable} ${roboto.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_INIT_SCRIPT }} />
      </head>
      <body>
        <LanguageProvider>
          <ViewportFrame />
          <FloatingUtilities />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
