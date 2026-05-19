"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

interface Props {
  src?: string;
  fallbackSrc?: string;
  alt?: string;
  className?: string;
}

export default function InteractivePortrait({
  src = "/achref-portrait.jpg",
  fallbackSrc = "/placeholder-cyber.svg",
  alt = "Achref Talbi - Portrait",
  className = ""
}: Props) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <div className={`relative h-full w-full ${className}`}>
      <div className="absolute -inset-12 bg-radial-glow blur-3xl opacity-90 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative h-full w-full rounded-3xl glass-red overflow-hidden shadow-glow-red"
      >
        <Image
          src={imgSrc}
          alt={alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
          onError={() => setImgSrc(fallbackSrc)}
        />

        <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-accent-dark/30 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent pointer-events-none" />

        <span className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-accent" />
        <span className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-accent" />
        <span className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-accent" />
        <span className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-accent" />

        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full glass border border-accent/40 text-[10px] tracking-[0.3em] uppercase text-accent-glow">
          Mobile - Full Stack
        </div>

        <div className="absolute bottom-5 left-5 right-5 flex justify-between text-[10px] uppercase tracking-widest text-foreground/70">
          <span>STATUS - ONLINE</span>
          <span className="text-accent">FLUTTER // NODE</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -left-4 top-10 glass px-4 py-3 rounded-xl border border-accent/30 hidden sm:block"
      >
        <div className="text-[10px] uppercase tracking-widest text-foreground/50">
          Stack
        </div>
        <div className="text-sm font-medium">Flutter - GetX - Node.js</div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute -right-4 bottom-16 glass px-4 py-3 rounded-xl border border-accent/30 hidden sm:block"
      >
        <div className="text-[10px] uppercase tracking-widest text-foreground/50">
          Base
        </div>
        <div className="text-sm font-medium">Tunisie - International</div>
      </motion.div>
    </div>
  );
}
