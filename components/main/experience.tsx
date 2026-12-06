"use client";

import Image from "next/image";
import { useState } from "react";
import { Award, Briefcase, ExternalLink } from "lucide-react";

import AnimatedContent from "@/components/sub/animated-content";
import { CertificateModal } from "@/components/sub/certificate-modal";
import GlassCard from "@/components/ui/glass-card";
import { ACHIEVEMENTS, EXPERIENCE } from "@/constants";

export const Experience = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<{
    title: string;
    imageSrc: string;
  } | null>(null);

  const internship = EXPERIENCE[0];

  return (
    <section
      id="experience"
      className="scroll-mt-20 relative flex flex-col items-center justify-center w-full py-20 px-6 md:px-10 z-[20]"
    >
      <div className="w-full max-w-6xl flex flex-col items-center">
        <AnimatedContent
          distance={80}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Track Record
          </span>
          <h2 className="text-[34px] md:text-[40px] font-semibold text-white mt-2">
            Experience{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              &amp; Achievements
            </span>
          </h2>
        </AnimatedContent>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-stretch">
          {/* Professional Experience GlassCard */}
          <AnimatedContent
            distance={80}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            threshold={0.1}
            className="lg:col-span-7 h-full"
          >
            <GlassCard
              eyebrow={`${internship.period} • ${internship.location}`}
              title={internship.role}
              subtitle={internship.company}
              icon={<Briefcase className="h-5 w-5" />}
              footerLeft={
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-300">
                  <Award className="h-3.5 w-3.5 text-white" />
                  1-Month Verified Certificate
                </span>
              }
              actionLabel="View certificate"
              onAction={() =>
                setSelectedCertificate({
                  title: internship.certificateTitle,
                  imageSrc: internship.certificateImage,
                })
              }
            >
              <ul className="space-y-2 text-sm text-zinc-300 list-disc pl-5 leading-relaxed">
                {internship.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              {internship.certificateImage && (
                <div className="mt-2 rounded-2xl border border-white/15 bg-black/40 p-3 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCertificate({
                        title: internship.certificateTitle,
                        imageSrc: internship.certificateImage,
                      })
                    }
                    className="w-20 h-24 shrink-0 overflow-hidden rounded-xl border border-white/20 hover:border-white transition cursor-pointer bg-white"
                    aria-label="Preview Internship Completion Certificate"
                  >
                    <Image
                      src={internship.certificateImage}
                      alt={internship.certificateTitle}
                      width={900}
                      height={1180}
                      style={{ height: "100%", width: "100%" }}
                      className="object-cover object-top"
                    />
                  </button>
                  <div className="flex items-start gap-2.5">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center p-1">
                      <Image
                        src="/icons/certificate.png"
                        alt="Completion Certificate"
                        width={26}
                        height={26}
                        className="object-contain"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-white">
                        Internship Completion Certificate
                      </p>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        Ara Property Street Pvt Ltd • Signed by Deepak Kumar,
                        Director
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </GlassCard>
          </AnimatedContent>

          {/* Achievements GlassCard */}
          <AnimatedContent
            distance={80}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            delay={0.08}
            threshold={0.1}
            className="lg:col-span-5 h-full"
          >
            <GlassCard
              eyebrow="Competitions"
              title="Achievements"
              subtitle="Intercollegiate Technical Fests"
              icon={
                <Image
                  src="/icons/trophy.png"
                  alt="Achievements"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              }
            >
              <div className="space-y-3.5">
                {ACHIEVEMENTS.map((achievement) => (
                  <div
                    key={achievement.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-white">
                        {achievement.title}
                      </h4>
                      <span className="text-[11px] font-medium text-zinc-200 px-2.5 py-0.5 rounded-full bg-white/10">
                        {achievement.tag}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                      {achievement.detail}
                    </p>
                    {achievement.link && (
                      <a
                        href={achievement.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white transition pt-1"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        View LinkedIn Post
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </AnimatedContent>
        </div>
      </div>

      <CertificateModal
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        title={selectedCertificate?.title ?? ""}
        imageSrc={selectedCertificate?.imageSrc ?? ""}
      />
    </section>
  );
};
