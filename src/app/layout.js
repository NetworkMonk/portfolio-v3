import { GoogleTagManager } from "@next/third-parties/google";
import { Gabarito } from "next/font/google";
import { ConsentForm } from "@/components/cookie-consent/ConsentForm";
import { siteUrl } from "@/config/site";
import "./globals.css";

const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
  variable: "--font-gabarito",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "James Plant | Game developer in Essex, UK",
  description:
    "I make games. Play Orbital Warfare, artillery in orbit where gravity bends every shot, The Last Blossom, a text adventure, and DRIVE, my CV as a driving game.",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "James Plant",
    locale: "en_GB",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={gabarito.variable}>
      <body>
        {children}
        <ConsentForm />
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      </body>
    </html>
  );
}
