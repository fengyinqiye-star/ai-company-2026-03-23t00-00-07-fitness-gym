"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { fadeInUp, viewportConfig } from "@/lib/animations";

interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export default function FadeInUp({
  children,
  delay = 0,
  duration,
  y,
  className,
}: FadeInUpProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: y ?? 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: duration ?? 0.6,
            delay,
            ease: [0.25, 0.1, 0.25, 1.0],
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={className}
    >
      {children}
    </motion.div>
  );
}
