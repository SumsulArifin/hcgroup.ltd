"use client";

import * as React from "react";
import { Check, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "zh", label: "中文", short: "中" },
] as const;

type Lang = (typeof LANGS)[number]["code"];

const STORAGE_KEY = "hc-lang";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}

/** The server never knows the stored preference — always render English first. */
function getServerSnapshot(): Lang {
  return "en";
}

function setStoredLang(code: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    /* private mode or blocked storage — the toggle still works for this view */
  }
  for (const listener of listeners) listener();
}

/**
 * The reference site exposes an EN / 中 toggle. Chinese copy is not published
 * on the pages mirrored here, so the switcher records the preference and tells
 * the visitor plainly rather than silently doing nothing.
 */
export function LanguageSwitcher({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const lang = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [notice, setNotice] = React.useState(false);

  React.useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(false), 5000);
    return () => window.clearTimeout(id);
  }, [notice]);

  function choose(code: Lang) {
    setStoredLang(code);
    setNotice(code === "zh");
  }

  return (
    <div className="relative">
      <div
        role="group"
        aria-label="Select language"
        className={cn(
          "flex items-center gap-0.5 rounded-full border p-0.5",
          tone === "light" ? "border-white/20" : "border-hairline",
        )}
      >
        <Globe
          aria-hidden
          className={cn(
            "ml-2 mr-1 size-3.5",
            tone === "light" ? "text-white/50" : "text-ink-faint",
          )}
        />
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => choose(l.code)}
            aria-pressed={lang === l.code}
            className={cn(
              "rounded-full px-2.5 py-1 text-[0.6875rem] font-medium tracking-[0.08em] transition-colors duration-200",
              lang === l.code
                ? tone === "light"
                  ? "bg-white text-navy-800"
                  : "bg-navy-800 text-white"
                : tone === "light"
                  ? "text-white/60 hover:text-white"
                  : "text-ink-muted hover:text-navy-800",
            )}
          >
            {/* Visible abbreviation stays in the accessible name (WCAG 2.5.3);
                the full language name is appended for screen readers. */}
            {l.short}
            <span className="sr-only"> {l.label}</span>
          </button>
        ))}
      </div>

      {notice && (
        <p
          role="status"
          className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-60 rounded-sm border border-hairline bg-white p-3.5 text-xs leading-relaxed text-ink-muted shadow-[0_12px_40px_-12px_rgba(16,44,70,0.3)]"
        >
          <Check aria-hidden className="mb-1.5 size-3.5 text-leaf-500" />
          <span className="block">
            中文版本正在准备中。Chinese pages are in preparation — please contact
            the Group for materials in Chinese.
          </span>
        </p>
      )}
    </div>
  );
}
