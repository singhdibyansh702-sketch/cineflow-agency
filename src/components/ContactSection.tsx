"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { BRAND, SERVICES } from "@/data/cineflow";
import { InstagramIcon } from "./InstagramIcon";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  description?: string;
  referenceLinks?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Custom / Multi-Service Package",
];

const BUDGET_OPTIONS_BY_CURRENCY = {
  USD: [
    "Under $500",
    "$500 – $1,500",
    "$1,500 – $3,000",
    "$3,000+",
    "Prefer to discuss",
  ],
  INR: [
    "Under ₹25,000",
    "₹25,000 – ₹75,000",
    "₹75,000 – ₹2,00,000",
    "₹2,00,000+",
    "Prefer to discuss",
  ],
} as const;

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");

  const validateField = (name: string, value: string): string | undefined => {
    const v = value.trim();
    switch (name) {
      case "fullName":
        if (!v) return "Please enter your full name.";
        if (v.length < 2) return "Name must be at least 2 characters.";
        return undefined;
      case "email":
        if (!v) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
          return "Enter an email address in the format you@example.com.";
        }
        return undefined;
      case "phone":
        if (!v) return "Please enter a phone or WhatsApp number.";
        if (v.replace(/[^\d+]/g, "").length < 7) {
          return "Please enter a valid phone or WhatsApp number.";
        }
        return undefined;
      case "service":
        if (!v) return "Please select the service you need.";
        return undefined;
      case "budget":
        if (!v) return "Please choose an estimated budget range.";
        return undefined;
      case "description":
        if (!v) return "Please share a brief description of your project.";
        if (v.length < 20) {
          return "Please provide at least 20 characters so we understand your project.";
        }
        return undefined;
      default:
        return undefined;
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (errors[name as keyof FormErrors]) {
      const err = validateField(name, value);
      if (!err) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      budget: String(formData.get("budget") || ""),
      description: String(formData.get("description") || ""),
      referenceLinks: String(formData.get("referenceLinks") || ""),
      website: String(formData.get("website") || ""), // honeypot
    };

    const nextErrors: FormErrors = {
      fullName: validateField("fullName", payload.fullName),
      email: validateField("email", payload.email),
      phone: validateField("phone", payload.phone),
      service: validateField("service", payload.service),
      budget: validateField("budget", payload.budget),
      description: validateField("description", payload.description),
    };

    const firstInvalidKey = (
      Object.keys(nextErrors) as Array<keyof FormErrors>
    ).find((k) => Boolean(nextErrors[k]));

    if (firstInvalidKey) {
      setErrors(nextErrors);
      setTouched({
        fullName: true,
        email: true,
        phone: true,
        service: true,
        budget: true,
        description: true,
      });
      const el = form.elements.namedItem(firstInvalidKey) as HTMLElement | null;
      el?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setServerMessage(
          data.error ||
            "We could not send your enquiry right now. Please message us directly on WhatsApp or email."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        data.message ||
          "Thank you. Your enquiry has been sent to CineFlow — we will respond shortly."
      );
      form.reset();
      setErrors({});
      setTouched({});
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while sending your enquiry. Please try again or reach us directly on WhatsApp."
      );
    }
  };

  const inputBase =
    "cine-field mt-1.5 w-full min-h-12 rounded-xl border border-hairline bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-muted/60 transition-colors duration-200 focus:border-accent focus:outline-none";

  return (
    <section
      id="contact"
      className="border-b border-hairline py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
              Start a Conversation
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-ink sm:text-5xl">
              Tell us what you are{" "}
              <span className="italic font-normal text-accent">building.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              Share your project scope through the enquiry form or message us
              directly on WhatsApp for a faster conversation.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-accent/50 bg-surface-elevated p-5 transition-colors duration-200 hover:border-accent"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-surface transition-colors group-hover:bg-accent group-hover:text-accent-contrast">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                      Direct WhatsApp
                    </p>
                    <p className="mt-0.5 text-base font-medium text-ink">
                      {BRAND.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-center justify-between rounded-2xl border border-hairline bg-surface-elevated p-5 transition-colors duration-200 hover:border-accent"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-surface-subtle text-accent">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                      Email Studio
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-ink sm:text-base">
                      {BRAND.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-hairline bg-surface-elevated p-5 transition-colors duration-200 hover:border-accent"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-surface-subtle text-accent">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                      Instagram
                    </p>
                    <p className="mt-0.5 text-base font-medium text-ink">
                      {BRAND.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right column: Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="enquiry-form-heading"
              className="rounded-2xl border border-hairline bg-surface-elevated p-6 sm:p-10"
            >
              <h3
                id="enquiry-form-heading"
                className="font-serif text-2xl font-medium text-ink sm:text-3xl"
              >
                Project Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Fields marked with <span aria-hidden="true">*</span>
                <span className="visually-hidden">an asterisk</span> are
                required.
              </p>

              {/* Honeypot field for spam protection */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="enquiry-website">Website</label>
                <input
                  id="enquiry-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-fullName"
                    className="block text-sm font-medium text-ink"
                  >
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Alex Mercer"
                    aria-invalid={
                      touched.fullName && errors.fullName ? "true" : "false"
                    }
                    aria-describedby={
                      errors.fullName ? "err-fullName" : undefined
                    }
                    onBlur={handleBlur}
                    onChange={handleInput}
                    className={inputBase}
                  />
                  {errors.fullName && (
                    <p
                      id="err-fullName"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#c43e32]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="you@brand.com"
                    aria-invalid={
                      touched.email && errors.email ? "true" : "false"
                    }
                    aria-describedby={errors.email ? "err-email" : undefined}
                    onBlur={handleBlur}
                    onChange={handleInput}
                    className={inputBase}
                  />
                  {errors.email && (
                    <p
                      id="err-email"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#c43e32]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-ink"
                  >
                    Phone / WhatsApp <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    enterKeyHint="next"
                    placeholder="+91 98765 43210"
                    aria-invalid={
                      touched.phone && errors.phone ? "true" : "false"
                    }
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                    onBlur={handleBlur}
                    onChange={handleInput}
                    className={inputBase}
                  />
                  {errors.phone && (
                    <p
                      id="err-phone"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#c43e32]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-sm font-medium text-ink"
                  >
                    Service required <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    required
                    defaultValue=""
                    aria-invalid={
                      touched.service && errors.service ? "true" : "false"
                    }
                    aria-describedby={errors.service ? "err-service" : undefined}
                    onBlur={handleBlur}
                    onChange={handleInput}
                    className={inputBase}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      id="err-service"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#c43e32]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="enquiry-budget"
                      className="block text-sm font-medium text-ink"
                    >
                      Budget range <span aria-hidden="true">*</span>
                    </label>
                    <div
                      role="group"
                      aria-label="Select budget currency"
                      className="inline-flex rounded-full border border-hairline bg-surface p-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCurrency("USD");
                          const select = document.getElementById(
                            "enquiry-budget"
                          ) as HTMLSelectElement | null;
                          if (select && select.value !== "Prefer to discuss") {
                            select.value = "";
                          }
                        }}
                        aria-pressed={currency === "USD"}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                          currency === "USD"
                            ? "bg-ink text-surface"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        $ USD
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCurrency("INR");
                          const select = document.getElementById(
                            "enquiry-budget"
                          ) as HTMLSelectElement | null;
                          if (select && select.value !== "Prefer to discuss") {
                            select.value = "";
                          }
                        }}
                        aria-pressed={currency === "INR"}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                          currency === "INR"
                            ? "bg-ink text-surface"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        ₹ INR
                      </button>
                    </div>
                  </div>
                  <select
                    id="enquiry-budget"
                    name="budget"
                    required
                    defaultValue=""
                    aria-invalid={
                      touched.budget && errors.budget ? "true" : "false"
                    }
                    aria-describedby={errors.budget ? "err-budget" : undefined}
                    onBlur={handleBlur}
                    onChange={handleInput}
                    className={inputBase}
                  >
                    <option value="" disabled>
                      Select an estimated range ({currency === "USD" ? "$" : "₹"})
                    </option>
                    {BUDGET_OPTIONS_BY_CURRENCY[currency].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p
                      id="err-budget"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#c43e32]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.budget}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-description"
                    className="block text-sm font-medium text-ink"
                  >
                    Project description <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="enquiry-description"
                    name="description"
                    rows={4}
                    required
                    minLength={20}
                    placeholder="Share your goals, deliverables, and ideal timeline..."
                    aria-invalid={
                      touched.description && errors.description ? "true" : "false"
                    }
                    aria-describedby={
                      errors.description ? "err-description" : undefined
                    }
                    onBlur={handleBlur}
                    onChange={handleInput}
                    className={`${inputBase} min-h-28 resize-y`}
                  />
                  {errors.description && (
                    <p
                      id="err-description"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#c43e32]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-referenceLinks"
                    className="block text-sm font-medium text-ink"
                  >
                    Reference links{" "}
                    <span className="font-normal text-ink-muted">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-referenceLinks"
                    name="referenceLinks"
                    type="text"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="done"
                    placeholder="Channel URL, website, moodboard, or Google Drive link"
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-3.5 text-sm font-medium tracking-wide text-surface transition-all duration-200 hover:bg-accent hover:text-accent-contrast disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === "submitting" ? "Sending Enquiry..." : "Send Enquiry"}
                  </span>
                </button>
                <p className="text-xs text-ink-muted">
                  Sent directly to{" "}
                  <span className="text-ink">{BRAND.email}</span>
                </p>
              </div>

              <div
                aria-live="polite"
                role="status"
                className="mt-5"
              >
                {status === "success" && (
                  <div className="flex items-start gap-3 rounded-xl border border-accent/50 bg-surface-subtle p-4 text-sm text-ink">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <p>{serverMessage}</p>
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-start gap-3 rounded-xl border border-[#c43e32]/50 bg-[#c43e32]/10 p-4 text-sm text-ink">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#c43e32]"
                      aria-hidden="true"
                    />
                    <p>{serverMessage}</p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
