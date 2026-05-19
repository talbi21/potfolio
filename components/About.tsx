"use client";

import { motion } from "framer-motion";
import { Code2, Database, Server, Smartphone } from "lucide-react";

const highlights = [
  {
    icon: Smartphone,
    title: "Mobile Flutter",
    desc: "Applications Android, iOS et multiplateformes avec Flutter, GetX et Bloc."
  },
  {
    icon: Server,
    title: "Backend Node.js",
    desc: "APIs REST, WebSocket et services Express integres aux apps mobiles."
  },
  {
    icon: Database,
    title: "Data & Sync",
    desc: "MongoDB, SQL, SQLite, Firebase et synchronisation temps reel."
  },
  {
    icon: Code2,
    title: "Native Integration",
    desc: "Kotlin, Java, Swift et method channels pour connecter le materiel."
  }
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="container grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">
            {"// Profil"}
          </span>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            Ingenieur mobile full-stack oriente{" "}
            <span className="text-gradient-red">performance produit</span>
          </h2>
          <p className="mt-6 text-foreground/70 leading-relaxed">
            Je suis Achref Talbi, ingenieur mobile full-stack avec 2 ans
            d&apos;experience dans le developpement Flutter et l&apos;integration backend.
            Je cree des applications performantes, evolutives et conviviales,
            avec une attention forte portee a la gestion d&apos;etat, a l&apos;UI/UX et a
            la fiabilite des integrations.
          </p>
          <p className="mt-4 text-foreground/70 leading-relaxed">
            Mon experience couvre le front-end mobile, les services backend, les
            APIs REST, WebSocket, MongoDB, Firebase, ainsi que les integrations
            natives Kotlin, Java et Swift. J&apos;aime resoudre des problemes
            complexes et rester proche des technologies mobiles emergentes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative glass rounded-2xl p-6 hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-glow-soft"
            >
              <div className="absolute inset-px rounded-2xl bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="h-11 w-11 rounded-xl flex items-center justify-center glass-red mb-4">
                <h.icon className="h-5 w-5 text-accent" />
              </div>
              <div className="font-display text-lg">{h.title}</div>
              <p className="text-sm text-foreground/60 mt-1.5 leading-relaxed">
                {h.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
