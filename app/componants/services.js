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
    <section id="services" className="w-full bg-[#111111] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionTitle subtitle="Services" title="Ce que je fais" />

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? MonitorSmartphone;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group bg-[#1a1a1a] p-8 transition-colors duration-300 hover:bg-[#1f1f1f]"
              >
                <Icon
                  size={34}
                  strokeWidth={1.5}
                  className="text-accent-green transition-transform duration-300 group-hover:-translate-y-1"
                />
                <h3 className="mt-6 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">{s.description}</p>
                <span className="mt-6 block h-0.5 w-8 bg-accent-green transition-all duration-300 group-hover:w-16" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
