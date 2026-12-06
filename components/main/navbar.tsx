'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { NAV_LINKS, PROFILE, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="print:hidden w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#030014]/90 border-b border-[#2A0E61]/50 z-50 px-6 md:px-10">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        {/* Logo + Name */}
        <Link href="/#about-me" className="flex items-center shrink-0">
          <Image
            src="/avatar.jpg"
            alt={`${PROFILE.name} Logo`}
            width={38}
            height={38}
            loading="eager"
            draggable={false}
            style={{ width: "38px", height: "38px" }}
            className="cursor-pointer rounded-xl border border-white/20 object-cover"
          />
          <div className="hidden md:flex font-bold ml-[10px] text-gray-200 whitespace-nowrap">
            {PROFILE.name}
          </div>
        </Link>

        {/* Web Navbar */}
        <div className="hidden lg:flex h-full flex-row items-center justify-center">
          <div className="flex items-center justify-center gap-6 border border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.45)] px-[24px] py-[9px] rounded-full text-sm text-gray-200">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[#b49bff] transition whitespace-nowrap"
              >
                {link.title}
              </Link>
            ))}
            <Link
              href="/freelancing"
              target="_blank"
              rel="noreferrer noopener"
              className="cursor-pointer text-purple-300 hover:text-white transition whitespace-nowrap font-medium"
            >
              Freelancing
            </Link>
            <Link
              href="/resume?download=1"
              className="cursor-pointer text-cyan-300 hover:text-white transition whitespace-nowrap font-medium"
            >
              Resume
            </Link>
          </div>
        </div>

        {/* Social Icons (Web) */}
        <div className="hidden md:flex flex-row items-center gap-5 shrink-0">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target={link.startsWith("http") ? "_blank" : undefined}
              rel={link.startsWith("http") ? "noreferrer noopener" : undefined}
              aria-label={name}
              title={name}
              key={name}
              className="text-gray-200 hover:text-[#b49bff] transition"
            >
              <Icon className="h-5 w-5" />
            </Link>
          ))}
        </div>

        {/* Hamburger Menu */}
        <button
          aria-label="Toggle navigation menu"
          className="lg:hidden text-white focus:outline-none text-3xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014]/95 border-b border-[#2A0E61] p-6 flex flex-col items-center text-gray-300 lg:hidden">
          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[#b49bff] transition text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            <Link
              href="/freelancing"
              target="_blank"
              rel="noreferrer noopener"
              className="cursor-pointer text-purple-300 hover:text-white transition text-center font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Freelancing
            </Link>
            <Link
              href="/resume?download=1"
              className="cursor-pointer text-cyan-300 hover:text-white transition text-center font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Resume
            </Link>
          </div>

          <div className="flex justify-center gap-6 mt-6">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target={link.startsWith("http") ? "_blank" : undefined}
                rel={link.startsWith("http") ? "noreferrer noopener" : undefined}
                aria-label={name}
                key={name}
                className="text-white hover:text-[#b49bff] transition"
              >
                <Icon className="h-6 w-6" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
