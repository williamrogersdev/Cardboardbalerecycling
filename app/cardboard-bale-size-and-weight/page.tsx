import type { Metadata } from "next";
import Link from "next/link";
import { Guide, GuideCta } from "@/components/guide";
import { balers, sources } from "@/lib/balers";

export const metadata: Metadata = {
  title: { absolute: "How Much Does a Bale of Cardboard Weigh? Sizes and Weights" },
  description:
    "A mill-size cardboard bale weighs 800 to 1,100 pounds and measures about 60 x 30 x 48 inches. See weights for every baler size and how to stack them.",
  alternates: { canonical: "/cardboard-bale-size-and-weight" },
};

const volume = (bale: string) => bale.split(" x ").reduce((v, n) => v * Number(n), 1) / 1728;

export default function BaleSizePage() {
  return (
    <Guide
      path="/cardboard-bale-size-and-weight"
      title="How much does a bale of cardboard weigh?"
      answer={
        <p className="!m-0">
          A full-size bale from a 60-inch baler weighs about <strong>800 to 1,100 pounds</strong> and measures around 60 x 30 x
          48 inches. Small store balers make bales of 150 to 400 pounds.
        </p>
      }
      sources={[sources.harmony, sources.bramidan, sources.epa]}
    >
      <h2>Bale size and weight by baler</h2>
      <div className="scroll">
        <table>
          <thead><tr><th scope="col">Baler</th><th scope="col">Bale (inches)</th><th scope="col">Volume</th><th scope="col">Weight, up to</th></tr></thead>
          <tbody>
            {balers.map((b) => (
              <tr key={b.id}>
                <td><strong>{b.name}</strong></td>
                <td className="whitespace-nowrap">{b.bale}</td>
                <td className="whitespace-nowrap">{volume(b.bale).toFixed(0)} cu ft</td>
                <td className="whitespace-nowrap">{b.maxPounds.toLocaleString("en-US")} lb</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Heavy-duty 60-inch machines can reach 1,500 pounds.</p>

      <h2>Why is my bale lighter than it should be?</h2>
      <ul>
        <li><strong>It was tied too early.</strong> Wait for the baler&apos;s full-bale light or mark.</li>
        <li><strong>Boxes went in whole.</strong> Trapped air doesn&apos;t all come out. Flatten them.</li>
        <li><strong>Loading was lopsided.</strong> Spread cardboard to the corners.</li>
        <li><strong>The baler is losing pressure.</strong> If weights drop over a few weeks, call for service.</li>
      </ul>

      <h2>How do I weigh a bale without a scale?</h2>
      <p>
        Multiply length by width by height in inches, divide by 46,656 to get cubic yards, then multiply by 700 to 1,100
        pounds. That range is the EPA&apos;s for baled cardboard. A 60 x 30 x 48 inch bale is 1.85 cubic yards, so it should fall between
        1,300 and 2,000 pounds by that rule. Most vertical balers don&apos;t press that hard, which is why makers quote 1,100 or
        less. For anything you&apos;re selling, use a scale.
      </p>

      <h2>What does a bale replace?</h2>
      <p>
        One 1,000 pound bale holds what would fill about 9 cubic yards as flattened boxes, or 13 as whole ones. In other words,
        it takes the place of <strong>more than one full 8-yard dumpster</strong>.
      </p>

      <h2>How much floor does a bale need?</h2>
      <p>
        A 60 x 30 inch bale covers 12.5 square feet. Ten of them stacked two high take about 63 square feet, plus room for a
        forklift. Check your fire code and insurer before stacking higher or near sprinklers.
      </p>

      <h2>Can one person move a bale?</h2>
      <p>
        Not by hand. Even a 240 pound bale needs a dolly or pallet jack, and full-size bales need a forklift or a heavy pallet
        jack. Never stand in front of a baler as the bale comes out.
      </p>

      <h2>What is a bale worth?</h2>
      <p>That depends on the market and on how many you have. See <Link href="/pricing">what small sellers get paid</Link>.</p>

      <GuideCta heading="Have bales waiting?" text="Send the count, rough size and ZIP code." label="Get a pickup price" />
    </Guide>
  );
}
