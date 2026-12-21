"use client";

import { motion } from "framer-motion";

// En-tête de section : petit sur-titre, grand titre, trait dégradé sauge & rose.
export default function SectionTitle({ subtitle, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center text-center"
    >
      <span className="text-xs font-medium uppercase tracking-[0.25em] text-accent-rose-dark">
        {subtitle}
      </span>
      <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
      <span className="mt-6 h-12 w-0.5 bg-gradient-to-b from-accent-green via-sage-light to-rose-light" />
    </motion.div>
  );
}
