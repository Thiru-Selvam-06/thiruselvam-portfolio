"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

import { PROFILE } from "@/constants";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-center px-6 md:px-20 mt-28 md:mt-36 gap-10 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[14px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5 shrink-0" />
          <span className="Welcome-text text-[13px] font-medium">
            {PROFILE.tagline}
          </span>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-3 mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-[650px] w-auto h-auto leading-tight"
        >
          <h1>
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {PROFILE.name}
            </span>
          </h1>

          {/* Full Stack Developer -> Hover reveals AI-Assisted Developer */}
          <div
            tabIndex={0}
            className="group relative inline-flex items-center w-fit cursor-default focus:outline-none"
          >
            <span className="text-2xl sm:text-3xl font-semibold text-gray-200 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-2 group-focus:opacity-0 group-focus:-translate-y-2">
              {PROFILE.role}
            </span>
            <span className="absolute left-0 text-2xl sm:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus:opacity-100 group-focus:translate-y-0 whitespace-nowrap">
              {PROFILE.roleHover}
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.8)}
          className="space-y-3 my-2 max-w-[600px]"
        >
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            I design and build scalable web applications, Android products, and
            intelligent developer tools using Java, Kotlin, JavaScript,
            Firebase, MySQL, and modern AI technologies.
          </p>
          <p className="text-sm sm:text-base text-gray-300/90 leading-relaxed border-l-2 border-purple-500 pl-3.5">
            Combining solid software engineering with modern AI workflows to
            build practical, maintainable, user-focused products.
          </p>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.9)}
          className="flex flex-wrap items-center gap-4 text-sm text-gray-300"
        >
          <span className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-purple-400" />
            {PROFILE.location}
          </span>
          <a
            href={`tel:${PROFILE.phone}`}
            className="flex items-center gap-2 hover:text-cyan-300 transition"
          >
            <FaPhone className="text-cyan-400" />
            {PROFILE.phone}
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-2 hover:text-cyan-300 transition"
          >
            <FaEnvelope className="text-purple-400" />
            {PROFILE.email}
          </a>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap gap-3.5 mt-2"
        >
          <Link
            href="#projects"
            className="py-2.5 px-6 button-primary text-center text-white cursor-pointer rounded-lg font-medium"
          >
            View Projects
          </Link>
          <Link
            href="/resume?download=1"
            className="inline-flex items-center gap-2 py-2.5 px-5 border border-cyan-500/40 bg-cyan-950/30 hover:bg-cyan-900/40 text-center text-cyan-200 cursor-pointer rounded-lg font-medium transition"
          >
            <FileText className="h-4 w-4" />
            Resume
          </Link>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="py-2.5 px-5 border border-[#7042f88b] bg-[#0B0628]/70 hover:bg-[#190e4f]/80 text-center text-gray-200 cursor-pointer rounded-lg font-medium transition"
          >
            GitHub
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={650}
          width={650}
          loading="eager"
          draggable={false}
          style={{ height: "auto" }}
          className="select-none max-w-[520px] w-full"
        />
      </motion.div>
    </motion.div>
  );
};
