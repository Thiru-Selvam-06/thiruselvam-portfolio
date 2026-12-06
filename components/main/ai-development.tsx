import { ArrowRight, Bot, Terminal, Workflow } from "lucide-react";

import AnimatedContent from "@/components/sub/animated-content";
import GlassCard from "@/components/ui/glass-card";
import { AI_DEVELOPMENT } from "@/constants";

export const AIDevelopment = () => {
  return (
    <section
      id="ai-development"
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
          className="text-center max-w-3xl mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            {AI_DEVELOPMENT.subtitle}
          </span>
          <h2 className="text-[32px] md:text-[40px] font-semibold text-white mt-2">
            AI Development{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              &amp; Prompting
            </span>
          </h2>
          <p className="text-sm md:text-base text-zinc-300 mt-3 leading-relaxed">
            {AI_DEVELOPMENT.intro} {AI_DEVELOPMENT.summary}
          </p>
        </AnimatedContent>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-stretch">
          <AnimatedContent
            distance={80}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            threshold={0.1}
            className="h-full"
          >
            <GlassCard
              eyebrow="Core Practice"
              title="Prompting, Scripting & Agents"
              subtitle="Hands-on building, automation & API integration"
              icon={<Bot className="h-5 w-5" />}
              footerLeft={
                <div className="flex flex-wrap gap-1.5">
                  {AI_DEVELOPMENT.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] font-medium text-zinc-200 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              }
            >
              <ul className="space-y-2 text-sm text-zinc-300 list-disc pl-5 leading-relaxed">
                {AI_DEVELOPMENT.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </GlassCard>
          </AnimatedContent>

          <AnimatedContent
            distance={80}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            delay={0.08}
            threshold={0.1}
            className="h-full"
          >
            <GlassCard
              eyebrow="How I Build"
              title="Structured Workflow & Code Review"
              subtitle="OpenCode • LLM Integration • Manual Validation"
              icon={<Terminal className="h-5 w-5" />}
              footerLeft={
                <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <Workflow className="h-3.5 w-3.5 text-zinc-300" />
                  Every change tested before shipping
                </span>
              }
            >
              <div className="space-y-5">
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {AI_DEVELOPMENT.goal}
                </p>

                <p className="text-sm text-zinc-400 leading-relaxed">
                  Day-to-day work includes writing automation scripts,
                  integrating Gemini and Groq APIs, customizing OpenCode coding
                  agents, and verifying outputs directly against device tests
                  and existing app logic.
                </p>

                <div>
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                    Workflow
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {AI_DEVELOPMENT.workflow.map((step, index) => (
                      <div key={step} className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-white px-2.5 py-1 rounded-lg bg-white/10 border border-white/10">
                          {step}
                        </span>
                        {index < AI_DEVELOPMENT.workflow.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-zinc-500" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};
