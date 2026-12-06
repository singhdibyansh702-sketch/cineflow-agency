"use client";

import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/cineflow";

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CineFlow on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-accent/60 bg-ink px-4 py-3 text-sm font-medium text-surface shadow-lg transition-all duration-200 hover:bg-accent hover:text-accent-contrast sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
