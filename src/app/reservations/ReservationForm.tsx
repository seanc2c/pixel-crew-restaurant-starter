"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { submitReservation } from "./actions";

export function ReservationForm() {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "ok"; message: string }
    | { kind: "error"; message: string }
  >({ kind: "idle" });

  function onSubmit(formData: FormData) {
    setStatus({ kind: "idle" });
    startTransition(async () => {
      const res = await submitReservation(formData);
      if (res.ok) {
        setStatus({
          kind: "ok",
          message:
            res.message ??
            "Thanks! We've got your request — we'll confirm shortly.",
        });
      } else {
        setStatus({
          kind: "error",
          message:
            res.message ?? "Something went wrong. Please try again or call us.",
        });
      }
    });
  }

  if (status.kind === "ok") {
    return (
      <div className="rounded-3xl border border-[color:var(--color-accent)]/40 bg-[color:var(--color-accent)]/5 p-10 text-center">
        <CheckCircle2
          size={36}
          className="mx-auto text-[color:var(--color-accent)]"
        />
        <h2 className="font-display text-3xl mt-4">You're on the list.</h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)]">
          {status.message}
        </p>
      </div>
    );
  }

  return (
    <form action={onSubmit} className="space-y-5">
      <Field name="diner_name" label="Your name" required />
      <Field name="diner_phone" label="Phone (optional)" type="tel" />
      <Field name="diner_email" label="Email (optional)" type="email" />
      <div className="grid grid-cols-2 gap-4">
        <Field name="reservation_date" label="Date" type="date" required />
        <Field name="reservation_time" label="Time" type="time" required />
      </div>
      <Field
        name="party_size"
        label="Party size"
        type="number"
        min={1}
        max={20}
        defaultValue={2}
        required
      />
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Notes (optional)</span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Allergies, special occasion, high chair, etc."
          className="px-4 py-3 rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-bg)] text-sm focus:outline-none focus:border-[color:var(--color-ink)]"
        />
      </label>

      {status.kind === "error" && (
        <div className="flex items-start gap-2 text-sm text-[color:var(--color-accent)]">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <span>{status.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-bg)] text-sm font-mono uppercase tracking-wider disabled:opacity-50"
      >
        {pending ? "Sending..." : "Request reservation"}
      </button>
    </form>
  );
}

interface FieldProps {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  min?: number;
  max?: number;
  defaultValue?: string | number;
}

function Field({
  name,
  label,
  type = "text",
  required,
  min,
  max,
  defaultValue,
}: FieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium">
        {label}
        {required && <span className="text-[color:var(--color-accent)]"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        max={max}
        defaultValue={defaultValue}
        className="px-4 py-3 rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-bg)] text-sm focus:outline-none focus:border-[color:var(--color-ink)]"
      />
    </label>
  );
}
