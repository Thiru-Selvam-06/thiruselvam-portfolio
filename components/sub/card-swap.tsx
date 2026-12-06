"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React, {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type CardSwapItem = {
  title: string;
  image: string;
  subtitle?: string;
};

type CardProps = {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export const Card = ({ children, className = "", onClick }: CardProps) => {
  return (
    <div
      onClick={onClick}
      className={`w-full h-full overflow-hidden border border-[#7042f88b] bg-[#07031A] shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
};

type CardSwapProps = {
  items?: CardSwapItem[];
  children?: React.ReactNode;
  width?: number | string;
  height?: number | string;
  delay?: number;
  cardDistance?: number;
  verticalDistance?: number;
  depth?: number;
  skewAmount?: number;
  visibleCards?: number;
  cardRadius?: number;
  speed?: number;
  bounce?: number;
  parallax?: number;
  hoverSpread?: number;
  dim?: number;
  autoplay?: boolean;
  pauseOnHover?: boolean;
  draggable?: boolean;
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
};

export const CardSwap = ({
  items,
  children,
  width = 440,
  height = 330,
  delay = 4000,
  cardDistance = 52,
  verticalDistance = 42,
  depth = 85,
  skewAmount = 5,
  visibleCards = 4,
  cardRadius = 18,
  speed = 1,
  bounce = 0.35,
  parallax = 0.45,
  hoverSpread = 0.14,
  dim = 0.45,
  autoplay = true,
  pauseOnHover = true,
  draggable = true,
  activeIndex: controlledIndex,
  onActiveChange,
}: CardSwapProps) => {
  const childCards = useMemo(() => {
    if (items && items.length > 0) {
      return items.map((item) => (
        <Card key={item.title}>
          <div className="relative w-full h-full">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4">
              <p className="text-white font-semibold text-base">{item.title}</p>
              {item.subtitle && (
                <p className="text-xs text-cyan-300 mt-0.5">{item.subtitle}</p>
              )}
            </div>
          </div>
        </Card>
      ));
    }
    return Children.toArray(children).filter(isValidElement);
  }, [items, children]);

  const total = childCards.length;
  const [internalIndex, setInternalIndex] = useState(0);
  const currentIndex =
    controlledIndex !== undefined ? controlledIndex % Math.max(total, 1) : internalIndex;

  const [isHovered, setIsHovered] = useState(false);

  const setIndex = useCallback(
    (next: number) => {
      if (total === 0) return;
      const normalized = ((next % total) + total) % total;
      if (controlledIndex === undefined) {
        setInternalIndex(normalized);
      }
      onActiveChange?.(normalized);
    },
    [controlledIndex, onActiveChange, total]
  );

  const nextCard = useCallback(() => {
    setIndex(currentIndex + 1);
  }, [currentIndex, setIndex]);

  useEffect(() => {
    if (!autoplay || total <= 1) return;
    if (pauseOnHover && isHovered) return;

    const timer = window.setInterval(nextCard, delay);
    return () => window.clearInterval(timer);
  }, [autoplay, delay, isHovered, nextCard, pauseOnHover, total]);

  const handlePointerLeave = () => {
    setIsHovered(false);
  };

  if (total === 0) return null;

  const spreadMultiplier = isHovered ? 1 + hoverSpread * 2.5 : 1;
  const maxVisible = Math.min(visibleCards, total);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handlePointerLeave}
      className="relative flex items-center justify-center select-none"
      style={{
        width: "100%",
        maxWidth: typeof width === "number" ? `${width + cardDistance * 2}px` : width,
        height: typeof height === "number" ? `${height + verticalDistance * 2}px` : height,
        perspective: "1200px",
      }}
    >
      {childCards.map((card, i) => {
        const offset = ((i - currentIndex) % total + total) % total;
        const isFront = offset === 0;
        const isVisible = offset < maxVisible;

        const translateX = offset * cardDistance * spreadMultiplier * 0.65;
        const translateY = -offset * verticalDistance * spreadMultiplier * 0.55;
        const translateZ = -offset * depth;
        const scale = Math.max(0.75, 1 - offset * 0.06);
        const opacity = isVisible ? Math.max(0.25, 1 - offset * dim * 0.35) : 0;
        const skewY = isFront ? 0 : -skewAmount * Math.min(offset, 2) * 0.55;

        return (
          <motion.div
            key={i}
            style={{
              width: typeof width === "number" ? `min(100%, ${width}px)` : width,
              height: typeof height === "number" ? `${height}px` : height,
              borderRadius: `${cardRadius}px`,
              zIndex: total - offset,
              transformStyle: "preserve-3d",
              pointerEvents: isVisible ? "auto" : "none",
            }}
            className="absolute left-0 right-0 mx-auto"
            animate={{
              x: translateX,
              y: translateY,
              z: translateZ,
              scale,
              skewY,
              opacity,
            }}
            transition={{
              type: "spring",
              stiffness: 220 * speed,
              damping: Math.max(12, 26 - bounce * 24),
              mass: 0.9,
            }}
            drag={isFront && draggable && total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={(_e, info) => {
              if (Math.abs(info.offset.x) > 55) {
                nextCard();
              }
            }}
            onClick={() => {
              if (!isFront) {
                setIndex(i);
              }
            }}
          >
            <div
              className="w-full h-full overflow-hidden"
              style={{ borderRadius: `${cardRadius}px` }}
            >
              {card}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default CardSwap;
