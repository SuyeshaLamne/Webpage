import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import AmbientBackdrop from "@/components/night-valley/AmbientBackdrop";
import FilmGrain from "@/components/night-valley/FilmGrain";
import { profile } from "@/lib/data";

const siteUrl = "https://suyeshalamne.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — AI Engineer · BI Engineer · Data Engineer`,
  description: profile.tagline,
  keywords: [
    "Suyesha Lamne",
    "AI Engineer",
    "Data Engineer",
    "BI Engineer",
    "Power BI",
    "Snowflake",
    "Azure AI Foundry",
    "Data Analytics Portfolio",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    title: `${profile.name} — AI Engineer · BI Engineer · Data Engineer`,
    description: profile.tagline,
    url: siteUrl,
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI Engineer · BI Engineer · Data Engineer`,
    description: profile.tagline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "AI Engineer",
    email: profile.email,
    url: siteUrl,
    sameAs: [profile.linkedin, profile.github],
  };

  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AmbientBackdrop />
          {children}
          <FilmGrain />
        </ThemeProvider>
      </body>
    </html>
  );
}
