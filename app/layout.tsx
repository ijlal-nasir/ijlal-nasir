import "@fontsource-variable/martian-mono/standard.css";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { themeScript } from "@/components/theme";

const title = "Ijlal Nasir: tech lead by day, founder by night";
const description = "Senior full-stack engineer and tech lead in Islamabad. Maker of Postpane, Liftpane and Fluffaboo, and open to select product work.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ijlal.dev"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Ijlal Nasir", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#0a0a0a" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ijlal Nasir",
  jobTitle: "Senior Full-Stack Engineer and Tech Lead",
  description,
  url: "https://ijlal.dev",
  image: "https://ijlal.dev/ijlal.webp",
  email: "mailto:contact@ijlal.dev",
  homeLocation: { "@type": "City", name: "Islamabad" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Hertfordshire" },
  sameAs: ["https://www.linkedin.com/in/ijlalnasir/", "https://github.com/ijlal-nasir"],
  owns: ["https://www.postpane.com", "https://www.liftpane.com", "https://stablesystem.co/fluffaboo"].map((url, i) => ({
    "@type": "Product",
    name: ["Postpane", "Liftpane", "Fluffaboo"][i],
    url,
  })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
