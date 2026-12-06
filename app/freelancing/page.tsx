"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

import HoloCard, {
  HOLO_PRESETS,
  type HoloPreset,
} from "@/components/sub/holo-card";
import { PROFILE } from "@/constants";

const PROJECT_TYPES = [
  "Full Stack Web Application",
  "Android App (Kotlin / Jetpack Compose)",
  "Core Java / Client-Server Backend",
  "AI / LLM & Agent Integration",
  "UI Redesign & Bug Fixing",
] as const;

const TIMELINES = [
  "Flexible",
  "1–2 Weeks",
  "2–4 Weeks",
  "1+ Month",
] as const;

export default function FreelancingPage() {
  const [preset, setPreset] = useState<HoloPreset>("bursts");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildEmailPayload = () => {
    const subject = `Freelance Inquiry: ${projectType} — ${name || "New Client"}`;
    const body = [
      `Hi Thiruselvam,`,
      ``,
      `I would like to discuss a freelance project with you.`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${projectType}`,
      `Timeline: ${timeline}`,
      `Budget: ${budget || "To be discussed"}`,
      ``,
      `Project Details:`,
      details,
    ].join("\n");

    return {
      subject,
      body,
      mailtoUrl: `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`,
      gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        PROFILE.email
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { mailtoUrl } = buildEmailPayload();
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const handleCopy = async () => {
    const { subject, body } = buildEmailPayload();
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const { gmailUrl, mailtoUrl } = buildEmailPayload();

  return (
    <main className="min-h-screen pt-24 pb-20 px-6 md:px-12 relative z-[20]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/35 bg-cyan-950/35">
            <Sparkles className="h-3.5 w-3.5" />
            Available for Freelance Work
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4">
            Let&apos;s Build Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Next Project
            </span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 mt-3 leading-relaxed">
            Move your cursor over the holographic card (or click it to flip),
            fill in your project details, and send an email directly to{" "}
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-cyan-300 underline hover:text-white"
            >
              {PROFILE.email}
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: React Bits HoloCard */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            <HoloCard
              image="/freelance-card.svg"
              backImage="/freelance-card-back.svg"
              alt="Thiruselvam M Freelance Holo Card"
              preset={preset}
              width={340}
              frame={4}
              intensity={0.85}
              edgeSparkle={0.85}
              glare={0.5}
              tiltMax={14}
              hoverScale={1.04}
              idle
              shadow
            />

            <div className="w-full max-w-[360px] rounded-2xl border border-white/10 bg-[#07031A]/90 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2.5 text-center">
                Foil Preset (Hover &amp; Click Card to Flip)
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {HOLO_PRESETS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPreset(item)}
                    className={`text-xs px-2.5 py-1 rounded-full border capitalize transition cursor-pointer ${
                      preset === item
                        ? "border-cyan-400 bg-cyan-950/50 text-cyan-200 font-semibold"
                        : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Profile + Project Inquiry Form */}
          <div className="lg:col-span-7 rounded-3xl border border-white/15 bg-gradient-to-br from-zinc-900/90 via-[#080418]/95 to-black p-6 md:p-8 shadow-2xl space-y-6">
            {/* Direct Contact Banner with Clear Photo */}
            <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-white/15 bg-[#0B0628]/90 p-4">
              <div className="relative w-32 h-40 sm:w-36 sm:h-44 shrink-0 overflow-hidden rounded-2xl border border-white/20 shadow-lg bg-zinc-900">
                <Image
                  src="/thiruselvam-photo.jpg"
                  alt="Thiruselvam M"
                  fill
                  sizes="144px"
                  priority
                  className="object-cover object-top"
                />
              </div>

              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/35 bg-emerald-950/40">
                  Direct Contact
                </div>
                <h2 className="text-xl font-bold text-white">
                  {PROFILE.name}
                </h2>
                <p className="text-xs text-cyan-300 font-medium">
                  {PROFILE.role} • Core Java, Kotlin &amp; AI Workflows
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs text-zinc-300 pt-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition"
                  >
                    <Mail className="h-3.5 w-3.5 text-purple-400" />
                    {PROFILE.email}
                  </a>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition"
                  >
                    <Phone className="h-3.5 w-3.5 text-cyan-400" />
                    {PROFILE.phone}
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-purple-400" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Project Inquiry Form
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Send your requirements directly to {PROFILE.email}
                </p>
              </div>
              <Mail className="h-5 w-5 text-cyan-300 shrink-0" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="client-name"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Your Name *
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John / Company Name"
                    className="w-full rounded-xl border border-white/15 bg-[#0B0628] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="client-email"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Your Email *
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#0B0628] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="project-type"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Project Type
                  </label>
                  <select
                    id="project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0B0628] px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none transition"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#0B0628]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="timeline"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Estimated Timeline
                  </label>
                  <select
                    id="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0B0628] px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none transition"
                  >
                    {TIMELINES.map((t) => (
                      <option key={t} value={t} className="bg-[#0B0628]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="budget"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Budget Range (Optional)
                </label>
                <input
                  id="budget"
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. ₹10,000 – ₹25,000 or $200 – $500"
                  className="w-full rounded-xl border border-white/15 bg-[#0B0628] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="project-details"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Project Details &amp; Goals *
                </label>
                <textarea
                  id="project-details"
                  required
                  rows={5}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe the features, target platform (Web / Android / Java / AI), and anything else I should know..."
                  className="w-full rounded-xl border border-white/15 bg-[#0B0628] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 py-2.5 px-6 rounded-xl button-primary text-sm font-semibold text-white cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send Mail
                </button>

                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl border border-cyan-500/40 bg-cyan-950/30 hover:bg-cyan-900/40 text-sm font-medium text-cyan-200 transition"
                >
                  Open in Gmail
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm text-zinc-200 transition cursor-pointer"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? "Copied!" : "Copy Details"}
                </button>
              </div>

              {submitted && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 flex items-start gap-3 text-xs sm:text-sm text-emerald-200">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold">
                      Your mail draft to {PROFILE.email} is ready!
                    </p>
                    <p className="text-emerald-200/80">
                      If your default mail app didn&apos;t open automatically,
                      click{" "}
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="underline font-semibold text-white"
                      >
                        Open in Gmail
                      </a>{" "}
                      or{" "}
                      <a
                        href={mailtoUrl}
                        className="underline font-semibold text-white"
                      >
                        Retry Mail App
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
