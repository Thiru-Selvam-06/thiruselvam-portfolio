"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";

type SkillDataProviderProps = {
  src: string;
  name: string;
  ownMastery: number;
  aiAssisted: number;
};

export const SkillDataProvider = ({
  src,
  name,
  ownMastery,
  aiAssisted,
}: SkillDataProviderProps) => {
  const [holo, setHolo] = useState({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((50 - py) / 50) * 10;
    const ry = ((px - 50) / 50) * 10;
    setHolo({ x: px, y: py, rx, ry, active: true });
  };

  const handlePointerLeave = () => {
    setHolo({ x: 50, y: 50, rx: 0, ry: 0, active: false });
  };

  return (
    <div
      tabIndex={0}
      onPointerEnter={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      style={{
        transform: `perspective(600px) rotateX(${holo.rx}deg) rotateY(${holo.ry}deg)`,
      }}
      className="group relative flex flex-col items-center justify-center gap-2 w-[124px] h-[120px] rounded-xl border border-[#2A0E61] bg-[#0B0628]/90 p-3 hover:border-white/50 focus:border-white/50 focus:outline-none transition-transform duration-150 ease-out overflow-hidden cursor-default will-change-transform"
    >
      {/* Subtle Holographic Rainbow Foil & Glare Layer (preserves exact 124x120 size) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300"
        style={{
          opacity: holo.active ? 0.95 : 0.28,
          background: `
            radial-gradient(circle at ${holo.x}% ${holo.y}%, rgba(255,255,255,0.28) 0%, rgba(168,85,247,0.18) 28%, rgba(34,211,238,0.14) 55%, transparent 78%),
            conic-gradient(from ${holo.x * 2.4}deg at ${holo.x}% ${holo.y}%, rgba(168,85,247,0.22), rgba(34,211,238,0.22), rgba(74,222,128,0.18), rgba(250,204,21,0.18), rgba(244,114,182,0.22), rgba(168,85,247,0.22))
          `,
          mixBlendMode: "screen",
        }}
      />

      {/* Silver Edge Sparkle Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-[11px] border border-white/15 group-hover:border-white/40 transition-colors"
      />

      {/* Default Logo + Name */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-2 transition-opacity duration-200 group-hover:opacity-10 group-focus:opacity-10">
        <Image
          src={`/skills/${src}`}
          width={42}
          height={42}
          alt={name}
          style={{ width: "auto", height: "42px" }}
          className="object-contain"
        />
        <span className="text-xs text-gray-200 text-center font-medium leading-tight">
          {name}
        </span>
      </div>

      {/* Hover Breakdown Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-2.5 bg-[#090422]/85 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200">
        <span className="text-[11px] font-semibold text-white text-center leading-tight mb-2">
          {name}
        </span>

        <div className="w-full space-y-1 text-[10px] leading-tight">
          <div className="flex items-center justify-between text-purple-300 font-medium">
            <span>Own</span>
            <span>{ownMastery}%</span>
          </div>
          <div className="flex items-center justify-between text-cyan-300 font-medium">
            <span>AI-Assisted</span>
            <span>{aiAssisted}%</span>
          </div>
        </div>

        <div className="w-full h-1.5 rounded-full bg-[#1C1245] overflow-hidden flex mt-2">
          <div
            className="h-full bg-purple-500"
            style={{ width: `${ownMastery}%` }}
          />
          <div
            className="h-full bg-cyan-400"
            style={{ width: `${aiAssisted}%` }}
          />
        </div>
      </div>
    </div>
  );
};
