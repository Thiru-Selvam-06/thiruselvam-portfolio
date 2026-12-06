"use client";

import { motion, type Transition } from "framer-motion";
import React, { Children, isValidElement } from "react";

type AnimatedContentProps = {
  children: React.ReactNode;
  distance?: number;
  direction?: "vertical" | "horizontal";
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  blur?: number;
  stagger?: number;
  threshold?: number;
  delay?: number;
  className?: string;
};

const EASE_MAP: Record<string, [number, number, number, number]> = {
  "power3.out": [0.22, 1, 0.36, 1],
  "power2.out": [0.25, 0.46, 0.45, 0.94],
  "power4.out": [0.16, 1, 0.3, 1],
  "ease.out": [0, 0, 0.2, 1],
};

export const AnimatedContent = ({
  children,
  distance = 100,
  direction = "vertical",
  reverse = false,
  duration = 0.8,
  ease = "power3.out",
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  stagger = 0.08,
  threshold = 0.1,
  delay = 0,
  className = "",
}: AnimatedContentProps) => {
  const offset = reverse ? -distance : distance;
  const cubicEase = EASE_MAP[ease] ?? [0.22, 1, 0.36, 1];
  const childArray = Children.toArray(children).filter(
    (child) => isValidElement(child) || typeof child === "string"
  );

  const initialState = {
    x: direction === "horizontal" ? offset : 0,
    y: direction === "vertical" ? offset : 0,
    opacity: animateOpacity ? initialOpacity : 1,
    scale,
    ...(blur > 0 ? { filter: `blur(${blur}px)` } : {}),
  };

  const targetState = {
    x: 0,
    y: 0,
    opacity: 1,
    scale: 1,
    ...(blur > 0 ? { filter: "blur(0px)" } : {}),
  };

  if (childArray.length <= 1) {
    const transition: Transition = {
      duration,
      delay,
      ease: cubicEase,
    };

    return (
      <motion.div
        initial={initialState}
        whileInView={targetState}
        viewport={{ once: true, amount: threshold }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: threshold }}
      className={className}
    >
      {childArray.map((child, idx) => (
        <motion.div
          key={idx}
          variants={{
            hidden: initialState,
            visible: {
              ...targetState,
              transition: {
                duration,
                delay: delay + idx * stagger,
                ease: cubicEase,
              },
            },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default AnimatedContent;
