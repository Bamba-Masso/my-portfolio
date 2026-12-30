"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, Play, VideoOff, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import SectionTitle from "./sectionTitle";
import { projects } from "../data/portfolio";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const openProject = (project) => {
    setSelected(project);
    setOpen(true);
  };

  return (
    <section id="portfolio" className="w-full bg-surface-alt py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionTitle
          subtitle="Portfolio"
          title={
            <>
              Mes Projets<span className="text-accent-rose">.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              onOpen={() => openProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Une seule modale, remplie avec le projet sélectionné */}
      <Dialog open={open} onOpenChange={setOpen}>
        {selected && <ProjectModal project={selected} />}
      </Dialog>
    </section>
  );
}

/* ---------- Carte ---------- */

function ProjectCard({ project, index, onOpen }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: 0.1 * index, duration: 0.6, ease: "easeOut" }}
      className="group flex flex-col border border-ink/8 bg-white shadow-sm shadow-ink/4 transition-shadow duration-300 hover:shadow-md hover:shadow-ink/8"
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative aspect-video w-full cursor-pointer overflow-hidden"
        aria-label={`Voir la vidéo du projet ${project.title}`}
      >
        <Thumbnail project={project} />
        {/* Survol : bouton play */}
        <span className="absolute inset-0 flex items-center justify-center bg-ink/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-white shadow-md transition-transform duration-300 group-hover:scale-110">
            <Play size={20} fill="currentColor" className="ml-0.5" />
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-medium uppercase tracking-widest text-accent-rose-dark">
          {project.category}
        </span>
        <h3 className="mt-2 text-lg font-semibold text-ink">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-ink-muted">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <span
              key={tech}
              className={`px-2.5 py-1 text-xs font-medium ${
                i % 2 === 0
                  ? "bg-sage-soft text-accent-green"
                  : "bg-rose-soft text-accent-rose-dark"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-green"
        >
          Voir le projet
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.article>
  );
}

function Thumbnail({ project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  // Visuel par défaut quand il n'y a pas encore de capture
  return (
    <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sage-light/65 via-surface to-rose-light/65 transition-transform duration-500 group-hover:scale-105">
      <span className="text-3xl font-bold tracking-tight text-ink">
        {project.title}
        <span className="text-accent-rose">.</span>
      </span>
    </span>
  );
}

/* ---------- Modale ---------- */

function ProjectModal({ project }) {
  const features = project.features?.filter((f) => f?.trim()) ?? [];

  return (
    <DialogContent
      showCloseButton={false}
      overlayClassName="bg-ink/50 backdrop-blur-xs"
      className="max-h-[90vh] gap-0 overflow-y-auto rounded-none bg-white p-0 text-ink ring-ink/10 sm:max-w-4xl"
    >
      {/* Vidéo */}
      <div className="relative aspect-video w-full bg-surface-alt">
        <ProjectVideo project={project} />
      </div>

      <DialogClose
        className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/85 text-ink shadow-sm transition-colors hover:bg-accent-green hover:text-white"
        aria-label="Fermer"
      >
        <X size={18} />
      </DialogClose>

      {/* Détails */}
      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_220px]">
        <div>
          <span className="text-xs font-medium uppercase tracking-widest text-accent-rose-dark">
            {project.category}
          </span>
          <DialogTitle className="mt-2 text-2xl font-semibold text-ink">
            {project.title}
          </DialogTitle>
          {project.context && <p className="mt-1 text-sm text-ink-soft">{project.context}</p>}

          <DialogDescription className="mt-5 text-sm leading-7 text-ink-muted">
            {project.description}
          </DialogDescription>

          {features.length > 0 && (
            <>
              <h4 className="mt-6 text-sm font-semibold text-ink">Fonctionnalités</h4>
              <ul className="mt-3 space-y-2">
                {features.map((f, i) => (
                  <li key={`${f}-${i}`} className="flex gap-2.5 text-sm leading-6 text-ink-muted">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-green" />
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="space-y-6 md:border-l md:border-ink/10 md:pl-8">
          <div>
            <h4 className="text-sm font-semibold text-ink">Technologies</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span
                  key={tech}
                  className={`px-2.5 py-1 text-xs font-medium ${
                    i % 2 === 0
                      ? "bg-sage-soft text-accent-green"
                      : "bg-rose-soft text-accent-rose-dark"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.github || project.demo) && (
            <div className="flex flex-col gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-accent-green px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-green-dark"
                >
                  <ExternalLink size={16} />
                  Voir en ligne
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-ink/20 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent-green hover:text-accent-green"
                >
                  <Code2 size={16} />
                  Code source
                </a>
              )}
            </div>
          )}
        </aside>
      </div>
    </DialogContent>
  );
}

// Transforme un lien YouTube / Vimeo en lien intégrable, sinon renvoie null.
function toEmbedUrl(url) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return null;
}

function ProjectVideo({ project }) {
  if (!project.video) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-sage-light/60 via-surface to-rose-light/60 text-ink-muted">
        <VideoOff size={36} strokeWidth={1.5} className="text-accent-green" />
        <p className="text-sm">Vidéo de démonstration bientôt disponible</p>
      </div>
    );
  }

  const embed = toEmbedUrl(project.video);
  if (embed) {
    return (
      <iframe
        src={embed}
        title={`Démo du projet ${project.title}`}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <video
      src={project.video}
      poster={project.image ?? undefined}
      controls
      autoPlay
      playsInline
      preload="metadata"
      className="absolute inset-0 h-full w-full object-contain"
    >
      Ton navigateur ne peut pas lire cette vidéo.
    </video>
  );
}
