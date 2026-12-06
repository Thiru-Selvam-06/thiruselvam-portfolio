import Image from "next/image";

import AnimatedContent from "@/components/sub/animated-content";
import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import { SKILL_CATEGORIES, SKILL_HIGHLIGHTS } from "@/constants";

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
        {SKILL_CATEGORIES.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-[#2A0E61] bg-[#07031A]/90 p-5 h-full"
          >
            <h3 className="text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-3">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <div key={item.name} className="group relative">
                  <span
                    tabIndex={0}
                    className="inline-flex items-center gap-2 text-xs text-gray-200 px-3 py-1.5 rounded-full border border-[#7042f855] bg-[#140B3B]/80 hover:border-[#b49bff] focus:border-[#b49bff] focus:outline-none transition-colors cursor-default"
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
        ))}
      </AnimatedContent>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,rgba(112,66,248,0.14),transparent_65%)]"
      />
    </section>
  );
};
