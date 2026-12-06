"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const SkillText = () => {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[14px] border border-[#7042f88b] opacity-[0.9]"
      >
        <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <span className="Welcome-text text-[13px] font-medium">
          Core Java • Web Development • Databases
        </span>
      </motion.div>

      <motion.h2
        variants={slideInFromLeft(0.5)}
        className="text-[32px] md:text-[38px] text-white font-semibold mt-[12px] text-center mb-[10px]"
      >
        Technical{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Skills &amp; Stack
        </span>
      </motion.h2>

      <motion.p
        variants={slideInFromRight(0.5)}
        className="cursive text-[20px] text-gray-200 mb-10 mt-[6px] text-center"
      >
        Building reliable client-server systems, clean UIs, and AI-powered tools.
      </motion.p>
    </div>
  );
};
