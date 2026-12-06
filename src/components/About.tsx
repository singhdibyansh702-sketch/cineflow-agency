"use client";

import { motion, useReducedMotion } from "framer-motion";

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-hairline py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
              About CineFlow
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-medium text-ink sm:text-4xl">
              Creativity, technology, and strategy in one studio.
            </h2>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            <p className="font-serif text-2xl leading-relaxed font-normal text-ink sm:text-3xl">
              CineFlow is a digital creative agency built for creators,
              startups, and businesses that care about how they are perceived.
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Too often, brands split their video editing, web engineering,
              visual hooks, and social presence across disconnected freelancers.
              We bring all four disciplines under one roof—combining cinematic
              craft, clean web architecture, and deliberate social strategy so
              every touchpoint speaks the same visual language.
            </p>
            <div className="mt-10 grid gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  For Creators
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  YouTubers and influencers building recognizable, lasting
                  channels.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  For Startups
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Founders launching crisp digital flagships and product
                  campaigns.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  For Businesses
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Growing and established brands elevating their online
                  presence.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
