"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!hover || shouldReduceMotion) {
    return (
      <div
        className={`bg-background-card rounded-lg border border-white/5 ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={`bg-background-card rounded-lg border border-white/5 ${className}`}
      whileHover={{
        scale: 1.03,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
    >
      {children}
    </motion.div>
  );
}
