import { createPublicClient } from "@/lib/supabase";
import type { HoursRow } from "@/lib/types";

export const dynamic = "force-dynamic";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function formatTime(t: string | null): string {
  if (!t) return "";
  // t is "HH:MM:SS" or "HH:MM"
  const [hStr, mStr] = t.split(":");
  const h = Number.parseInt(hStr, 10);
  const m = Number.parseInt(mStr ?? "0", 10);
  const period = h >= 12 ? "pm" : "am";
  const display = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${display}${period}` : `${display}:${mStr.padStart(2, "0")}${period}`;
}

export default async function HoursPage() {
  let rows: HoursRow[] = [];
  try {
    const supabase = createPublicClient();
    const { data } = await supabase.from("hours").select("*");
    rows = (data ?? []) as HoursRow[];
  } catch {
    // Supabase not configured yet
  }

  const weekly = new Map<number, HoursRow>();
  const overrides: HoursRow[] = [];
  for (const row of rows) {
    if (row.override_date) overrides.push(row);
    else if (row.day_of_week !== null) weekly.set(row.day_of_week, row);
  }

  const upcomingOverrides = overrides
    .filter((o) => o.override_date && o.override_date >= todayIso())
    .sort((a, b) => (a.override_date! < b.override_date! ? -1 : 1));

  return (
    <div className="mx-auto max-w-3xl px-6 lg:px-10 py-16 lg:py-24">
      <header className="mb-12">
        <span className="eyebrow">Hours</span>
        <h1 className="font-display text-5xl mt-3">When we're open.</h1>
        <p className="mt-3 text-[color:var(--color-ink-soft)]">
          Holiday closures listed below. Last seating is usually 30 minutes
          before close.
        </p>
      </header>

      <section className="rounded-3xl border border-[color:var(--color-line)] divide-y divide-[color:var(--color-line)]">
        {DAYS.map((label, idx) => {
          const row = weekly.get(idx);
          return (
            <div
              key={idx}
              className="flex items-center justify-between px-6 py-4"
            >
              <span className="font-display text-xl">{label}</span>
              <span className="font-mono text-sm text-[color:var(--color-ink-soft)]">
                {!row || row.is_closed
                  ? "Closed"
                  : `${formatTime(row.open_time)} – ${formatTime(row.close_time)}`}
              </span>
            </div>
          );
        })}
      </section>

      {upcomingOverrides.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl">Holidays + special hours</h2>
          <ul className="mt-4 space-y-3">
            {upcomingOverrides.map((o) => (
              <li
                key={o.id}
                className="flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[color:var(--color-paper-dim)]"
              >
                <div>
                  <div className="font-medium">
                    {new Date(o.override_date!).toLocaleDateString(undefined, {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  {o.notes && (
                    <div className="text-xs text-[color:var(--color-mute)] mt-0.5">
                      {o.notes}
                    </div>
                  )}
                </div>
                <span className="font-mono text-sm">
                  {o.is_closed
                    ? "Closed"
                    : `${formatTime(o.open_time)} – ${formatTime(o.close_time)}`}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
