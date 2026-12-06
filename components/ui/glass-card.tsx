"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  footerLeft?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  children?: React.ReactNode;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className = "",
      eyebrow,
      title,
      subtitle,
      icon,
      footerLeft,
      actionLabel,
      onAction,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={`group relative w-full h-full [perspective:1000px] ${className}`}
        {...props}
      >
        <div className="relative h-full w-full rounded-[32px] bg-gradient-to-br from-zinc-900 via-[#080418] to-black shadow-2xl border border-white/10 transition-transform duration-500 ease-out [transform-style:preserve-3d] group-hover:[transform:rotate3d(1,-1,0,8deg)]">
          {/* Inner elevated glass layer */}
          <div className="pointer-events-none absolute inset-2 rounded-[26px] border-b border-l border-white/15 bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent [transform:translate3d(0,0,14px)]" />

          {/* Concentric 3D floating circles (top-right) */}
          <div className="pointer-events-none absolute inset-0 rounded-[32px] overflow-hidden [transform-style:preserve-3d]">
            <div className="absolute top-0 right-0 [transform-style:preserve-3d]">
            {[
              { size: "150px", pos: "6px", z: "16px", delay: "0ms" },
              { size: "120px", pos: "10px", z: "30px", delay: "120ms" },
              { size: "90px", pos: "16px", z: "44px", delay: "240ms" },
              { size: "64px", pos: "22px", z: "58px", delay: "360ms" },
            ].map((circle, index) => (
              <div
                key={index}
                className="absolute aspect-square rounded-full bg-white/[0.06] border border-white/[0.06] shadow-[rgba(0,0,0,0.25)_-8px_8px_16px_0px] transition-transform duration-500 ease-out"
                style={{
                  width: circle.size,
                  top: circle.pos,
                  right: circle.pos,
                  transform: `translate3d(0, 0, ${circle.z})`,
                  transitionDelay: circle.delay,
                }}
              />
            ))}
            {icon && (
              <div
                className="absolute grid aspect-square w-[42px] place-content-center rounded-full bg-white text-zinc-950 shadow-[rgba(0,0,0,0.35)_-6px_8px_16px_0px] transition-transform duration-500 ease-out [transform:translate3d(0,0,72px)] group-hover:[transform:translate3d(0,0,92px)]"
                style={{ top: "28px", right: "28px" }}
              >
                {icon}
              </div>
            )}
            </div>
          </div>

          {/* Content Container */}
          <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7 [transform:translate3d(0,0,22px)]">
            <div className="space-y-4">
              {(eyebrow || title || subtitle) && (
                <div className="pr-24 space-y-1.5">
                  {eyebrow && (
                    <span className="inline-block text-[11px] font-semibold tracking-wide uppercase text-zinc-400">
                      {eyebrow}
                    </span>
                  )}
                  {title && (
                    <h3 className="text-xl font-bold text-white leading-snug">
                      {title}
                    </h3>
                  )}
                  {subtitle && (
                    <p className="text-xs font-medium text-zinc-400">
                      {subtitle}
                    </p>
                  )}
                </div>
              )}

              {children}
            </div>

            {(footerLeft || (actionLabel && onAction)) && (
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div>{footerLeft}</div>
                {actionLabel && onAction && (
                  <button
                    type="button"
                    onClick={onAction}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-zinc-300 transition-transform duration-200 hover:translate-x-0.5 cursor-pointer"
                  >
                    <span>{actionLabel}</span>
                    <ChevronRight className="h-4 w-4 stroke-white" strokeWidth={2.5} />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";

export default GlassCard;
export { GlassCard };
