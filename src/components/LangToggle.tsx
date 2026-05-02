"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/types";

const STORAGE_KEY = "pcrs_lang";

export function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") setLangState(saved);
  }, []);
  function setLang(l: Lang) {
    setLangState(l);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, l);
    }
  }
  return [lang, setLang];
}

export function LangToggle({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (l: Lang) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-[color:var(--color-line)] overflow-hidden text-xs font-mono uppercase tracking-wider">
      {(["en", "es"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          className={`px-4 py-2 transition-colors ${
            lang === l
              ? "bg-[color:var(--color-ink)] text-[color:var(--color-bg)]"
              : "hover:bg-[color:var(--color-paper-dim)]"
          }`}
        >
          {l === "en" ? "English" : "Español"}
        </button>
      ))}
    </div>
  );
}
