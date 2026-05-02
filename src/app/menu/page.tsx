import { createPublicClient } from "@/lib/supabase";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { MenuView } from "./MenuView";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  let categories: MenuCategory[] = [];
  let items: MenuItem[] = [];
  try {
    const supabase = createPublicClient();
    const [catRes, itemRes] = await Promise.all([
      supabase
        .from("menu_categories")
        .select("*")
        .eq("visible", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("menu_items")
        .select("*")
        .eq("visible", true)
        .order("sort_order", { ascending: true }),
    ]);
    categories = (catRes.data ?? []) as MenuCategory[];
    items = (itemRes.data ?? []) as MenuItem[];
  } catch {
    // Supabase not configured yet — render an empty menu rather than crashing.
  }

  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-10 py-16 lg:py-24">
      <header className="mb-12">
        <span className="eyebrow">Menu</span>
        <h1 className="font-display text-5xl mt-3">What's cooking.</h1>
        <p className="mt-3 text-[color:var(--color-ink-soft)] max-w-xl">
          Made fresh daily. Prices include tax. Sold-out items come back when
          we say so.
        </p>
      </header>

      {categories.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[color:var(--color-line)] p-12 text-center">
          <h2 className="font-display text-2xl">Menu coming soon.</h2>
          <p className="mt-2 text-[color:var(--color-ink-soft)]">
            We're putting the finishing touches on the menu — check back in a
            day or two.
          </p>
        </div>
      ) : (
        <MenuView categories={categories} items={items} />
      )}
    </div>
  );
}
