import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { loadSiteContent, getContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await loadSiteContent();

  const heroEyebrow = getContent(content, "hero_eyebrow", "Welcome");
  const heroHeadline = getContent(
    content,
    "hero_headline",
    "Real food. Real warmth."
  );
  const heroSub = getContent(
    content,
    "hero_sub",
    "Family-run kitchen, recipes worth driving across town for. Open most days, closed when the chef says so."
  );
  const heroImage = getContent(content, "hero_image_url", "");

  const aboutHeadline = getContent(content, "about_headline", "Our story");
  const aboutBody = getContent(
    content,
    "about_body",
    "Two generations in the kitchen, one menu we're proud of. We cook the way our family does — generously, with patience, and never out of a can."
  );

  return (
    <>
      <section className="relative">
        {heroImage && (
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${heroImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
        <div
          className={`mx-auto max-w-6xl px-6 lg:px-10 py-24 lg:py-36 ${
            heroImage ? "text-[color:var(--color-bg)]" : ""
          }`}
        >
          <span className="eyebrow">{heroEyebrow}</span>
          <h1 className="font-display text-5xl md:text-7xl mt-3 max-w-3xl leading-[1.05]">
            {heroHeadline}
          </h1>
          <p className="mt-6 text-lg max-w-xl opacity-90">{heroSub}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[color:var(--color-accent)] text-[color:var(--color-bg)] text-sm font-mono uppercase tracking-wider"
            >
              See the menu <ArrowRight size={14} />
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-current text-sm font-mono uppercase tracking-wider"
            >
              Book a table
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[color:var(--color-line)]">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <span className="eyebrow">About</span>
            <h2 className="font-display text-4xl mt-3">{aboutHeadline}</h2>
          </div>
          <p className="text-lg leading-relaxed text-[color:var(--color-ink-soft)] whitespace-pre-line">
            {aboutBody}
          </p>
        </div>
      </section>
    </>
  );
}
