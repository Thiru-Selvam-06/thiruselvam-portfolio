"use client";

import Image from "next/image";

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
  return (
    <div
      tabIndex={0}
      className="group relative flex flex-col items-center justify-center gap-2 w-[124px] h-[120px] rounded-xl border border-[#2A0E61] bg-[#0B0628]/90 p-3 hover:border-[#7042f8] focus:border-[#7042f8] focus:outline-none transition-colors duration-200 overflow-hidden cursor-default"
    >
      {/* Default Logo + Name */}
      <div className="flex flex-col items-center justify-center gap-2 transition-opacity duration-200 group-hover:opacity-15 group-focus:opacity-15">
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
      <div className="absolute inset-0 flex flex-col items-center justify-center p-2.5 bg-[#090422]/95 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200">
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
