import Image from "next/image";

import AnimatedContent from "@/components/sub/animated-content";
import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import { SKILL_CATEGORIES, SKILL_HIGHLIGHTS } from "@/constants";

const CATEGORY_THEMES: Record<
  string,
  {
    tag: string;
    gradient: string;
    iconSrc: string;
    bannerSrc: string;
    bannerFitClass: string;
  }
> = {
  "AI, Prompting & Agents": {
    tag: "Intelligent Systems",
    gradient:
      "radial-gradient(circle at 20% 25%, rgba(168,85,247,0.32), transparent 55%), radial-gradient(circle at 80% 70%, rgba(34,211,238,0.22), transparent 55%)",
    iconSrc: "/icons/skill-ai.png",
    bannerSrc: "/banners/nodes-network.jpg",
    bannerFitClass: "object-cover object-right",
  },
  "Languages & Mobile": {
    tag: "Core Languages",
    gradient:
      "radial-gradient(circle at 75% 25%, rgba(56,189,248,0.28), transparent 55%), radial-gradient(circle at 25% 75%, rgba(139,92,246,0.22), transparent 55%)",
    iconSrc: "/icons/skill-mobile.png",
    bannerSrc: "/banners/coffee-code.png",
    bannerFitClass: "object-contain p-1",
  },
  "Java Ecosystem": {
    tag: "Backend & Desktop",
    gradient:
      "radial-gradient(circle at 25% 30%, rgba(192,132,252,0.28), transparent 55%), radial-gradient(circle at 80% 60%, rgba(99,102,241,0.22), transparent 55%)",
    iconSrc: "/icons/skill-java.png",
    bannerSrc: "/banners/system-exit.png",
    bannerFitClass: "object-contain p-1",
  },
  "Web & APIs": {
    tag: "Frontend & REST",
    gradient:
      "radial-gradient(circle at 70% 30%, rgba(34,211,238,0.28), transparent 55%), radial-gradient(circle at 20% 70%, rgba(168,85,247,0.22), transparent 55%)",
    iconSrc: "/icons/skill-web.png",
    bannerSrc: "/banners/hello-html.jpg",
    bannerFitClass: "object-contain p-1",
  },
  "Databases & Tools": {
    tag: "Data & Workflow",
    gradient:
      "radial-gradient(circle at 30% 25%, rgba(99,102,241,0.28), transparent 55%), radial-gradient(circle at 80% 75%, rgba(45,212,191,0.2), transparent 55%)",
    iconSrc: "/icons/skill-db.png",
    bannerSrc: "/banners/css-glitch.jpg",
    bannerFitClass: "object-cover object-center",
  },
  "Core Subjects & Concepts": {
    tag: "CS Foundations",
    gradient:
      "radial-gradient(circle at 75% 30%, rgba(217,70,239,0.26), transparent 55%), radial-gradient(circle at 20% 70%, rgba(112,66,248,0.28), transparent 55%)",
    iconSrc: "/icons/skill-cs.png",
    bannerSrc: "/banners/dino-runner.png",
    bannerFitClass: "object-contain p-1.5",
  },
};

export const Skills = () => {
  return (
    <section
      id="skills"
      className="scroll-mt-20 flex flex-col items-center justify-center gap-6 h-full relative py-20 px-6 md:px-16"
    >
      <AnimatedContent
        distance={80}
        direction="vertical"
        duration={0.8}
        ease="power3.out"
        blur={0}
        stagger={0.08}
        threshold={0.1}
        className="w-full flex flex-col items-center"
      >
        <SkillText />

        <div className="flex items-center gap-6 text-xs text-gray-300 mb-1 z-[10]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            Mastery on Own
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            AI-Assisted
          </span>
          <span className="text-gray-400 hidden sm:inline">
            (Hover any skill to view split)
          </span>
        </div>
      </AnimatedContent>

      <AnimatedContent
        distance={80}
        direction="vertical"
        duration={0.8}
        ease="power3.out"
        blur={0}
        stagger={0.08}
        threshold={0.1}
        className="flex flex-row justify-center flex-wrap gap-4 max-w-6xl z-[10]"
      >
        {SKILL_HIGHLIGHTS.map((skill) => (
          <SkillDataProvider
            key={skill.skill_name}
            src={skill.image}
            name={skill.skill_name}
            ownMastery={skill.ownMastery}
            aiAssisted={skill.aiAssisted}
          />
        ))}
      </AnimatedContent>

      <AnimatedContent
        distance={100}
        direction="vertical"
        duration={0.8}
        ease="power3.out"
        blur={0}
        stagger={0.08}
        threshold={0.1}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-6xl mt-8 z-[10]"
      >
        {SKILL_CATEGORIES.map((group) => {
          const theme = CATEGORY_THEMES[group.category] ?? {
            tag: "Technical Stack",
            gradient:
              "radial-gradient(circle at 30% 30%, rgba(168,85,247,0.3), transparent 55%)",
            iconSrc: "/icons/skill-cs.png",
            bannerSrc: "/banners/nodes-network.jpg",
            bannerFitClass: "object-cover object-center",
          };

          return (
            <div
              key={group.category}
              className="relative rounded-[24px] border border-white/15 bg-gradient-to-b from-[#0D0726] via-[#07031A] to-[#040111] p-3 shadow-2xl hover:border-purple-400/50 transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                {/* Category Art Banner */}
                <div className="relative h-24 w-full rounded-[16px] overflow-hidden border border-white/10 bg-black">
                  <Image
                    src={theme.bannerSrc}
                    alt={`${group.category} banner`}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className={theme.bannerFitClass}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ backgroundImage: theme.gradient }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07031A]/75 via-transparent to-transparent"
                  />
                  <div className="relative z-10 flex justify-end p-2.5">
                    <span className="text-[10px] font-medium tracking-wide text-white/90 rounded-full border border-white/15 bg-black/60 backdrop-blur-sm px-2.5 py-0.5">
                      {theme.tag}
                    </span>
                  </div>
                </div>

                {/* Overlapping Circular Icon Badge */}
                <div className="relative -mt-7 ml-3 z-10 h-12 w-12 overflow-hidden rounded-full border-4 border-[#07031A] bg-[#060417] shadow-lg">
                  <Image
                    src={theme.iconSrc}
                    alt={`${group.category} icon`}
                    width={48}
                    height={48}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Header Row */}
                <div className="px-2 pt-2.5 flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-white leading-snug">
                    {group.category}
                  </h3>
                  <span className="shrink-0 text-[10px] font-medium text-cyan-300 border border-cyan-400/25 bg-cyan-500/10 rounded-full px-2 py-0.5 mt-0.5">
                    {group.items.length} skills
                  </span>
                </div>

                {/* Hairline Divider */}
                <div className="mx-2 my-3 border-t border-white/10" />

                {/* Interactive Skill Pills */}
                <div className="px-2 pb-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <div key={item.name} className="group relative">
                      <span
                        tabIndex={0}
                        className="inline-flex items-center gap-2 text-xs text-gray-200 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-purple-400/60 hover:bg-[#140B3B]/90 focus:border-[#b49bff] focus:outline-none transition-colors cursor-default"
                      >
                        <Image
                          src={`/skills/${item.image}`}
                          width={16}
                          height={16}
                          alt={item.name}
                          style={{ width: "16px", height: "16px" }}
                          className="object-contain shrink-0"
                        />
                        <span>{item.name}</span>
                      </span>

                      {/* Hover Tooltip */}
                      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 rounded-lg border border-[#7042f88b] bg-[#08031E] p-2.5 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 transition-all duration-150 z-40">
                        <div className="text-[11px] font-semibold text-white mb-1.5">
                          {item.name}
                        </div>
                        <div className="flex justify-between text-[10px] text-purple-300 font-medium">
                          <span>Mastery on Own</span>
                          <span>{item.ownMastery}%</span>
                        </div>
                        <div className="flex justify-between text-[10px] text-cyan-300 font-medium mt-0.5">
                          <span>AI-Assisted</span>
                          <span>{item.aiAssisted}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#1C1245] overflow-hidden flex mt-1.5">
                          <div
                            className="h-full bg-purple-500"
                            style={{ width: `${item.ownMastery}%` }}
                          />
                          <div
                            className="h-full bg-cyan-400"
                            style={{ width: `${item.aiAssisted}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </AnimatedContent>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,rgba(112,66,248,0.14),transparent_65%)]"
      />
    </section>
  );
};
