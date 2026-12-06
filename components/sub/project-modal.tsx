"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  FaAndroid,
  FaCheckCircle,
  FaDatabase,
  FaRobot,
  FaTimes,
} from "react-icons/fa";
import { RxGithubLogo } from "react-icons/rx";

import { PROFILE, TRAC_PROJECT } from "@/constants";

export type ProjectModalData =
  | {
      kind: "trac";
      repoUrl: string;
    }
  | {
      kind: "standard";
      title: string;
      period: string;
      stack: readonly string[];
      highlights: readonly string[];
      image: string;
      link: string;
      linkLabel: string;
    };

type ProjectModalProps = {
  project: ProjectModalData | null;
  onClose: () => void;
};

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={
        project.kind === "trac" ? TRAC_PROJECT.title : project.title
      }
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#7042f88b] bg-[#07031A] p-5 md:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#2A0E61]">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/35 bg-cyan-950/40 mb-2">
              {project.kind === "trac" ? (
                <>
                  <FaAndroid className="w-3.5 h-3.5 text-emerald-300" />
                  {TRAC_PROJECT.subtitle}
                </>
              ) : (
                project.period
              )}
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              {project.kind === "trac" ? TRAC_PROJECT.title : project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-[#140B3B] transition cursor-pointer shrink-0"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        {project.kind === "trac" ? (
          <div className="space-y-6">
            <Image
              src={TRAC_PROJECT.image}
              alt={TRAC_PROJECT.title}
              width={1200}
              height={520}
              style={{ height: "auto" }}
              className="w-full rounded-xl border border-[#2A0E61]"
            />

            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              {TRAC_PROJECT.intro}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#2A0E61] bg-[#0B0628] p-4 space-y-2.5">
                <h4 className="text-sm font-semibold text-purple-300">
                  Android &amp; UI Development
                </h4>
                <ul className="space-y-1.5 text-xs md:text-sm text-gray-300 list-disc pl-5 leading-relaxed">
                  {TRAC_PROJECT.androidUi.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#2A0E61] bg-[#0B0628] p-4 space-y-2.5">
                <h4 className="text-sm font-semibold text-cyan-300 flex items-center gap-2">
                  <FaDatabase className="w-3.5 h-3.5" />
                  Firebase Integration
                </h4>
                <ul className="space-y-1.5 text-xs md:text-sm text-gray-300 list-disc pl-5 leading-relaxed">
                  {TRAC_PROJECT.firebaseIntegration.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#2A0E61] bg-[#0B0628] p-4 space-y-3">
                <h4 className="text-sm font-semibold text-white">
                  Business Features
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {TRAC_PROJECT.businessFeatures.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs text-gray-200 px-2.5 py-1 rounded-full border border-[#7042f855] bg-[#140B3B]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#2A0E61] bg-[#0B0628] p-4 space-y-3">
                <h4 className="text-sm font-semibold text-white">
                  UI Engineering Areas
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {TRAC_PROJECT.uiEngineeringAreas.map((area) => (
                    <span
                      key={area}
                      className="text-xs text-cyan-200 px-2.5 py-1 rounded-full border border-cyan-500/35 bg-cyan-950/40"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {TRAC_PROJECT.uiEngineeringNote}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#2A0E61] bg-[#0B0628] p-4 space-y-2.5">
                <h4 className="text-sm font-semibold text-purple-300 flex items-center gap-2">
                  <FaRobot className="w-3.5 h-3.5" />
                  AI-Assisted Development
                </h4>
                <ul className="space-y-1.5 text-xs md:text-sm text-gray-300 list-disc pl-5 leading-relaxed">
                  {TRAC_PROJECT.aiAssisted.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="text-xs text-cyan-300 pt-1">
                  {TRAC_PROJECT.aiValidationNote}
                </p>
              </div>

              <div className="rounded-xl border border-[#7042f866] bg-[#120A33] p-4 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-cyan-300 flex items-center gap-2">
                    <FaCheckCircle className="w-3.5 h-3.5" />
                    Result &amp; Production Impact
                  </h4>
                  <p className="text-xs md:text-sm text-gray-200 leading-relaxed">
                    {TRAC_PROJECT.result}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-300 border-t border-[#2A0E61] pt-3">
                  <span>
                    Workflow:{" "}
                    <span className="text-purple-200 font-medium">
                      Understand → Plan → Prompt → Implement → Test → Debug →
                      Refine
                    </span>
                  </span>
                  <Link
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-white font-semibold"
                  >
                    <RxGithubLogo className="w-4 h-4" />
                    View Release Repo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <Image
              src={project.image}
              alt={project.title}
              width={1200}
              height={675}
              style={{ height: "auto" }}
              className="w-full rounded-xl border border-[#2A0E61]"
            />

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs text-purple-200 px-3 py-1 rounded-full border border-[#7042f855] bg-[#140B3B]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="space-y-2.5 text-sm text-gray-300 list-disc pl-5 leading-relaxed">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={project.link || PROFILE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 py-2 px-4 rounded-lg button-primary text-sm text-white font-medium"
              >
                <RxGithubLogo className="w-4 h-4" />
                {project.linkLabel}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
