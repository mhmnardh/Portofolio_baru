"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";

type MotionRevealProps = {
  as?: "article" | "div";
  children: React.ReactNode;
  className: string;
  delay?: number;
};

export default function MotionReveal({ as = "div", children, className, delay = 0 }: MotionRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const revealProps = {
    initial: prefersReducedMotion ? false : { opacity: 0, y: 15 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: prefersReducedMotion ? { duration: 0 } : { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] as const },
  };

  if (as === "article") {
    return (
      <motion.article className={className} {...revealProps}>
        {children}
      </motion.article>
    );
  }

  return (
    <motion.div className={className} {...revealProps}>
      {children}
    </motion.div>
  );
}
