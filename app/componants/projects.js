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
    <section id="portfolio" className="w-full bg-[#111111] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionTitle
          subtitle="Portfolio"
          title={
            <>
              Mes Projets<span className="text-accent-green">.</span>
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
      className="group flex flex-col bg-[#1a1a1a]"
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative aspect-video w-full cursor-pointer overflow-hidden"
        aria-label={`Voir la vidéo du projet ${project.title}`}
      >
        <Thumbnail project={project} />
        {/* Survol : bouton play */}
        <span className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-white transition-transform duration-300 group-hover:scale-110">
            <Play size={20} fill="currentColor" className="ml-0.5" />
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-medium uppercase tracking-widest text-accent-green">
          {project.category}
        </span>
        <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-white/55">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="bg-[#2b2b2b] px-2.5 py-1 text-xs text-white/70">
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="mt-6 inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-accent-green"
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
    <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0f2a20] via-[#161616] to-[#111111] transition-transform duration-500 group-hover:scale-105">
      <span className="text-3xl font-bold tracking-tight text-white/90">
        {project.title}
        <span className="text-accent-green">.</span>
      </span>
    </span>
  );
}

/* ---------- Modale ---------- */

function ProjectModal({ project }) {
  return (
    <DialogContent
      showCloseButton={false}
      overlayClassName="bg-black/80"
      className="max-h-[90vh] gap-0 overflow-y-auto rounded-none bg-[#161616] p-0 text-white ring-white/10 sm:max-w-4xl"
    >
      {/* Vidéo */}
      <div className="relative aspect-video w-full bg-black">
        <ProjectVideo project={project} />
      </div>

      <DialogClose
        className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-accent-green"
        aria-label="Fermer"
      >
        <X size={18} />
      </DialogClose>

      {/* Détails */}
      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_220px]">
        <div>
          <span className="text-xs font-medium uppercase tracking-widest text-accent-green">
            {project.category}
          </span>
          <DialogTitle className="mt-2 text-2xl font-semibold text-white">
            {project.title}
          </DialogTitle>
          {project.context && <p className="mt-1 text-sm text-white/50">{project.context}</p>}

          <DialogDescription className="mt-5 text-sm leading-7 text-white/65">
            {project.description}
          </DialogDescription>

          {project.features?.length > 0 && (
            <>
              <h4 className="mt-6 text-sm font-semibold text-white">Fonctionnalités</h4>
              <ul className="mt-3 space-y-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm leading-6 text-white/65">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-green" />
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="space-y-6 md:border-l md:border-white/10 md:pl-8">
          <div>
            <h4 className="text-sm font-semibold text-white">Technologies</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="bg-[#2b2b2b] px-2.5 py-1 text-xs text-white/75">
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
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-accent-green hover:text-accent-green"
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
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0f2a20] via-[#161616] to-[#111111] text-white/50">
        <VideoOff size={36} strokeWidth={1.5} />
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
