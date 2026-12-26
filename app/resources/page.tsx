import type { Metadata } from "next";
import Link from "next/link";
import { Guide, GuideCta } from "@/components/guide";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: { absolute: "Baling Cardboard On Site: Guides for Stores and Warehouses" },
  description:
    "Guides to baling your own cardboard: choosing a baler, what it costs, making a good bale, how much bales weigh, what they pay and booking a pickup.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <Guide
      path="/resources"
      title="Baling cardboard on site"
      answer={<p className="!m-0">Start with how much cardboard you throw away each week. That decides the baler, the cost and the pickup.</p>}
    >
      <ol className="!list-none !pl-0">
        {guides.map((g, i) => (
          <li key={g.href} className="!my-6 flex gap-4">
            <span aria-hidden="true" className="text-2xl font-bold text-primary-600">{i + 1}</span>
            <div>
              <Link href={g.href} className="text-lg font-semibold">{g.name}</Link>
              <p className="!my-1">{g.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2>Words you&apos;ll hear</h2>
      <dl>
        <dt className="mt-4 font-semibold">OCC</dt>
        <dd>Old corrugated containers, the trade name for used cardboard boxes.</dd>
        <dt className="mt-4 font-semibold">Mill-size bale</dt>
        <dd>A bale about 60 inches long and 800 pounds or more, which paper mills can handle easily.</dd>
        <dt className="mt-4 font-semibold">Contamination</dt>
        <dd>Anything in the bale that isn&apos;t cardboard.</dd>
        <dt className="mt-4 font-semibold">DLK</dt>
        <dd>Double-lined kraft: clean new offcuts from box plants, sold separately from used boxes.</dd>
        <dt className="mt-4 font-semibold">Rebate</dt>
        <dd>What a recycler pays you for bales after its costs.</dd>
      </dl>
      <GuideCta heading="Rather talk it through?" text="Tell us what you throw away and we'll suggest a setup." label="Get a quote" />
    </Guide>
  );
}
