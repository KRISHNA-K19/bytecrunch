"use client";

import React from "react";
import { motion, useReducedMotion, MotionProps } from "framer-motion";

type RevealProps = MotionProps & {
  className?: string;
  delay?: number;
};

export function Reveal({ children, className = "", delay = 0, ...props }: RevealProps) {
  const reduce = useReducedMotion();
  const initial = reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 };
  const transition = reduce ? { duration: 0 } : { duration: 0.45, delay };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Hoverable({ children, className = "", ...props }: MotionProps & { className?: string }) {
  const reduce = useReducedMotion();
  const whileHover = reduce ? {} : { scale: 1.02, y: -2 };
  const whileTap = reduce ? {} : { scale: 0.98 };

  return (
    <motion.div className={className} whileHover={whileHover} whileTap={whileTap} {...props}>
      {children}
    </motion.div>
  );
}
