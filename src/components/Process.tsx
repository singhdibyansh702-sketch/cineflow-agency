"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/cineflow";

export function Process() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="border-b border-hairline py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
            Our Process
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-ink sm:text-5xl">
            Four clear stages from{" "}
            <span className="italic font-normal text-accent">
              brief to delivery.
            </span>
          </h2>
        </div>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
              }}
              className="relative flex flex-col justify-between rounded-2xl border border-hairline bg-surface-elevated p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                    Step {item.step}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-accent/60"
                  />
                </div>
                <h3 className="mt-6 font-serif text-3xl font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="mt-8 h-px w-full bg-hairline"
              />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
