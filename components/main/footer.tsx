import Link from "next/link";

import { FOOTER_DATA, PROFILE } from "@/constants";

export const Footer = () => {
  return (
    <footer className="print:hidden w-full h-full bg-transparent text-gray-200 shadow-lg p-[20px] border-t border-[#2A0E61]/60 z-[20] relative">
      <div className="w-full max-w-6xl flex flex-col items-center justify-center m-auto">
        <div className="w-full h-full flex flex-row items-start justify-around flex-wrap gap-8 py-6">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] h-auto flex flex-col items-center justify-start"
            >
              <h3 className="font-bold text-[16px] text-white mb-2">
                {column.title}
              </h3>
              {column.data.map(({ icon: Icon, name, link }) => (
                <Link
                  key={`${column.title}-${name}`}
                  href={link}
                  target={
                    link.startsWith("http") || link === "/freelancing"
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    link.startsWith("http") || link === "/freelancing"
                      ? "noreferrer noopener"
                      : undefined
                  }
                  className="flex flex-row items-center my-[10px] text-gray-300 hover:text-[#b49bff] transition"
                >
                  {Icon && <Icon className="mr-2" />}
                  <span className="text-[15px]">{name}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="mb-[20px] text-[14px] text-center text-gray-400">
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
