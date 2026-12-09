import Link from "next/link";
import { MapPin } from "lucide-react";
import type { LocationContent } from "@/lib/locations";
import { FAQJsonLd } from "@/components/seo/json-ld";

interface LocationBodyProps {
  /** Short place label shown above the title, e.g. "Phoenix, AZ". */
  label: string;
  title: string;
  content: LocationContent;
  /** Optional block of links to related pages (cities in a state, the state page). */
  links?: { heading: string; items: { href: string; text: string }[] };
}

/** Renders one location page from its own data. The quote form lives at /quote. */
export function LocationBody({ label, title, content, links }: LocationBodyProps) {
  return (
    <div className="min-h-screen bg-white">
      <FAQJsonLd
        items={content.faq.map((f, i) => ({
          id: `${label}-${i}`,
          question: f.q,
          answer: f.a,
          category: "general" as const,
        }))}
      />
      <section className="py-14 lg:py-20">
        <div className="container-max">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="flex items-center gap-2 text-primary-600 font-semibold mb-3">
              <MapPin className="w-5 h-5" />
              {label}
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              {content.intro}
            </p>
            <Link href="/quote" className="btn-primary text-lg py-3 px-8">
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      {content.sections.map((section) => (
        <section key={section.h} className="pb-10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.h}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">{section.p}</p>
          </div>
        </section>
      ))}

      {links && links.items.length > 0 && (
        <section className="pb-10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              {links.heading}
            </h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {links.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-primary-600 hover:text-primary-700 font-semibold"
                  >
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="pb-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Local questions</h2>
          <dl className="space-y-5">
            {content.faq.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-gray-900">{f.q}</dt>
                <dd className="text-gray-600 mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/quote" className="btn-primary py-3 px-8">
              Request a quote
            </Link>
            <Link href="/pricing" className="btn-outline">
              Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
