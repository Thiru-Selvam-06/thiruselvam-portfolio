import type { Metadata } from "next";

export const siteConfig: Metadata = {
  metadataBase: new URL("https://thiruselvam-portfolio.vercel.app"),
  title: {
    default: "THIRUSELVAM M | Full Stack Developer",
    template: "%s | THIRUSELVAM M",
  },
  description:
    "MCA student and Full Stack Developer specializing in Core Java client-server systems, Kotlin & Jetpack Compose Android apps, and AI-powered web tools with MySQL, Firebase, and modern LLM workflows.",
  keywords: [
    "Full Stack Developer",
    "Java Developer",
    "Kotlin Developer",
    "Android Developer",
    "Jetpack Compose",
    "React Developer",
    "Next.js Developer",
    "AI Developer",
    "LLM",
    "Firebase",
    "MySQL",
    "Core Java",
    "Client-Server Systems",
    "Web Development",
    "Mobile Development",
    "Chennai Developer",
    "MCA Student",
    "portfolio",
    "typescript",
    "javascript",
    "tailwindcss",
  ] as Array<string>,
  authors: [
    {
      name: "THIRUSELVAM M",
      url: "https://github.com/Thiru-Selvam-06",
    },
  ],
  creator: "THIRUSELVAM M",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thiruselvam-portfolio.vercel.app",
    title: "THIRUSELVAM M | Full Stack Developer",
    description:
      "MCA student and Full Stack Developer specializing in Core Java client-server systems, Kotlin & Jetpack Compose Android apps, and AI-powered web tools.",
    siteName: "THIRUSELVAM M Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "THIRUSELVAM M - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "THIRUSELVAM M | Full Stack Developer",
    description:
      "MCA student and Full Stack Developer specializing in Core Java client-server systems, Kotlin & Jetpack Compose Android apps, and AI-powered web tools.",
    images: ["/og-image.png"],
    creator: "@thiruselvam",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
} as const;
