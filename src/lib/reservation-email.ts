import sgMail from "@sendgrid/mail";

interface ReservationEmail {
  to: string;
  name: string;
  date: string;
  time: string;
  partySize: number;
}

let configured = false;

function ensureConfigured(): boolean {
  if (configured) return true;
  const key = process.env.SENDGRID_API_KEY;
  if (!key) return false;
  sgMail.setApiKey(key);
  configured = true;
  return true;
}

export async function sendReservationEmail(
  data: ReservationEmail
): Promise<void> {
  if (!ensureConfigured()) return;
  const from = process.env.SENDGRID_FROM_EMAIL;
  if (!from) return;

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "Restaurant";
  const subject = `${siteName} — we received your reservation request`;
  const text = `Hi ${data.name},

We received your reservation request:

Date: ${data.date}
Time: ${data.time}
Party size: ${data.partySize}

We'll send a follow-up to confirm. If anything changes, just reply to this email.

Thanks!
${siteName}`;

  await sgMail.send({
    to: data.to,
    from,
    subject,
    text,
  });
}
