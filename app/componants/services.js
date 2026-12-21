"use client";

import { motion } from "framer-motion";
import { MonitorSmartphone, Smartphone } from "lucide-react";
import SectionTitle from "./sectionTitle";
import { services } from "../data/portfolio";

const icons = {
  web: MonitorSmartphone,
  mobile: Smartphone,
};

export default function Services() {
  return (
    <section id="services" className="w-full bg-surface-alt py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionTitle subtitle="Services" title="Ce que je fais" />

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? MonitorSmartphone;
            const isRose = i % 2 === 1;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`group border border-ink/8 bg-white p-8 shadow-sm shadow-ink/4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:shadow-ink/6 ${
                  isRose ? "hover:border-rose-light" : "hover:border-sage-light"
                }`}
              >
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-lg transition-transform duration-300 group-hover:-translate-y-1 ${
                    isRose
                      ? "bg-rose-soft text-accent-rose-dark"
                      : "bg-sage-soft text-accent-green"
                  }`}
                >
                  <Icon size={28} strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{s.description}</p>
                <span
                  className={`mt-6 block h-0.5 w-8 transition-all duration-300 group-hover:w-16 ${
                    isRose ? "bg-accent-rose" : "bg-accent-green"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
