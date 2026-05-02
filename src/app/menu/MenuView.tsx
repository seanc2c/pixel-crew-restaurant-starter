"use client";

import { useMemo } from "react";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { LangToggle, useLang } from "@/components/LangToggle";

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function MenuView({
  categories,
  items,
}: {
  categories: MenuCategory[];
  items: MenuItem[];
}) {
  const [lang, setLang] = useLang();

  const itemsByCategory = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const item of items) {
      const key = item.category_id ?? "uncategorized";
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return map;
  }, [items]);

  return (
    <div>
      <div className="flex items-center justify-end mb-8">
        <LangToggle lang={lang} onChange={setLang} />
      </div>

      <div className="space-y-14">
        {categories.map((cat) => {
          const list = itemsByCategory.get(cat.id) ?? [];
          if (list.length === 0) return null;
          const catName =
            lang === "es" && cat.name_es ? cat.name_es : cat.name_en;
          return (
            <section key={cat.id}>
              <h2 className="font-display text-3xl border-b border-[color:var(--color-line)] pb-3">
                {catName}
              </h2>
              <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                {list.map((item) => {
                  const name =
                    lang === "es" && item.name_es ? item.name_es : item.name_en;
                  const desc =
                    lang === "es" && item.description_es
                      ? item.description_es
                      : item.description_en ?? "";
                  return (
                    <li key={item.id} className="flex gap-4">
                      {item.image_url && (
                        <img
                          src={item.image_url}
                          alt={name}
                          width={80}
                          height={80}
                          loading="lazy"
                          className="w-20 h-20 rounded-2xl object-cover flex-shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-display text-xl truncate">
                            {name}
                          </h3>
                          <span className="font-mono text-sm whitespace-nowrap">
                            {formatPrice(item.price_cents)}
                          </span>
                        </div>
                        {desc && (
                          <p className="mt-1 text-sm text-[color:var(--color-ink-soft)] leading-relaxed">
                            {desc}
                          </p>
                        )}
                        {item.dietary_tags && item.dietary_tags.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {item.dietary_tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border border-[color:var(--color-line)] text-[color:var(--color-mute)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
