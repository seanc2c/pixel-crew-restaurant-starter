"use server";

import { z } from "zod";
import { createServiceClient } from "@/lib/supabase";
import { sendReservationEmail } from "@/lib/reservation-email";

const reservationSchema = z.object({
  diner_name: z.string().min(1).max(120),
  diner_email: z.string().email().optional().or(z.literal("")),
  diner_phone: z.string().min(7).max(40).optional().or(z.literal("")),
  party_size: z.coerce.number().int().min(1).max(40),
  reservation_date: z.string().min(1),
  reservation_time: z.string().min(1),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

export async function submitReservation(
  formData: FormData
): Promise<{ ok: boolean; message?: string }> {
  const raw = {
    diner_name: formData.get("diner_name"),
    diner_email: formData.get("diner_email"),
    diner_phone: formData.get("diner_phone"),
    party_size: formData.get("party_size"),
    reservation_date: formData.get("reservation_date"),
    reservation_time: formData.get("reservation_time"),
    notes: formData.get("notes"),
  };

  const parsed = reservationSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check your details and try again.",
    };
  }

  const data = parsed.data;
  try {
    const supabase = createServiceClient();
    const { error } = await supabase.from("reservations").insert({
      diner_name: data.diner_name,
      diner_email: data.diner_email || null,
      diner_phone: data.diner_phone || null,
      party_size: data.party_size,
      reservation_date: data.reservation_date,
      reservation_time: data.reservation_time,
      notes: data.notes || null,
      status: "pending",
    });

    if (error) {
      return { ok: false, message: "Could not save reservation." };
    }

    // Best-effort confirmation email — don't fail the form on email failure.
    if (data.diner_email) {
      sendReservationEmail({
        to: data.diner_email,
        name: data.diner_name,
        date: data.reservation_date,
        time: data.reservation_time,
        partySize: data.party_size,
      }).catch(() => undefined);
    }

    return {
      ok: true,
      message:
        "We received your request — we'll text or email you to confirm shortly.",
    };
  } catch {
    return {
      ok: false,
      message:
        "We couldn't reach the booking system. Please try again or call us.",
    };
  }
}
