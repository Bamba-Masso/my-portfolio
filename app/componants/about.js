"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import SectionTitle from "./sectionTitle";
import { about, profile } from "../data/portfolio";

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { delay, duration: 0.6, ease: "easeOut" },
});

export default function About() {
  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <section id="about" className="w-full bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionTitle subtitle="Biographie" title="Qui suis-je ?" />

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-2">
          {/* Photo */}
          <motion.div {...inView()} className="relative mx-auto w-full max-w-md">
            {/* Grille de points décorative sauge */}
            <div
              className="absolute -left-8 -top-8 h-28 w-28 opacity-80"
              style={{
                backgroundImage:
                  "radial-gradient(var(--color-sage-light) 2px, transparent 2px)",
                backgroundSize: "14px 14px",
              }}
            />
            {/* Cadre décalé rose poudré */}
            <div className="absolute -bottom-5 -right-5 h-full w-full bg-rose-light/70" />

            <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-sage-soft via-surface to-rose-soft/60">
              <Image
                src={about.image}
                alt={fullName}
                fill
                sizes="(min-width: 1024px) 448px, 90vw"
                className="object-cover object-top transition duration-500 hover:scale-[1.02]"
              />
            </div>

            {/* Petit cercle vert sauge */}
            <span className="absolute -bottom-9 -right-9 h-7 w-7 rounded-full border-2 border-accent-green" />
          </motion.div>

          {/* Texte */}
          <div>
            <motion.span {...inView(0.1)} className="block text-sm font-medium text-accent-green">
              À propos de moi
            </motion.span>
            <motion.h3
              {...inView(0.15)}
              className="mt-3 text-2xl font-semibold text-ink sm:text-3xl"
            >
              {profile.role[0]}
            </motion.h3>

            <motion.div {...inView(0.2)} className="mt-5 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-sm leading-7 text-ink-muted sm:text-base">
                  {p}
                </p>
              ))}
            </motion.div>

            {/* Cartes d'infos */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {about.details.map((d, i) => (
                <motion.div
                  key={d.label}
                  {...inView(0.25 + i * 0.08)}
                  className={`border-l-2 bg-surface px-5 py-4 ${
                    i % 2 === 0 ? "border-sage-light" : "border-rose-light"
                  }`}
                >
                  <p className="text-sm font-medium text-ink">{d.label}</p>
                  <p className="mt-1 text-sm text-ink-muted">{d.value}</p>
                </motion.div>
              ))}
            </div>

            {profile.cv && (
              <motion.a
                {...inView(0.5)}
                href={profile.cv}
                download
                className="mt-8 inline-flex items-center gap-2.5 bg-accent-green px-7 py-3.5 text-sm font-medium text-white shadow-sm shadow-accent-green/20 transition-colors hover:bg-accent-green-dark"
              >
                <Download size={18} />
                Télécharger mon CV
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
