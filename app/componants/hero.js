"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { Download, Play, User } from "lucide-react";
import { profile, socials } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Heros() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-surface"
    >
      {/* Halos doux vert sauge & rose poudré */}
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-sage-light/30 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-12 h-96 w-96 rounded-full bg-rose-light/45 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/3 h-72 w-72 rounded-full bg-sage-light/25 blur-3xl" />

      {/* Photo de profil (côté droit) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-y-0 right-0 w-full md:w-[55%]"
      >
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`${profile.firstName} ${profile.lastName}`}
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sage-soft via-surface to-rose-soft">
            <User className="h-48 w-48 text-ink/10" strokeWidth={1} />
          </div>
        )}
        {/* Dégradés doux pour fondre la photo dans le fond clair */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-surface to-transparent" />
        <div className="absolute inset-0 bg-surface/65 md:hidden" />
      </motion.div>

      {/* Demi-cercle rose poudré décoratif */}
      <motion.div
        initial={{ x: 120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        className="absolute right-0 top-1/3 hidden h-44 w-22 rounded-l-full bg-rose-light/85 lg:block"
      />

      {/* Texte */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 lg:px-12">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="text-6xl font-bold leading-none text-ink sm:text-7xl lg:text-8xl"
        >
          Hello<span className="text-accent-rose">.</span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-6 flex items-center gap-4"
        >
          <span className="h-0.5 w-10 bg-accent-green" />
          <h2 className="text-2xl font-medium text-ink sm:text-3xl lg:text-4xl">
            Je suis {profile.firstName} {profile.lastName}
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-5 min-h-8 text-lg text-ink-muted sm:text-xl"
        >
          <Typewriter
            options={{
              strings: profile.role,
              autoStart: true,
              loop: true,
              delay: 60,
              deleteSpeed: 30,
            }}
          />
        </motion.div>

        <motion.a
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          href={profile.cv}
          download
          className="mt-10 inline-flex items-center gap-2.5 bg-accent-green px-8 py-4 text-sm font-medium text-white shadow-sm shadow-accent-green/20 transition-colors hover:bg-accent-green-dark"
        >
          <Download size={18} />
          Télécharger mon CV
        </motion.a>
      </div>

      {/* Barre du bas : langue / bouton / réseaux */}
      <div className="absolute inset-x-0 bottom-8 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
        <a
          href="#about"
          aria-label="Découvrir la suite"
          className="absolute left-1/2 -translate-x-1/2"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-sage-light/60" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-white shadow-md shadow-accent-green/25 transition-transform hover:scale-110">
            <Play size={20} fill="currentColor" className="ml-0.5" />
          </span>
        </a>

        
      </div>
    </section>
  );
}

// lucide-react n'inclut plus les logos de marques : on les dessine en SVG.

