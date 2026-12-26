import type { Metadata } from "next";
import Link from "next/link";
import { Guide } from "@/components/guide";
import { ContactForm } from "@/components/ui/contact-form";
import { sources } from "@/lib/balers";

export const metadata: Metadata = {
  title: { absolute: "What Do Recyclers Pay for Cardboard Bales From a Store?" },
  description:
    "What a store or warehouse really gets for cardboard bales: a full-size bale is worth up to $47, small bales $11 to $19, before pickup comes off.",
  alternates: { canonical: "/pricing" },
};

const PRICE = 93;
const value = (lb: number) => `$${Math.round((lb / 2000) * PRICE)}`;

export default function PricingPage() {
  return (
    <>
      <Guide
        path="/pricing"
        title="What do recyclers pay for cardboard bales?"
        answer={
          <p className="!m-0">
            At the December 2026 US average of ${PRICE} a ton, a 1,000 pound bale is worth <strong>up to {value(1000)}</strong> and
            a 240 pound store bale about {value(240)}. Pickup comes out of that, so stores with a few bales often get free
            removal in place of cash.
          </p>
        }
        sources={[sources.occ]}
      >
        <h2>What a stop is worth</h2>
        <p>Multiply it out before you ask for a price. The recycler&apos;s driver, fuel and time come out of these totals.</p>
        <div className="scroll">
          <table>
            <thead><tr><th scope="col">Bales in one pickup</th><th scope="col">240 lb bales</th><th scope="col">400 lb bales</th><th scope="col">1,000 lb bales</th></tr></thead>
            <tbody>
              {[1, 5, 10, 20, 40].map((n) => (
                <tr key={n}><td><strong>{n}</strong></td>{[240, 400, 1000].map((lb) => <td key={lb}>{`$${Math.round(((n * lb) / 2000) * PRICE).toLocaleString("en-US")}`}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Is free pickup a fair deal?</h2>
        <p>
          For five small bales, yes. The load is worth about $56, and a truck costs more than that to send. For 20 full-size bales it
          probably isn&apos;t, because that stop is worth over $900. Ask again whenever your count doubles.
        </p>

        <h2>Where does the real saving come from?</h2>
        <p>
          From the dumpster you no longer fill. Dropping one cardboard haul a week often beats the bale check. The{" "}
          <Link href="/baler-cost">baler cost calculator</Link> shows both side by side.
        </p>

        <h2>How do I get paid more?</h2>
        <ul>
          <li><strong>Make full bales.</strong> The stop costs the same, whatever the bales weigh.</li>
          <li><strong>Wait for a bigger load</strong> if you have dry space.</li>
          <li><strong>Combine branches</strong> on one route and one price.</li>
          <li><strong>Load the truck yourself.</strong> A 15 minute stop is cheaper than an hour.</li>
          <li><strong>Keep plastic and food out.</strong> <Link href="/how-to-bale-cardboard">See what spoils a bale</Link>.</li>
        </ul>

        <h2>Why did my price change?</h2>
        <p>
          Cardboard is traded like any raw material. A year earlier, in December 2025, the same bales averaged $45 to $50 a
          ton, about half as much. Ask how often your price is reset, and what it follows.
        </p>
      </Guide>

      <section className="section-padding bg-primary-600 text-white">
        <div className="mx-auto max-w-3xl">
          <ContactForm
            title="Request Pricing"
            description="Tell us your location and monthly volume for a tailored OCC bale quote."
            className="bg-transparent border border-white/20"
          />
        </div>
      </section>
    </>
  );
}
