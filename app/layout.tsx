import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { siteConfig } from "@/config";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#030014",
};

export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "THIRUSELVAM M",
    jobTitle: "Full Stack Developer",
    description:
      "MCA student and Full Stack Developer specializing in Core Java client-server systems, Kotlin & Jetpack Compose Android apps, and AI-powered web tools with MySQL, Firebase, and modern LLM workflows.",
    url: "https://thiruselvam-portfolio.vercel.app",
    email: "thiruselvam400@gmail.com",
    telephone: "+918939889471",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "India",
    },
    sameAs: [
      "https://github.com/Thiru-Selvam-06",
      "https://www.linkedin.com/in/thiru-selvam-081017342/",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "MCA Program",
    },
    knowsAbout: [
      "Full Stack Development",
      "Core Java",
      "Kotlin",
      "Jetpack Compose",
      "Android Development",
      "React",
      "Next.js",
      "MySQL",
      "Firebase",
      "AI Development",
      "LLM Workflows",
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={cn(
          "bg-[#030014] overflow-y-scroll overflow-x-hidden",
          inter.className
        )}
      >
        <StarsCanvas />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
