"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export function FinalCTA() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-hairline py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
            CineFlow Studio
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight font-medium text-ink sm:text-6xl">
            Ready to Make Something{" "}
            <span className="italic font-normal text-accent">Exceptional?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Let&apos;s turn your next idea into something impactful.
          </p>
          <div className="mt-9 flex justify-center">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-sm font-medium tracking-wide text-surface transition-all duration-200 hover:bg-accent hover:text-accent-contrast"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
