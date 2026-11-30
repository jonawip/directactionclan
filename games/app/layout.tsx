import type { Metadata } from "next";
import { IM_Fell_Double_Pica, League_Gothic, Spectral } from "next/font/google";
import { Nav } from "@/components/Nav";
import { SessionKeeper } from "@/components/SessionKeeper";
import "./globals.css";

// The same three faces as directaction.monster: old printing type for headings,
// a condensed gothic for labels, a book serif for reading.
const display = IM_Fell_Double_Pica({
  variable: "--ff-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const label = League_Gothic({
  variable: "--ff-label",
  subsets: ["latin"],
  weight: "400",
});

const body = Spectral({
  variable: "--ff-body",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://games.directaction.monster";

const description = "Post a game and find a crew from the Direct Action Discord.";

// Share card: the Kollwitz backdrop with the headline, rendered at 1200x630.
const shareImage = {
  url: "/images/og/direct-action-games.jpg",
  width: 1200,
  height: 630,
  alt: "Direct Action Games. Post a game. Find a crew. Over Käthe Kollwitz's March of the Weavers.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Direct Action Games",
  description,
  icons: {
    icon: "/images/brand/da-logo.svg",
  },
  openGraph: {
    title: "Direct Action Games",
    description,
    url: siteUrl,
    siteName: "Direct Action Games",
    locale: "en_GB",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Direct Action Games",
    description,
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body
        className={`${display.variable} ${label.variable} ${body.variable} font-body`}
        suppressHydrationWarning
      >
        <SessionKeeper />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {/* Ragged edge for torn paper, used by .sheet--bleed. */}
        <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
          <filter id="tear" x="-5%" y="-60%" width="110%" height="220%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035 0.02"
              numOctaves="3"
              seed="11"
              result="n"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
        <div className="site-wrap">
          <Nav />
          <main id="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
