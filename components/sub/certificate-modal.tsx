"use client";

import Image from "next/image";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";

type CertificateModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  imageSrc: string;
};

export const CertificateModal = ({
  isOpen,
  onClose,
  title,
  imageSrc,
}: CertificateModalProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#7042f88b] bg-[#07031A] p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-[#2A0E61]">
          <h4 className="text-sm md:text-base font-semibold text-white">
            {title}
          </h4>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-[#140B3B] transition cursor-pointer"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        </div>

        <Image
          src={imageSrc}
          alt={title}
          width={900}
          height={1180}
          style={{ height: "auto" }}
          className="w-full rounded-lg border border-[#2A0E61]"
        />
      </div>
    </div>,
    document.body
  );
};
