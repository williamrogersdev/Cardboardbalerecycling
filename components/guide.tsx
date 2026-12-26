import Link from "next/link";
import type { ReactNode } from "react";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageDates } from "@/lib/page-dates";

const SITE = "https://www.cardboardbalerecycling.com";

interface GuideProps {
  path: string;
  title: string;
  /** Answers the title's question by itself. */
  answer: ReactNode;
  sources?: { name: string; href: string }[];
  children: ReactNode;
}

export function Guide({ path, title, answer, sources, children }: GuideProps) {
  const updated = new Date(`${pageDates[path]}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return (
    <article className="guide mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE },
          { name: title, url: `${SITE}${path}` },
        ]}
      />
      <h1>{title}</h1>
      <div className="mt-6 border-l-4 border-primary-500 pl-5 text-xl leading-8 text-gray-800">{answer}</div>
      <p className="text-sm text-gray-600">Updated {updated}</p>
      {children}
      {sources && (
        <>
          <h2>Sources</h2>
          <ul>
            {sources.map((s) => (
              <li key={s.href}><a href={s.href} rel="noopener">{s.name}</a></li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}

export function GuideCta({ heading, text, label }: { heading: string; text: string; label: string }) {
  return (
    <aside className="mt-12 rounded-xl border border-primary-200 bg-primary-50 p-6">
      <h2 className="!mt-0">{heading}</h2>
      <p>{text}</p>
      <Link href="/quote" className="btn-primary">{label}</Link>
    </aside>
  );
}
