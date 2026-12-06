"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WHY_CHOOSE_ITEMS } from "@/data/cineflow";

export function WhyChoose() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-cineflow"
      className="border-b border-hairline py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
              Why Choose CineFlow
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-ink sm:text-5xl">
              Disciplined craft.{" "}
              <span className="italic font-normal text-accent">
                Honest collaboration.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted">
              We focus on clear communication, cohesive execution, and work that
              respects your audience&apos;s intelligence—without empty hype or
              inflated promises.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-hairline border-y border-hairline">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 12 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                  }}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-accent sm:col-span-2">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-ink sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted sm:col-span-6">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
