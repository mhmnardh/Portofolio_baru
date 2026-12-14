"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "../hooks/use-prefers-reduced-motion";

function ScrollWord({ word, progress, index, total, prefersReducedMotion }: { word: string; progress: MotionValue<number>; index: number; total: number; prefersReducedMotion: boolean }) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.22, 1]);

  return <motion.span style={{ opacity: prefersReducedMotion ? 1 : opacity }}>{word}</motion.span>;
}

export default function ScrollWordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.4"],
  });
  const words = text.trim().split(/\s+/);

  return (
    <span ref={ref} className="scroll-word-reveal">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && " "}
          <ScrollWord word={word} progress={scrollYProgress} index={index} total={words.length} prefersReducedMotion={prefersReducedMotion} />
        </Fragment>
      ))}
    </span>
  );
}
