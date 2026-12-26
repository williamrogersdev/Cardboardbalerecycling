import type { Metadata } from "next";
import Link from "next/link";
import { Guide, GuideCta } from "@/components/guide";
import { sources } from "@/lib/balers";

export const metadata: Metadata = {
  title: { absolute: "Cardboard Bale Pickup: How Many Bales Do You Need?" },
  description:
    "How many cardboard bales it takes to get a pickup, what the truck needs at your site, and how to set up a schedule with a recycler for the first time.",
  alternates: { canonical: "/first-bale-pickup" },
};

export default function FirstPickupPage() {
  return (
    <Guide
      path="/first-bale-pickup"
      title="How many bales do I need for a pickup?"
      answer={
        <p className="!m-0">
          There&apos;s no fixed number. A full truck is about <strong>40 bales of 1,000 pounds</strong> and gets the best price.
          Smaller stops depend on whether a truck already passes near you, so the route matters as much as the count.
        </p>
      }
      sources={[sources.harmony]}
    >
      <h2>What can I expect for my number of bales?</h2>
      <div className="scroll">
        <table>
          <thead><tr><th scope="col">Full-size bales ready</th><th scope="col">Likely pickup</th><th scope="col">Likely money</th></tr></thead>
          <tbody>
            <tr><td><strong>1 to 5</strong></td><td>Box truck or a shared route</td><td>A charge, or free if you&apos;re on the way</td></tr>
            <tr><td><strong>6 to 20</strong></td><td>Part load</td><td>Often free, sometimes a small payment</td></tr>
            <tr><td><strong>20 to 40</strong></td><td>Part or full trailer</td><td>Usually a payment, less freight</td></tr>
            <tr><td><strong>40 or more</strong></td><td>Full truckload</td><td>Best price per ton</td></tr>
          </tbody>
        </table>
      </div>
      <p>These are rules of thumb, and a mill close by can improve every row.</p>

      <h2>How long will it take to fill a truck?</h2>
      <p>
        Divide 40 by your bales a week. A store making 2 a week needs 20 weeks, which is too long to store them. Ask for a
        regular small pickup instead, or combine with other branches or neighbors on one route.
      </p>

      <h2>What does the truck need?</h2>
      <ul>
        <li><strong>A dock, or a forklift outside.</strong> Without either, ask for a lift gate and check its weight limit.</li>
        <li><strong>A way to load.</strong> A full-size bale needs a forklift or heavy pallet jack. Ask who does the loading.</li>
        <li><strong>Room to turn.</strong> A 53-foot trailer needs more space than a garbage truck. Send a photo of the yard.</li>
        <li><strong>A time that works.</strong> Say when deliveries block the dock.</li>
      </ul>

      <h2>What do I send to get a price?</h2>
      <ol>
        <li>Bales ready now, and bales made each week.</li>
        <li>Average size and weight. <Link href="/cardboard-bale-size-and-weight">Look up yours</Link> if you don&apos;t have a scale.</li>
        <li>Two photos: one of the stack and one of a bale up close.</li>
        <li>ZIP code, dock details and opening hours.</li>
      </ol>

      <h2>How do I make pickups run themselves?</h2>
      <p>
        Set a trigger, not a date. &quot;Call at 15 bales&quot; keeps up with busy and slow months better than every other
        Tuesday. Mark the 15th spot on the floor, so whoever fills it knows to call.
      </p>

      <h2>What paperwork should I keep?</h2>
      <p>
        A signed receipt with the bale count, the scale ticket and the payment record. They settle arguments about weight, and
        they prove you recycle if your state or city asks.
      </p>

      <GuideCta heading="Book a first pickup" text="Send your bale count and ZIP code, and we'll price the options." label="Get a pickup price" />
    </Guide>
  );
}
