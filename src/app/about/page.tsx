import { loadSiteContent, getContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const content = await loadSiteContent();
  const headline = getContent(content, "about_headline", "Our story");
  const body = getContent(
    content,
    "about_body",
    "We started this kitchen because we missed the way food felt back home — generous, slow, made for sharing. Every dish here has a reason."
  );
  const address = getContent(content, "address", "");
  const phone = getContent(content, "contact_phone", "");
  const email = getContent(content, "contact_email", "");

  return (
    <div className="mx-auto max-w-3xl px-6 lg:px-10 py-16 lg:py-24">
      <header className="mb-12">
        <span className="eyebrow">About</span>
        <h1 className="font-display text-5xl mt-3">{headline}</h1>
      </header>

      <p className="text-lg leading-relaxed text-[color:var(--color-ink-soft)] whitespace-pre-line">
        {body}
      </p>

      {(address || phone || email) && (
        <section className="mt-16 pt-10 border-t border-[color:var(--color-line)]">
          <span className="eyebrow">Find us</span>
          <dl className="mt-6 space-y-3">
            {address && (
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-[color:var(--color-mute)]">
                  Address
                </dt>
                <dd className="font-display text-xl mt-1 whitespace-pre-line">
                  {address}
                </dd>
              </div>
            )}
            {phone && (
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-[color:var(--color-mute)]">
                  Phone
                </dt>
                <dd className="font-display text-xl mt-1">
                  <a href={`tel:${phone}`} className="hover:text-[color:var(--color-accent)]">
                    {phone}
                  </a>
                </dd>
              </div>
            )}
            {email && (
              <div>
                <dt className="text-xs font-mono uppercase tracking-wider text-[color:var(--color-mute)]">
                  Email
                </dt>
                <dd className="font-display text-xl mt-1">
                  <a href={`mailto:${email}`} className="hover:text-[color:var(--color-accent)]">
                    {email}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </section>
      )}
    </div>
  );
}
