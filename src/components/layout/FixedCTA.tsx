"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function FixedCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-background/95 backdrop-blur-md border-t border-gold/30 p-3">
        <Link
          href="/trial"
          className="block w-full py-3 bg-gold text-background font-bold text-center font-heading tracking-wide rounded hover:bg-gold-light transition-all animate-gold-glow"
        >
          無料体験に申し込む
        </Link>
      </div>
    </div>
  );
}
