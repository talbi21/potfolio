"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  href?: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "Rose",
    category: "Mobile multiplateforme",
    description:
      "Application de controle de maison connectee et d'appareils IoT avec Flutter, Bloc, Node.js, MongoDB, Raspberry Pi 4 et TensorFlow.",
    tags: ["Flutter", "Bloc", "Node.js", "IoT"],
    gradient: "from-rose-700/40 via-accent/20 to-black"
  },
  {
    title: "ToyExchange TN",
    category: "Application iOS",
    description:
      "Application iOS publiee sur l'App Store permettant aux parents d'echanger des jouets via SwiftUI, Node.js et MongoDB.",
    tags: ["SwiftUI", "iOS", "Express", "MongoDB"],
    gradient: "from-accent/40 via-rose-900/30 to-black"
  },
  {
    title: "TaskPulse",
    category: "Gestion de taches",
    description:
      "Application de gestion de taches multiplateforme avec Flutter, GetX, Node.js et MongoDB, pensee pour une experience fluide et securisee.",
    tags: ["Flutter", "GetX", "REST API", "MongoDB"],
    gradient: "from-red-800/40 via-black to-accent/30",
    href: "https://www.mssolutions-group.com/"
  },
  {
    title: "Vending Apps",
    category: "Controle materiel",
    description:
      "Trois applications Flutter pour distributeurs automatiques avec method channels Kotlin, RS232, WebSocket et synchronisation Node.js.",
    tags: ["Flutter", "Kotlin", "RS232", "WebSocket"],
    gradient: "from-accent-dark via-accent/30 to-black",
    href: "https://www.linkedin.com/company/inovtech-engineering/mycompany/"
  },
  {
    title: "BookCar",
    category: "Mobile app",
    description:
      "Contribution a l'application BookCar chez MOSOFTY, avec Flutter, GetX, integration API et amelioration de l'experience utilisateur.",
    tags: ["Flutter", "GetX", "Git", "Jira"],
    gradient: "from-rose-600/40 via-accent/20 to-black",
    href: "https://www.linkedin.com/company/mosofty/"
  },
  {
    title: "Gettguard",
    category: "Reservation securite",
    description:
      "Application de reservation de services de securite construite en React Native avec Symfony et MySQL pendant le stage SOFTT365.",
    tags: ["React Native", "Symfony", "MySQL"],
    gradient: "from-red-950/60 via-accent/20 to-black",
    href: "https://www.linkedin.com/company/softt-365/"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-accent">
              {"// Projets"}
            </span>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold">
              Realisations <span className="text-gradient-red">selectionnees</span>
            </h2>
          </div>
          <p className="text-foreground/60 max-w-md">
            Des projets issus du CV, entre applications mobiles, backend,
            temps reel et integration materielle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.href ?? "#"}
              target={p.href && p.href !== "#" ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              className="group relative rounded-2xl glass overflow-hidden flex flex-col hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-glow-soft"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient}`}
              >
                <div className="absolute inset-0 opacity-30 grid-bg" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-7xl font-bold tracking-tight text-white/10 group-hover:text-white/20 transition-colors">
                    {p.title
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
                <span className="absolute top-3 left-3 h-4 w-4 border-t border-l border-accent/60" />
                <span className="absolute top-3 right-3 h-4 w-4 border-t border-r border-accent/60" />
                <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-accent/60" />
                <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent/60" />
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/70">
                  {p.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 h-10 w-10 rounded-full glass-red flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                </div>
              </div>

              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl">{p.title}</h3>
                  <ExternalLink className="h-4 w-4 text-foreground/40 group-hover:text-accent transition-colors flex-shrink-0 mt-1" />
                </div>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {p.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full glass-red text-accent-glow"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
