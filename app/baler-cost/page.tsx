import type { Metadata } from "next";
import Link from "next/link";
import { Guide, GuideCta } from "@/components/guide";
import { sources } from "@/lib/balers";
import BalerCostCalculator from "./BalerCostCalculator";

export const metadata: Metadata = {
  title: { absolute: "Cardboard Baler Cost: Rent, Buy or Keep the Dumpster?" },
  description:
    "Cardboard balers rent from about $250 a month and cost $10,000 to $25,000 new. Compare that with your hauling bill in our free calculator.",
  alternates: { canonical: "/baler-cost" },
};

export default function BalerCostPage() {
  return (
    <Guide
      path="/baler-cost"
      title="How much does a cardboard baler cost?"
      answer={
        <p className="!m-0">
          A vertical baler rents from about <strong>$250 to $300 a month</strong>, or costs roughly <strong>$10,000 to
          $25,000 new</strong>. It usually pays if it lets you cancel cardboard hauls that cost more than the rent.
        </p>
      }
      sources={[sources.wastecare, sources.ely, sources.price, sources.epa, sources.occ]}
    >
      <h2>Would a baler save me money?</h2>
      <BalerCostCalculator />
      <p>
        We start bales at $40 a ton. The US average for sorted bales was $93 in December 2026, but a store selling a few at a
        time gets much less, and sometimes only free pickup. Put in $0 to see whether the baler pays on hauling alone.
      </p>

      <h2>Baler prices by type</h2>
      <div className="scroll">
        <table>
          <thead><tr><th scope="col">Baler</th><th scope="col">New</th><th scope="col">Used, from</th></tr></thead>
          <tbody>
            <tr><td><strong>Small vertical</strong></td><td>About $10,000</td><td>$5,000</td></tr>
            <tr><td><strong>Medium vertical</strong></td><td>About $15,000</td><td>$8,000</td></tr>
            <tr><td><strong>Large vertical</strong></td><td>About $20,000</td><td>$12,000</td></tr>
            <tr><td><strong>Closed-end horizontal</strong></td><td>$20,000 to $100,000</td><td>$15,000</td></tr>
            <tr><td><strong>Auto-tie horizontal</strong></td><td>$100,000 to $750,000</td><td>$40,000</td></tr>
          </tbody>
        </table>
      </div>
      <p>These were last updated in 2024, so treat them as a guide and expect new prices to be higher.</p>

      <h2>What does baler rent include?</h2>
      <p>
        It varies, so compare like with like. One supplier advertises 60-inch balers from $250 a month with freight, setup and a
        service warranty. Another starts at $299 with servicing, and freight and installation negotiated. Get these in writing:
      </p>
      <ul>
        <li>Length of the term, and what it costs to leave early.</li>
        <li>Delivery, installation and electrical work.</li>
        <li>How fast someone comes when it breaks.</li>
        <li>Whether you have to sell your bales to the same company.</li>
        <li>Who pays to take it away at the end.</li>
      </ul>

      <h2>Should I rent or buy?</h2>
      <p>
        At $300 a month, five years of rent comes to $18,000, close to the price of a new 60-inch baler. Rent if you might move,
        want repairs covered or need to keep cash free. Buy if the site is permanent and you have someone to look after it.
      </p>

      <h2>What else will I pay for?</h2>
      <ul>
        <li><strong>Labor.</strong> Someone has to feed the baler and tie off bales. The time saved breaking down and carrying boxes to the dumpster offsets some of it.</li>
        <li><strong>Wire.</strong> Every bale takes a set.</li>
        <li><strong>Power.</strong> Three-phase wiring if you don&apos;t have it.</li>
        <li><strong>Servicing.</strong> Hydraulic oil, hoses and an annual check if you own it.</li>
      </ul>

      <h2>When is a baler not worth it?</h2>
      <p>
        When you fill less than about one dumpster a week, when your cardboard pickup is already cheap or free, or when you have
        nowhere dry to keep bales. In those cases, flatten every box first. It fits about 40% more cardboard in the same
        dumpster, going by EPA weights.
      </p>
      <p>Next, <Link href="/cardboard-baler-guide">choose a baler size</Link>.</p>

      <GuideCta heading="Get a baler rental price" text="Tell us your weekly cardboard, ZIP code and power supply." label="Price a baler" />
    </Guide>
  );
}
