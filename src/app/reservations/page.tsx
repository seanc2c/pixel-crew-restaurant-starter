import { ReservationForm } from "./ReservationForm";

export const dynamic = "force-dynamic";

export default function ReservationsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 lg:px-10 py-16 lg:py-24">
      <header className="mb-12">
        <span className="eyebrow">Reservations</span>
        <h1 className="font-display text-5xl mt-3">Save a table.</h1>
        <p className="mt-3 text-[color:var(--color-ink-soft)]">
          We'll text or email you to confirm. Walk-ins always welcome — but
          weekends fill up.
        </p>
      </header>

      <ReservationForm />
    </div>
  );
}
