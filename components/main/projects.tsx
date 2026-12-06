"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, FolderGit2 } from "lucide-react";

import AnimatedContent from "@/components/sub/animated-content";
import CardSwap, { Card } from "@/components/sub/card-swap";
import {
  ProjectModal,
  type ProjectModalData,
} from "@/components/sub/project-modal";
import GlassCard from "@/components/ui/glass-card";
import { PROJECTS, TRAC_PROJECT } from "@/constants";

type ShowcaseProject = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  tags: readonly string[];
  modalData: ProjectModalData;
};

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "trac",
    title: TRAC_PROJECT.title,
    subtitle: TRAC_PROJECT.subtitle,
    summary:
      "Production-oriented Android app for field operations, credit/due tracking, balance sheets, diesel & expense reporting, and live Firebase sync.",
    image: TRAC_PROJECT.image,
    tags: ["Kotlin", "Jetpack Compose", "Firebase", "Android UI"],
    modalData: { kind: "trac", repoUrl: TRAC_PROJECT.repoUrl },
  },
  ...PROJECTS.map((project, idx) => ({
    id: `project-${idx}`,
    title: project.title,
    subtitle: project.period,
    summary: project.description,
    image: project.image,
    tags: project.stack,
    modalData: {
      kind: "standard" as const,
      title: project.title,
      period: project.period,
      stack: project.stack,
      highlights: project.highlights,
      image: project.image,
      link: project.link,
      linkLabel: project.linkLabel,
    },
  })),
];

export const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] =
    useState<ProjectModalData | null>(null);

  const activeProject = SHOWCASE_PROJECTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SHOWCASE_PROJECTS.length) % SHOWCASE_PROJECTS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 flex flex-col items-center justify-center py-20 px-6 md:px-10 z-[20]"
    >
      <div className="w-full max-w-6xl">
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
            Selected Work
          </span>
          <h2 className="text-[36px] md:text-[40px] font-semibold text-white mt-2">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Projects
            </span>
          </h2>
          <p className="text-sm text-zinc-400 mt-2">
            Drag, click, or cycle the stack to inspect each build.
          </p>
        </AnimatedContent>

        <AnimatedContent
          distance={80}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Active Project GlassCard */}
            <div className="lg:col-span-5">
              <GlassCard
                eyebrow={`0${activeIndex + 1} / 0${SHOWCASE_PROJECTS.length} • ${activeProject.subtitle}`}
                title={activeProject.title}
                icon={
                  <Image
                    src="/icons/rubiks.png"
                    alt="Projects"
                    width={42}
                    height={42}
                    className="h-full w-full rounded-full object-cover"
                  />
                }
                actionLabel="View more"
                onAction={() => setSelectedProject(activeProject.modalData)}
                footerLeft={
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project"
                      className="grid h-8 w-8 place-content-center rounded-full bg-white text-zinc-950 hover:bg-zinc-200 transition cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project"
                      className="grid h-8 w-8 place-content-center rounded-full bg-white text-zinc-950 hover:bg-zinc-200 transition cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                }
              >
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {activeProject.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-zinc-200 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {SHOWCASE_PROJECTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-[11px] px-2.5 py-1 rounded-full border transition cursor-pointer tabular-nums ${
                        idx === activeIndex
                          ? "border-white bg-white text-zinc-950 font-semibold"
                          : "border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10"
                      }`}
                    >
                      0{idx + 1} •{" "}
                      {idx === 0
                        ? "TRAC"
                        : idx === 1
                        ? "Multiplayer Game"
                        : "FIRE Prompts"}
                    </button>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Interactive CardSwap Stack */}
            <div className="lg:col-span-7 flex items-center justify-center pt-8 pb-4 overflow-x-clip sm:overflow-visible">
              <CardSwap
                width={460}
                height={340}
                delay={4500}
                cardDistance={54}
                verticalDistance={46}
                depth={85}
                skewAmount={6}
                visibleCards={3}
                cardRadius={26}
                speed={1}
                bounce={0.35}
                parallax={0.5}
                hoverSpread={0.12}
                dim={0.5}
                autoplay
                pauseOnHover
                draggable
                activeIndex={activeIndex}
                onActiveChange={setActiveIndex}
              >
                {SHOWCASE_PROJECTS.map((item, idx) => (
                  <Card
                    key={item.id}
                    className="flex flex-col justify-between rounded-[26px] border border-white/15 bg-gradient-to-br from-zinc-900 via-[#080418] to-black"
                  >
                    <div className="relative w-full h-[190px] border-b border-white/10 shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 460px"
                        className="object-cover"
                      />
                      <span className="absolute top-3 left-3 z-10 inline-flex items-center justify-center tabular-nums text-[11px] font-bold text-zinc-950 px-2.5 py-0.5 rounded-full bg-white shadow">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="p-4 flex flex-col justify-between flex-1 bg-gradient-to-b from-white/[0.04] to-transparent">
                      <div>
                        <p className="text-[11px] font-medium text-zinc-400 truncate mb-1">
                          {item.subtitle}
                        </p>
                        <h4 className="text-base font-bold text-white line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-zinc-300 mt-1 line-clamp-2">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 truncate">
                          <FolderGit2 className="h-3.5 w-3.5 shrink-0" />
                          {item.tags.slice(0, 2).join(" • ")}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(item.modalData);
                          }}
                          className="text-xs font-bold text-white hover:text-zinc-300 shrink-0 cursor-pointer"
                        >
                          View more →
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        </AnimatedContent>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
