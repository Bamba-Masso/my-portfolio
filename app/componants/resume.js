"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionTitle from "./sectionTitle";
import { resume } from "../data/portfolio";

export default function Resume() {
  return (
    <section id="resume" className="w-full bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionTitle
          subtitle={resume.subtitle}
          title={
            <>
              Mon Parcours<span className="text-accent-rose">.</span>
            </>
          }
        />

        <Tabs defaultValue={resume.tabs[0].value} className="mt-12 gap-12">
          <TabsList className="mx-auto h-auto flex-wrap gap-3 rounded-none bg-transparent p-0">
            {resume.tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="h-auto flex-none cursor-pointer rounded-none border border-ink/10 bg-white px-6 py-2.5 text-sm text-ink-muted hover:border-sage-light hover:text-ink data-active:border-accent-green data-active:bg-accent-green data-active:text-white data-active:shadow-none"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {resume.tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              {tab.skills ? <Skills groups={tab.skills} /> : <Columns columns={tab.columns} />}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

/* ---------- Colonnes avec timeline (Formation, Expérience, Certificats) ---------- */

function Columns({ columns }) {
  const single = columns.length === 1;

  return (
    <div className={single ? "mx-auto max-w-2xl" : "grid gap-12 lg:grid-cols-2 lg:gap-8"}>
      {columns.map((col, colIndex) => {
        // Comme dans le modèle : timeline à gauche pour la 1re colonne, à droite pour la 2e.
        const side = !single && colIndex === 1 ? "right" : "left";
        const isRose = !single && colIndex === 1;
        return (
          <div key={col.title}>
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8 text-xl font-semibold text-ink sm:text-2xl"
            >
              {col.title}
            </motion.h3>

            <div
              className={`relative flex flex-col gap-8 ${
                side === "left" ? "pl-8 sm:pl-12" : "pl-8 sm:pl-12 lg:pl-0 lg:pr-12"
              }`}
            >
              {/* Ligne verticale */}
              <span
                className={`absolute inset-y-0 w-0.5 ${
                  isRose ? "bg-rose-light" : "bg-sage-light"
                } ${side === "left" ? "left-0" : "left-0 lg:left-auto lg:right-0"}`}
              />
              {col.items.map((item, i) => (
                <TimelineCard
                  key={item.title}
                  item={item}
                  side={side}
                  index={i}
                  isRose={isRose}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TimelineCard({ item, side, index, isRose }) {
  const dotBg = isRose ? "bg-accent-rose" : "bg-accent-green";
  const placeText = isRose ? "text-accent-rose-dark" : "text-accent-green";
  const badgeStyle = isRose
    ? "bg-rose-soft text-accent-rose-dark"
    : "bg-sage-soft text-accent-green";

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.5, ease: "easeOut" }}
      className="relative"
    >
      {/* Point + connecteur vers la ligne */}
      <span
        className={`absolute top-10 flex items-center ${
          side === "left"
            ? "-left-8 sm:-left-12"
            : "-left-8 sm:-left-12 lg:left-auto lg:-right-12 lg:flex-row-reverse"
        }`}
      >
        {/* Le point (12px) est centré sur la ligne (2px) : décalage de 5px */}
        <span
          className={`-ml-1.25 h-3 w-3 shrink-0 rounded-full ${dotBg} ${
            side === "right" ? "lg:-mr-1.25 lg:ml-0" : ""
          }`}
        />
        <span className={`h-0.5 w-[25px] sm:w-[41px] ${isRose ? "bg-rose-light" : "bg-sage-light"}`} />
      </span>

      <div
        className={`border border-ink/8 bg-white p-6 shadow-sm shadow-ink/4 transition-all duration-300 hover:shadow-md hover:shadow-ink/6 sm:p-7 ${
          isRose ? "hover:border-rose-light" : "hover:border-sage-light"
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h4 className="text-base font-semibold text-ink sm:text-lg">{item.title}</h4>
          {item.badge && (
            <span className={`px-2.5 py-1 text-xs font-medium ${badgeStyle}`}>{item.badge}</span>
          )}
        </div>
        <p className={`mt-1 text-sm font-medium ${placeText}`}>{item.place}</p>

        {item.description && (
          <p className="mt-4 text-sm leading-6 text-ink-muted">{item.description}</p>
        )}

        {item.points && (
          <ul className="mt-4 space-y-2">
            {item.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-sm leading-6 text-ink-muted">
                <span className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotBg}`} />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

/* ---------- Onglet Compétences ---------- */

function Skills({ groups }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {groups.map((group, i) => {
        const isRose = i % 2 === 1;
        return (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i, duration: 0.5, ease: "easeOut" }}
            className="border border-ink/8 bg-white p-6 shadow-sm shadow-ink/4 sm:p-8"
          >
            <h4 className="flex items-center gap-3 text-lg font-semibold text-ink">
              <span className={`h-0.5 w-6 ${isRose ? "bg-accent-rose" : "bg-accent-green"}`} />
              {group.title}
            </h4>

            <ul className="mt-6 space-y-5">
              {group.items.map((skill, j) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  delay={0.08 * i + 0.06 * j}
                  isRose={isRose}
                />
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}

function SkillBar({ skill, delay, isRose }) {
  const level = Math.min(100, Math.max(0, skill.level));

  return (
    <li>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-ink">{skill.name}</span>
        <span className={`text-xs font-medium ${isRose ? "text-accent-rose-dark" : "text-accent-green"}`}>
          {level}%
        </span>
      </div>
      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
        role="progressbar"
        aria-label={skill.name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ delay: 0.2 + delay, duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${
            isRose
              ? "bg-gradient-to-r from-accent-rose to-rose-light"
              : "bg-gradient-to-r from-accent-green to-sage-light"
          }`}
        />
      </div>
    </li>
  );
}
