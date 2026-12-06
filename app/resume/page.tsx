"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowLeft, Download, Printer } from "lucide-react";

import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  TRAC_PROJECT,
} from "@/constants";

export default function ResumePage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("download") === "1") {
      const link = document.createElement("a");
      link.href = "/Thiruselvam_M_Resume.pdf";
      link.download = "Thiruselvam_M_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 print:pt-0 print:pb-0 print:px-0 relative z-[20]">
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-3">
          <a
            href="/Thiruselvam_M_Resume.pdf"
            download="Thiruselvam_M_Resume.pdf"
            className="inline-flex items-center gap-2 py-2 px-4 rounded-lg button-primary text-sm font-medium text-white cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 py-2 px-4 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium text-zinc-200 cursor-pointer transition"
          >
            <Printer className="h-4 w-4" />
            Print
          </button>
        </div>
      </div>

      <article className="max-w-4xl mx-auto rounded-2xl border border-white/15 bg-white text-zinc-900 p-8 md:p-10 shadow-2xl print:shadow-none print:border-none print:rounded-none print:p-0 print:text-[10.5px] print:leading-snug">
        <header className="border-b border-zinc-300 pb-3 mb-3.5 text-center print:pb-2 print:mb-2.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 uppercase print:text-2xl">
            {PROFILE.name}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-zinc-700 mt-0.5">
            {PROFILE.role} • {PROFILE.location}
          </p>
          <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-0.5 text-[11px] text-zinc-700 mt-1.5">
            <span>{PROFILE.phone}</span>
            <span>|</span>
            <a href={`mailto:${PROFILE.email}`} className="underline">
              {PROFILE.email}
            </a>
            <span>|</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="underline"
            >
              github.com/Thiru-Selvam-06
            </a>
            <span>|</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="underline"
            >
              linkedin.com/in/thiru-selvam-081017342
            </a>
          </div>
        </header>

        <section className="mb-3.5 print:mb-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
            Professional Summary
          </h2>
          <p className="text-xs print:text-[10.5px] text-zinc-800 leading-relaxed print:leading-snug">
            {PROFILE.summary}
          </p>
        </section>

        <section className="mb-3.5 print:mb-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
            Technical Skills
          </h2>
          <div className="space-y-0.5 text-xs print:text-[10.5px] text-zinc-800">
            {SKILL_CATEGORIES.map((group) => (
              <p key={group.category}>
                <span className="font-semibold text-zinc-950">
                  {group.category}:
                </span>{" "}
                {group.items.map((item) => item.name).join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mb-3.5 print:mb-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
            Professional Experience
          </h2>
          {EXPERIENCE.map((exp) => (
            <div key={exp.company}>
              <div className="flex items-baseline justify-between gap-4 text-xs print:text-[10.5px] font-semibold text-zinc-950">
                <span>
                  {exp.role} — {exp.company} ({exp.location})
                </span>
                <span className="shrink-0">{exp.period}</span>
              </div>
              <ul className="list-disc pl-5 mt-1 space-y-0.5 text-xs print:text-[10.5px] text-zinc-800">
                {exp.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mb-3.5 print:mb-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
            Projects
          </h2>
          <div className="space-y-2 print:space-y-1.5">
            <div>
              <div className="flex items-baseline justify-between gap-4 text-xs print:text-[10.5px] font-semibold text-zinc-950">
                <span>{TRAC_PROJECT.title}</span>
                <span className="shrink-0">
                  Kotlin, Jetpack Compose, Firebase
                </span>
              </div>
              <p className="text-xs print:text-[10.5px] text-zinc-800 mt-0.5">
                {TRAC_PROJECT.intro}
              </p>
            </div>

            {PROJECTS.map((project) => (
              <div key={project.title}>
                <div className="flex items-baseline justify-between gap-4 text-xs print:text-[10.5px] font-semibold text-zinc-950">
                  <span>{project.title}</span>
                  <span className="shrink-0">{project.period}</span>
                </div>
                <p className="text-[11px] print:text-[10px] italic text-zinc-700">
                  {project.stack.join(", ")}
                </p>
                <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-xs print:text-[10.5px] text-zinc-800">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-3.5 print:mb-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
            Education &amp; Certifications
          </h2>
          <div className="space-y-1 text-xs print:text-[10.5px] text-zinc-800">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex items-baseline justify-between gap-4"
              >
                <div>
                  <span className="font-semibold text-zinc-950">
                    {edu.degree}
                  </span>{" "}
                  — {edu.cgpa} | {edu.institute} ({edu.university})
                </div>
                <span className="font-medium shrink-0">{edu.period}</span>
              </div>
            ))}
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="flex items-baseline justify-between gap-4"
              >
                <div>
                  <span className="font-semibold text-zinc-950">
                    {cert.title}
                  </span>{" "}
                  — {cert.issuer} ({cert.details})
                </div>
                <span className="font-medium shrink-0">{cert.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 border-b border-zinc-300 pb-0.5 mb-1.5">
            Achievements
          </h2>
          <ul className="list-disc pl-5 space-y-0.5 text-xs print:text-[10.5px] text-zinc-800">
            {ACHIEVEMENTS.map((item) => (
              <li key={item.title}>
                <span className="font-semibold text-zinc-950">
                  {item.title}:
                </span>{" "}
                {item.detail}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
