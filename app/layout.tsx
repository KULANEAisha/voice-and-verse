import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Youth Empowerment & Mentorship`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "youth empowerment",
    "mentorship",
    "life skills",
    "Kenya",
    "school outreach",
    "emotional intelligence",
    "high school to university transition",
  ],
  openGraph: {
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: "/logo.png", width: 640, height: 640, alt: `${SITE.name} logo` }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f4d54",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
<div className="top"><div className="wrap"><a href="mailto:Youth.voiceorganization0@gmail.com?subject=Volunteer%20mentor">Become a mentor</a><a className="s" href="https://docs.google.com/forms/d/e/1FAIpQLSfh5RB91YfxMFjkmaJcjn9_lYlyLsWVGPjqZ2upmihXBPSaQw/viewform" target="_blank" rel="noopener">Take the survey</a><a className="d" href="mailto:Youth.voiceorganization0@gmail.com?subject=Supporting%20Youth%20Voice">Donate</a></div></div>
<Header />
<main>{children}</main>
<footer id="contact"><div className="wrap">
<div><b>Youth Voice</b><small>Know yourself, own your voice</small></div>
<div><a href="mailto:Youth.voiceorganization0@gmail.com">Youth.voiceorganization0@gmail.com</a><br /><small>© 2026 Youth Voice. Youth empowerment.</small></div>
</div></footer>
<a className="dtab" href="mailto:Youth.voiceorganization0@gmail.com?subject=Supporting%20Youth%20Voice">Donate</a>
</body>
    </html>
  );
}