import Image from "next/image";

import AnimatedContent from "@/components/sub/animated-content";
import { NptelFlipCard } from "@/components/sub/nptel-flip-card";
import GlassCard from "@/components/ui/glass-card";
import { CERTIFICATIONS, EDUCATION } from "@/constants";

export const Education = () => {
  return (
    <section
      id="education"
      className="scroll-mt-20 flex flex-col items-center justify-center py-20 px-6 md:px-10 z-[20]"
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
            Academic Background
          </span>
          <h2 className="text-[34px] md:text-[40px] font-semibold text-white mt-2">
            Education{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              &amp; Certifications
            </span>
          </h2>
        </AnimatedContent>

        <AnimatedContent
          distance={80}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-stretch"
        >
          {EDUCATION.map((edu) => (
            <GlassCard
              key={edu.degree}
              eyebrow={edu.period}
              title={edu.degree}
              subtitle={edu.cgpa}
              icon={
                <Image
                  src="/icons/book.png"
                  alt="Education"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              }
              footerLeft={
                <span className="text-xs text-zinc-400">{edu.details}</span>
              }
            >
              <div className="space-y-1.5 text-sm text-zinc-300">
                <p className="font-medium text-white">{edu.institute}</p>
                <p className="text-xs text-zinc-400">
                  University: {edu.university}
                </p>
              </div>
            </GlassCard>
          ))}

          {CERTIFICATIONS.map((cert) => (
            <NptelFlipCard
              key={cert.title}
              title={cert.title}
              issuer={cert.issuer}
              period={cert.period}
              badge={cert.badge}
              rollNo={cert.rollNo}
              breakdown={cert.breakdown}
              details={cert.details}
              certificateImage={cert.certificateImage}
            />
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
};
