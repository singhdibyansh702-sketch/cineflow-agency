"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ServiceCategory,
} from "@/data/cineflow";

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<
    "All Projects" | ServiceCategory
  >("All Projects");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "All Projects"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  return (
    <section
      id="work"
      className="border-b border-hairline py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
              Our Work · Concept Showcase
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-ink sm:text-5xl">
              Selected{" "}
              <span className="italic font-normal text-accent">
                Concept Projects.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Each piece below is an original CineFlow concept project crafted to
            demonstrate our visual standards, pacing, and technical execution
            across all four services.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter concept projects by service"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 sm:text-sm cursor-pointer ${
                  isActive
                    ? "border-accent bg-ink text-surface"
                    : "border-hairline bg-surface-elevated text-ink-muted hover:border-accent hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.24),
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-elevated transition-colors duration-300 hover:border-accent"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-pure-black">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-full border border-gold/40 bg-pure-black/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
                  {project.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    <span>{project.category}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-2xl font-medium text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {project.format}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-hairline pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent cursor-pointer"
                  >
                    <span>Inspect Concept Brief</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Native <dialog> for Concept Project Brief */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedProject(null);
        }}
        aria-labelledby="concept-modal-title"
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-hairline bg-surface-elevated p-0 text-ink shadow-2xl backdrop:bg-pure-black/75 backdrop:backdrop-blur-sm"
      >
        {selectedProject && (
          <div className="overflow-hidden">
            <div className="relative aspect-[16/9] w-full bg-pure-black">
              <Image
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close concept project brief"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-pure-black/80 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="absolute top-4 left-4 rounded-full border border-gold/40 bg-pure-black/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory">
                {selectedProject.label}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {selectedProject.category} · {selectedProject.format}
              </p>
              <h1
                id="concept-modal-title"
                className="mt-2 font-serif text-3xl font-medium text-ink"
              >
                {selectedProject.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-6 rounded-xl border border-hairline bg-surface-subtle p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Creative Direction
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {selectedProject.creativeDirection}
                </p>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  Concept Deliverables
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {selectedProject.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
                <p className="font-mono text-[11px] text-ink-muted">
                  Original CineFlow Concept Study
                </p>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent hover:text-accent-contrast"
                >
                  <span>Request Similar Direction</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
