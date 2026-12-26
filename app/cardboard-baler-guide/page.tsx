import type { Metadata } from "next";
import Link from "next/link";
import { Guide, GuideCta } from "@/components/guide";
import { balers, sources } from "@/lib/balers";

export const metadata: Metadata = {
  title: { absolute: "What Size Cardboard Baler Do I Need? 30 to 60-Inch Guide" },
  description:
    "Match a cardboard baler to your weekly pounds, ceiling height and power supply. Compare 30, 42, 48 and 60-inch vertical balers and horizontal balers.",
  alternates: { canonical: "/cardboard-baler-guide" },
};

export default function BalerGuidePage() {
  return (
    <Guide
      path="/cardboard-baler-guide"
      title="What size cardboard baler do I need?"
      answer={
        <p className="!m-0">
          Pick the smallest one that turns your week&apos;s cardboard into <strong>about five bales or fewer</strong>. For a small
          shop that&apos;s a 30-inch baler. For a supermarket or warehouse it&apos;s a 60-inch, which also makes the size buyers
          like best.
        </p>
      }
      sources={[sources.harmony, sources.m30, sources.bramidan, sources.epa]}
    >
      <h2>Baler sizes compared</h2>
      <p>Bale weights are the most the maker expects for cardboard. Yours will usually come in lower.</p>
      <div className="scroll">
        <table>
          <thead>
            <tr><th scope="col">Baler</th><th scope="col">Bale size (in)</th><th scope="col">Top weight</th><th scope="col">Five bales a week</th><th scope="col">Machine height (in)</th></tr>
          </thead>
          <tbody>
            {balers.map((b) => (
              <tr key={b.id}>
                <td><strong>{b.name}</strong><br /><span className="text-sm text-gray-600">{b.suits}</span></td>
                <td className="whitespace-nowrap">{b.bale}</td>
                <td className="whitespace-nowrap">{b.maxPounds.toLocaleString("en-US")} lb</td>
                <td className="whitespace-nowrap">{(b.maxPounds * 5).toLocaleString("en-US")} lb</td>
                <td>{b.height}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>How do I work out my weekly pounds?</h2>
      <p>
        Count dumpsters. EPA figures put flattened cardboard at 106 pounds a cubic yard and boxes thrown in whole at about 75.
        A full 8-yard dumpster therefore holds roughly <strong>600 to 850 pounds</strong>, or about one bale from a 60-inch
        machine. The <Link href="/baler-cost">baler cost calculator</Link> does the sum for you.
      </p>

      <h2>Will it fit?</h2>
      <ul>
        <li>
          <strong>Ceiling.</strong> This rules out more balers than anything else. Many 60-inch machines stand over 12 feet tall.
          Low-profile ones are about 8 feet, and make a shorter bale of up to 800 pounds.
        </li>
        <li><strong>Way in.</strong> Measure every door between the dock and the spot. Some small balers roll through a 7-foot doorway.</li>
        <li><strong>Room in front.</strong> Leave space to open the door, roll the bale out and turn a pallet jack or forklift.</li>
        <li><strong>Floor.</strong> A flat concrete slab. Ask the supplier about anything above ground level.</li>
      </ul>

      <h2>What power does a baler need?</h2>
      <p>
        One common 30-inch baler has a 2 horsepower motor and runs on ordinary single-phase power, 115 or 230 volts. The 60-inch
        machines we checked use 5.5 to 10 horsepower and need three-phase power at 208, 240 or 480 volts. Look at your panel
        before you order. Bringing in three-phase can cost more than a year&apos;s rent.
      </p>

      <h2>Vertical or horizontal?</h2>
      <p>
        Choose <strong>vertical</strong> for up to about two full-size bales a day. It&apos;s cheaper, takes less floor and one person can run it.
        Choose <strong>horizontal</strong> when loading and tying a vertical takes up someone&apos;s shift. A horizontal can be
        fed by conveyor, and the automatic ones tie their own bales.
      </p>

      <h2>Can I use the same baler for plastic wrap?</h2>
      <p>
        Usually yes, as separate bales. Finish the cardboard bale first. Mixing the two spoils both, because film is a
        contaminant in cardboard.
      </p>

      <h2>Is a compactor better?</h2>
      <p>
        Only if you can&apos;t spare anyone to tie bales. A compactor squeezes loose cardboard into a container that a truck still
        has to haul away, and you pay for each trip. Bales can be stacked, stored and sold.
      </p>

      <GuideCta heading="Get a baler recommendation" text="Send your weekly cardboard, ceiling height and power supply. We'll suggest a size and price the rental." label="Ask about balers" />
    </Guide>
  );
}
