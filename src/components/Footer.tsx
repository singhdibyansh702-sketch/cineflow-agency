import { Mail, MessageCircle } from "lucide-react";
import { BRAND, SERVICES } from "@/data/cineflow";
import { BrandMark } from "./BrandMark";
import { InstagramIcon } from "./InstagramIcon";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" aria-label="CineFlow home">
              <BrandMark showTagline />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              A digital creative agency helping creators, startups, and
              businesses build a strong digital presence through video editing,
              website development, thumbnail design, and social media
              management.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <a href="#about" className="transition-colors hover:text-ink">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-ink">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="transition-colors hover:text-ink">
                  Work
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-ink">
                  Process
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-ink">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-ink">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-ink"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Connect
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ink"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="break-all">{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ink"
                >
                  <MessageCircle
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>{BRAND.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ink"
                >
                  <InstagramIcon className="h-4 w-4 text-accent" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.2em] text-accent">
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
