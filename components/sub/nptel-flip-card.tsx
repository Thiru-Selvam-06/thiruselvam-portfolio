"use client";

import { motion } from "framer-motion";
import { Expand, RotateCw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { CertificateModal } from "@/components/sub/certificate-modal";

type NptelFlipCardProps = {
  title: string;
  issuer: string;
  period: string;
  badge: string;
  rollNo: string;
  breakdown: string;
  details: string;
  certificateImage: string;
};

export const NptelFlipCard = ({
  title,
  issuer,
  period,
  badge,
  rollNo,
  breakdown,
  details,
  certificateImage,
}: NptelFlipCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        animate={
          isFlipped
            ? { x: 0, y: 0, rotate: 0, scale: 1 }
            : {
                y: [0, -15, 0, -10, 0, -4, 0],
                x: [0, -2, 2, -2, 2, -1, 1, 0],
                rotate: [0, -1.8, 1.8, -1.4, 1.4, 0, 0],
                scale: [1, 1.03, 0.99, 1.02, 1, 1.01, 1],
              }
        }
        transition={
          isFlipped
            ? { duration: 0.25 }
            : {
                duration: 1.15,
                repeat: Infinity,
                repeatDelay: 0.45,
                ease: "easeInOut",
              }
        }
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
        onClick={() => setIsFlipped((prev) => !prev)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        role="button"
        aria-label={`${title} — hover or click to flip and view certificate`}
        className="group relative w-full h-full min-h-[300px] [perspective:1200px] cursor-pointer focus:outline-none"
      >
        <div
          className="relative w-full h-full min-h-[300px] transition-transform duration-700 [transform-style:preserve-3d]"
          style={{
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          {/* Front Face */}
          <div className="absolute inset-0 w-full h-full rounded-[32px] bg-gradient-to-br from-zinc-900 via-[#080418] to-black shadow-2xl border border-white/15 overflow-hidden [backface-visibility:hidden]">
            <div className="pointer-events-none absolute inset-2 rounded-[26px] border-b border-l border-white/15 bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent" />

            {/* Concentric rings */}
            <div className="pointer-events-none absolute top-0 right-0">
              {[
                { size: "150px", pos: "6px" },
                { size: "120px", pos: "10px" },
                { size: "90px", pos: "16px" },
                { size: "64px", pos: "22px" },
              ].map((circle, index) => (
                <div
                  key={index}
                  className="absolute aspect-square rounded-full bg-white/[0.06] border border-white/[0.06]"
                  style={{
                    width: circle.size,
                    top: circle.pos,
                    right: circle.pos,
                  }}
                />
              ))}
              <div
                className="absolute grid aspect-square w-[42px] place-content-center rounded-full bg-white text-zinc-950 shadow-lg"
                style={{ top: "28px", right: "28px" }}
              >
                <Image
                  src="/icons/certificate.png"
                  alt="Certificate"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7">
              <div className="space-y-3">
                <div className="pr-20 space-y-1.5">
                  <span className="inline-block text-[11px] font-semibold tracking-wide uppercase text-zinc-400">
                    {period}
                  </span>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {title}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-300">{badge}</p>
                </div>

                <div className="space-y-1 text-sm text-zinc-300 pt-1">
                  <p className="font-medium text-white">{issuer}</p>
                  <p className="text-xs text-zinc-400">{breakdown}</p>
                  <p className="text-[11px] font-mono text-zinc-400">
                    Roll No: {rollNo}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-xs text-zinc-400">{details}</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300 shrink-0">
                  <RotateCw className="h-3.5 w-3.5" />
                  Hover to flip
                </span>
              </div>
            </div>
          </div>

          {/* Back Face: Certificate Preview */}
          <div
            className="absolute inset-0 w-full h-full rounded-[32px] bg-gradient-to-br from-zinc-900 via-[#080418] to-black shadow-2xl border border-cyan-400/40 p-4 flex flex-col justify-between overflow-hidden [backface-visibility:hidden]"
            style={{ transform: "rotateY(180deg)" }}
          >
            <div className="flex items-center justify-between gap-2 pb-2">
              <span className="text-xs font-semibold text-cyan-300 truncate">
                NPTEL Elite Certificate • {rollNo}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 px-3 py-1 rounded-full transition cursor-pointer shrink-0"
              >
                <Expand className="h-3 w-3" />
                Enlarge
              </button>
            </div>

            <div className="relative flex-1 w-full rounded-2xl overflow-hidden border border-white/15 bg-white">
              <Image
                src={certificateImage}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-contain p-1"
              />
            </div>
          </div>
        </div>
      </motion.div>

      <CertificateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={title}
        imageSrc={certificateImage}
      />
    </>
  );
};
