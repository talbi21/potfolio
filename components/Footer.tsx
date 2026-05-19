"use client";

import { Cpu } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 mt-20">
      <div className="container py-12 grid md:grid-cols-3 gap-8 items-center">
        <div className="flex items-center gap-2">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg glass-red">
            <Cpu className="h-5 w-5 text-accent" />
          </span>
          <span className="font-display text-base tracking-[0.18em] uppercase">
            Achref<span className="text-accent">.T</span>
          </span>
        </div>

        <p className="text-sm text-foreground/50 text-center">
          &copy; {year} Achref Talbi. Mobile full-stack engineering.
        </p>

        <div className="md:text-right text-sm text-foreground/50">
          <a href="#hero" className="hover:text-accent transition-colors">
            Retour en haut
          </a>
        </div>
      </div>
    </footer>
  );
}
