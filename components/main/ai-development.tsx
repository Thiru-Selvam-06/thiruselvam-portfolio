import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Bot,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

import AnimatedContent from "@/components/sub/animated-content";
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
          {/* Card 1: Core Practice — Adapted from Reference Card Style */}
          <AnimatedContent
            distance={80}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={0}
            threshold={0.1}
            className="h-full"
          >
            <div className="h-full rounded-[28px] border border-white/15 bg-gradient-to-b from-[#0D0726] via-[#07031A] to-[#040111] p-3.5 shadow-2xl hover:border-purple-400/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                {/* Top Banner */}
                <div className="relative h-32 sm:h-36 w-full rounded-[20px] overflow-hidden border border-white/10 bg-black">
                  <Image
                    src="/banners/hands-projects.jpg"
                    alt="Prompting and projects banner"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-contain object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07031A]/70 via-transparent to-purple-900/15"
                  />
                  <div className="relative z-10 flex justify-end p-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/95 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/15">
                      <Sparkles className="h-3 w-3 text-cyan-300" />
                      6 Months Hands-On
                    </span>
                  </div>
                </div>

                {/* Overlapping Circular Icon Avatar */}
                <div className="relative -mt-9 ml-4 flex items-end justify-between pr-2">
                  <div className="grid h-16 w-16 place-content-center rounded-full border-4 border-[#07031A] bg-gradient-to-br from-[#231259] to-[#0D1E3A] text-cyan-300 shadow-xl">
                    <Bot className="h-7 w-7" />
                  </div>
                </div>

                {/* Profile-style Title + Action Pills */}
                <div className="px-3 pt-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      Prompting, Scripting &amp; Agents
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      @core-practice • Automation &amp; LLM APIs
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold text-zinc-950 bg-white px-3.5 py-1.5 rounded-full shadow">
                      Active Stack
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 place-content-center rounded-full border border-white/15 bg-white/5 text-purple-300"
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Hairline Divider */}
                <div className="border-t border-white/10 mx-3 my-4" />

                {/* 3-Column Stats Row */}
                <div className="grid grid-cols-3 gap-2 px-3 pb-4 text-center sm:text-left">
                  <div>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-lg font-bold text-white">
                      <Sparkles className="h-4 w-4 text-purple-400" />
                      <span>6 Mo</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">AI Building</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-lg font-bold text-white">
                      <Cpu className="h-4 w-4 text-cyan-400" />
                      <span>5+</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">AI Platforms</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-lg font-bold text-white">
                      <Layers className="h-4 w-4 text-purple-300" />
                      <span>9</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">Capabilities</p>
                  </div>
                </div>

                {/* Capabilities List & Tool Pills */}
                <div className="px-3 space-y-3">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 list-disc pl-5 leading-relaxed">
                    {AI_DEVELOPMENT.capabilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {AI_DEVELOPMENT.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-[11px] font-medium text-cyan-200 px-2.5 py-0.5 rounded-full bg-cyan-950/40 border border-cyan-500/30"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Full-Width Pill CTA */}
              <Link
                href="/#projects"
                className="mt-5 flex items-center justify-between rounded-full border border-white/15 bg-gradient-to-r from-purple-600/25 via-[#160B3B] to-cyan-600/25 p-1.5 hover:border-cyan-400/60 transition group"
              >
                <span className="grid h-9 w-9 place-content-center rounded-full bg-white text-zinc-950 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white">
                  Explore AI-Built Projects
                </span>
                <span className="w-9" aria-hidden="true" />
              </Link>
            </div>
          </AnimatedContent>

          {/* Card 2: Structured Workflow & Code Review — Adapted from Reference Card Style */}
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
            <div className="h-full rounded-[28px] border border-white/15 bg-gradient-to-b from-[#0D0726] via-[#07031A] to-[#040111] p-3.5 shadow-2xl hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                {/* Top Banner */}
                <div className="relative h-32 sm:h-36 w-full rounded-[20px] overflow-hidden border border-white/10 bg-[#050507]">
                  <Image
                    src="/banners/nodes-network.jpg"
                    alt="Connected AI engineering workflow banner"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover object-right"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07031A]/75 via-transparent to-cyan-900/15"
                  />
                  <div className="relative z-10 flex justify-end p-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/95 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/15">
                      <ShieldCheck className="h-3 w-3 text-emerald-300" />
                      Verified Output
                    </span>
                  </div>
                </div>

                {/* Overlapping Circular Icon Avatar */}
                <div className="relative -mt-9 ml-4 flex items-end justify-between pr-2">
                  <div className="grid h-16 w-16 place-content-center rounded-full border-4 border-[#07031A] bg-gradient-to-br from-[#0D2742] to-[#1A0D44] text-purple-300 shadow-xl">
                    <Terminal className="h-7 w-7" />
                  </div>
                </div>

                {/* Profile-style Title + Action Pills */}
                <div className="px-3 pt-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      Structured Workflow &amp; Code Review
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      @opencode-llm • Control &amp; Validation
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold text-white border border-purple-400/50 bg-purple-950/50 px-3.5 py-1.5 rounded-full">
                      Human-in-Loop
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 place-content-center rounded-full border border-white/15 bg-white/5 text-cyan-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Hairline Divider */}
                <div className="border-t border-white/10 mx-3 my-4" />

                {/* 3-Column Stats Row */}
                <div className="grid grid-cols-3 gap-2 px-3 pb-4 text-center sm:text-left">
                  <div>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-lg font-bold text-white">
                      <Workflow className="h-4 w-4 text-cyan-400" />
                      <span>7 Steps</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">Build Loop</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-lg font-bold text-white">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      <span>100%</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">Reviewed</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-center sm:justify-start gap-1.5 text-lg font-bold text-white">
                      <Terminal className="h-4 w-4 text-purple-400" />
                      <span>3+</span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">Live Apps</p>
                  </div>
                </div>

                {/* Engineering Control & Workflow Pills */}
                <div className="px-3 space-y-4">
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                    {AI_DEVELOPMENT.goal}
                  </p>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Day-to-day work includes writing automation scripts,
                    integrating Gemini and Groq APIs, customizing OpenCode
                    coding agents, and verifying outputs directly against device
                    tests and existing app logic.
                  </p>

                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400 mb-2">
                      Workflow Pipeline
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {AI_DEVELOPMENT.workflow.map((step, index) => (
                        <div key={step} className="flex items-center gap-1.5">
                          <span className="text-xs font-medium text-white px-2.5 py-1 rounded-lg bg-white/10 border border-white/10">
                            {step}
                          </span>
                          {index < AI_DEVELOPMENT.workflow.length - 1 && (
                            <ArrowRight className="w-3 h-3 text-cyan-400" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Full-Width White-Contrast Pill CTA */}
              <Link
                href="/freelancing"
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 flex items-center justify-between rounded-full bg-white p-1.5 text-zinc-950 hover:bg-zinc-100 transition group shadow-lg"
              >
                <span className="grid h-9 w-9 place-content-center rounded-full bg-[#090422] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
                <span className="text-xs sm:text-sm font-bold text-zinc-950">
                  Get in Touch for AI &amp; App Builds
                </span>
                <span className="w-9" aria-hidden="true" />
              </Link>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};
