"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle architectural radial ambience — no neon, no heavy gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-45"
        style={{
          background:
            "radial-gradient(60% 50% at 75% 20%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              {...fadeUp(0)}
              className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-accent"
            >
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              Your Vision. Our Edit.
            </motion.p>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-6 font-serif text-5xl leading-[1.03] font-medium tracking-tight text-ink sm:text-6xl lg:text-7xl"
            >
              Make Your Brand{" "}
              <span className="italic font-normal text-accent">
                Impossible to Overlook.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              We turn ideas into impactful digital experiences through creative
              production, web development and strategic social media solutions.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium tracking-wide text-surface transition-all duration-200 hover:bg-accent hover:text-accent-contrast"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#work"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-hairline bg-surface-elevated/70 px-7 py-3.5 text-sm font-medium tracking-wide text-ink transition-all duration-200 hover:border-accent hover:text-accent"
              >
                <span>View Our Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.dl
              {...fadeUp(0.32)}
              className="mt-14 grid grid-cols-2 gap-6 border-t border-hairline pt-8 sm:grid-cols-4"
            >
              {[
                { label: "01", value: "Video Editing" },
                { label: "02", value: "Web Development" },
                { label: "03", value: "Thumbnail Design" },
                { label: "04", value: "Social Media" },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            {...fadeUp(0.18)}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-hairline bg-surface-elevated p-3 shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-pure-black">
                <Image
                  src="/images/hero-studio.svg"
                  alt="CineFlow calibrated cinema post-production monitor and editorial design workspace"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-3 pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                <span>CineFlow Studio</span>
                <span className="text-accent">Creative · Web · Social</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
