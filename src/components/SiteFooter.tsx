import { getContent } from "@/lib/site-content";
import type { SiteContentMap } from "@/lib/types";
import Link from "next/link";

export function SiteFooter({ content }: { content: SiteContentMap }) {
  const year = new Date().getFullYear();
  const tagline = getContent(content, "footer_tagline", "");
  const legal = getContent(content, "footer_legal", `© ${year}`);
  const email = getContent(content, "contact_email", "");
  const phone = getContent(content, "contact_phone", "");
  const address = getContent(content, "address", "");

  return (
    <footer className="border-t border-[color:var(--color-line)]">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
        <div>
          <div className="font-display text-2xl">
            {getContent(content, "site_name", "Restaurant")}
          </div>
          {tagline && (
            <div className="mt-1 text-sm text-[color:var(--color-mute)]">
              {tagline}
            </div>
          )}
          {address && (
            <div className="mt-3 text-sm text-[color:var(--color-mute)] whitespace-pre-line">
              {address}
            </div>
          )}
        </div>
        <ul className="flex sm:flex-col gap-4 text-sm font-mono uppercase tracking-wider">
          <li>
            <Link href="/menu" className="hover:text-[color:var(--color-accent)]">
              Menu
            </Link>
          </li>
          <li>
            <Link
              href="/reservations"
              className="hover:text-[color:var(--color-accent)]"
            >
              Reservations
            </Link>
          </li>
          <li>
            <Link href="/hours" className="hover:text-[color:var(--color-accent)]">
              Hours
            </Link>
          </li>
          {phone && (
            <li>
              <a href={`tel:${phone}`} className="hover:text-[color:var(--color-accent)]">
                {phone}
              </a>
            </li>
          )}
          {email && (
            <li>
              <a
                href={`mailto:${email}`}
                className="hover:text-[color:var(--color-accent)]"
              >
                {email}
              </a>
            </li>
          )}
        </ul>
        <div className="text-xs text-[color:var(--color-mute)] font-mono">
          {legal}
          <div className="mt-2 opacity-60">Built by Pixel Crew Labs</div>
        </div>
      </div>
    </footer>
  );
}
