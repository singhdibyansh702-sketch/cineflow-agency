"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Scheme = "light" | "dark";

function getSystemScheme(): Scheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredOverride(): Scheme | null {
  try {
    const stored = localStorage.getItem("color-scheme");
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function getSnapshot(): Scheme {
  return getStoredOverride() ?? getSystemScheme();
}

function getServerSnapshot(): Scheme {
  return "dark";
}

function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onMediaChange = () => callback();
  const onStorageChange = (e: StorageEvent) => {
    if (e.key === "color-scheme") callback();
  };
  const onCustomChange = () => callback();

  media.addEventListener("change", onMediaChange);
  window.addEventListener("storage", onStorageChange);
  window.addEventListener("cineflow-theme-change", onCustomChange);
  return () => {
    media.removeEventListener("change", onMediaChange);
    window.removeEventListener("storage", onStorageChange);
    window.removeEventListener("cineflow-theme-change", onCustomChange);
  };
}

export function ThemeToggle() {
  const renderedScheme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const handleToggle = () => {
    const current = getSnapshot();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", target);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute("content", target === system ? "light dark" : target);
    }
    window.dispatchEvent(new Event("cineflow-theme-change"));
  };

  const label =
    renderedScheme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      aria-pressed={renderedScheme === "light"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated/80 text-ink transition-colors duration-200 hover:border-accent hover:text-accent cursor-pointer"
    >
      {renderedScheme === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
