"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Cpu,
  Smartphone,
  Workflow
} from "lucide-react";

const experiences = [
  {
    icon: Cpu,
    role: "Developpeur Flutter",
    company: "Inovtech",
    summary:
      "Developpement de trois applications Flutter pour le controle de distributeurs automatiques, la gestion des operateurs et l'interaction utilisateur.",
    details:
      "Method channels Kotlin, controle RS232, WebSocket, backend Node.js et gestion d'etat GetX.",
    href: "https://www.linkedin.com/company/inovtech-engineering/mycompany/"
  },
  {
    icon: Smartphone,
    role: "Developpeur Flutter",
    company: "MOSOFTY",
    summary:
      "Contribution a l'application BookCar avec une experience utilisateur fluide, intuitive et optimisee.",
    details: "Flutter, GetX, integration API, Git, Jira et travail en equipe agile.",
    href: "https://www.linkedin.com/company/mosofty/"
  },
  {
    icon: Workflow,
    role: "Developpeur Full Stack",
    company: "MS SOLUTION",
    summary:
      "Developpement de TaskPulse, une application de gestion de taches multiplateforme.",
    details:
      "Flutter, GetX, Node.js, MongoDB, APIs REST, securisation des donnees et optimisation backend.",
    href: "https://www.mssolutions-group.com/"
  },
  {
    icon: Briefcase,
    role: "Stagiaire Developpeur Mobile",
    company: "SOFTT365",
    summary:
      "Developpement de Gettguard, une application de reservation de services de securite.",
    details: "React Native, Symfony, MySQL et maintenance de l'experience mobile.",
    href: "https://www.linkedin.com/company/softt-365/"
  },
  {
    icon: Building2,
    role: "Stagiaire Developpeur Mobile",
    company: "MONRESTO",
    summary:
      "Amelioration d'une application mobile Kotlin et ajout de nouvelles fonctionnalites.",
    details:
      "Optimisation d'architecture, integration backend et amelioration de la maintenabilite.",
    href: "https://www.linkedin.com/company/monresto/about/"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">
            {"// Experience"}
          </span>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold">
            Parcours <span className="text-gradient-red">professionnel</span>
          </h2>
          <p className="mt-4 text-foreground/60">
            Des missions orientees mobile, backend, temps reel et integration
            avec des environnements produits concrets.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {experiences.map((item, i) => (
            <motion.a
              key={`${item.company}-${item.role}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative glass rounded-2xl p-7 overflow-hidden hover:border-accent/40 transition-all hover:-translate-y-1"
            >
              <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center glass-red mb-5 group-hover:animate-pulse-glow">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <div className="text-xs uppercase tracking-[0.24em] text-accent-glow mb-2">
                  {item.company}
                </div>
                <h3 className="font-display text-xl">{item.role}</h3>
                <p className="text-sm text-foreground/60 mt-3 leading-relaxed">
                  {item.summary}
                </p>
                <p className="text-sm text-foreground/45 mt-3 leading-relaxed">
                  {item.details}
                </p>

                <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/40 group-hover:text-accent transition-colors">
                  <span>Voir l&apos;entreprise</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
