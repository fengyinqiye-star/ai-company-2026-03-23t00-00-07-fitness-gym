"use client";

import { useState, ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface TabsProps {
  items: { id: string; label: string }[];
  children: (activeId: string) => ReactNode;
  defaultIndex?: number;
}

export default function Tabs({ items, children, defaultIndex = 0 }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const shouldReduceMotion = useReducedMotion();
  const activeId = items[activeIndex].id;

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActiveIndex(index)}
            className={`px-5 py-2.5 font-heading text-sm tracking-wide rounded transition-all duration-300 ${
              activeIndex === index
                ? "bg-gold text-background font-bold"
                : "border border-white/20 text-text-secondary hover:border-gold hover:text-gold"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {shouldReduceMotion ? (
          <div key={activeId}>{children(activeId)}</div>
        ) : (
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children(activeId)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
