"use client";

import { ArrowUpRight, Film, Globe, Image as ImageIcon, Share2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SERVICES, type ServiceItem } from "@/data/cineflow";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const props = { className: "h-5 w-5 text-accent", "aria-hidden": true as const };
  switch (name) {
    case "film":
      return <Film {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "image":
      return <ImageIcon {...props} />;
    case "share":
      return <Share2 {...props} />;
  }
}

export function Services() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="border-b border-hairline py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
              Official Services
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-ink sm:text-5xl">
              Four focused disciplines.{" "}
              <span className="italic font-normal text-accent">
                Zero filler.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
            Engage us for a single discipline or combine services into a unified
            creative retainer.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-surface-elevated p-7 transition-colors duration-300 hover:border-accent sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-hairline bg-surface-subtle transition-colors duration-300 group-hover:border-accent">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono text-xs tracking-[0.2em] text-ink-muted">
                    {service.number}
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  {service.shortTag}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {service.description}
                </p>

                <div className="mt-7 border-t border-hairline pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                    Key Deliverables
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-ink"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={`#contact?service=${encodeURIComponent(service.title)}`}
                  onClick={(e) => {
                    const select = document.getElementById(
                      "enquiry-service"
                    ) as HTMLSelectElement | null;
                    if (select) {
                      select.value = service.title;
                      select.dispatchEvent(new Event("change", { bubbles: true }));
                    }
                    const target = document.getElementById("contact");
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink transition-colors duration-200 hover:text-accent"
                >
                  <span>Enquire about {service.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
