"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/cineflow";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="border-b border-hairline py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
              FAQ
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-ink sm:text-5xl">
              Common questions,{" "}
              <span className="italic font-normal text-accent">
                direct answers.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              Have a specific question not covered here? Reach out directly via
              the form or WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline border-y border-hairline">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;

                return (
                  <div key={item.id} className="py-2">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-serif text-xl font-medium text-ink transition-colors hover:text-accent sm:text-2xl cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline text-accent"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      hidden={!isOpen}
                      className="pb-5 pr-10 text-sm leading-relaxed text-ink-muted sm:text-base"
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
