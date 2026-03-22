"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/data/navigation";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg lg:hidden"
        >
          <nav
            className="flex flex-col items-center justify-center h-full gap-8"
            aria-label="Mobile navigation"
          >
            {navItems.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 + 0.1 }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="text-2xl font-heading font-bold text-text-primary hover:text-gold tracking-wider transition-colors"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navItems.length * 0.05 + 0.1 }}
            >
              <Link
                href="/trial"
                onClick={onClose}
                className="mt-4 px-8 py-3 bg-gold text-background font-bold text-lg font-heading tracking-wide rounded hover:bg-gold-light transition-all"
              >
                体験申込
              </Link>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
