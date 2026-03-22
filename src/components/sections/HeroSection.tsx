"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 + 0.3, duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] },
    }),
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08)_0%,transparent_70%)]" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {shouldReduceMotion ? (
          <>
            <p className="font-heading text-gold text-sm md:text-base tracking-[0.3em] uppercase mb-6">
              Premium Personal Training
            </p>
            <h1 className="font-heading text-hero-mobile md:text-hero-desktop font-bold text-text-primary mb-6">
              YOUR BODY.
              <br />
              <span className="text-gold">YOUR RULES.</span>
            </h1>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              結果にコミットする。六本木・渋谷・銀座、
              <br className="hidden md:block" />
              都内3店舗の完全個室パーソナルトレーニングジム。
            </p>
          </>
        ) : (
          <>
            <motion.p
              custom={0}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="font-heading text-gold text-sm md:text-base tracking-[0.3em] uppercase mb-6"
            >
              Premium Personal Training
            </motion.p>
            <motion.h1
              custom={1}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="font-heading text-hero-mobile md:text-hero-desktop font-bold text-text-primary mb-6"
            >
              YOUR BODY.
              <br />
              <span className="text-gold">YOUR RULES.</span>
            </motion.h1>
            <motion.p
              custom={2}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="text-text-secondary text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
            >
              結果にコミットする。六本木・渋谷・銀座、
              <br className="hidden md:block" />
              都内3店舗の完全個室パーソナルトレーニングジム。
            </motion.p>
          </>
        )}

        <motion.div
          custom={3}
          variants={shouldReduceMotion ? undefined : textVariants}
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate={shouldReduceMotion ? undefined : "visible"}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button href="/trial" size="lg">
            無料体験に申し込む
          </Button>
          <Button href="/programs" variant="secondary" size="lg">
            プログラムを見る
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-gold/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-gold rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
