import type { Metadata } from "next";
import Link from "next/link";
import { Guide, GuideCta } from "@/components/guide";
import { sources } from "@/lib/balers";

export const metadata: Metadata = {
  title: { absolute: "How to Bale Cardboard: Steps, Tying and Baler Safety" },
  description:
    "How to bale cardboard in a vertical baler, step by step: what goes in, when to tie, how to eject the bale, and who is allowed to run the machine.",
  alternates: { canonical: "/how-to-bale-cardboard" },
};

export default function HowToBalePage() {
  return (
    <Guide
      path="/how-to-bale-cardboard"
      title="How do you bale cardboard?"
      answer={
        <p className="!m-0">
          Flatten the boxes, load them evenly, press, and repeat until the baler shows a full bale. Then tie every slot, open
          the door and eject the bale onto a pallet. <strong>Only trained staff aged 18 or over may run the machine.</strong>
        </p>
      }
      sources={[sources.dol]}
    >
      <p>These steps fit most vertical balers. Your machine&apos;s manual comes first wherever the two differ.</p>

      <h2>Before you load</h2>
      <ol>
        <li>Check that guards, gate and emergency stop all work.</li>
        <li>Lay cardboard flat across the bottom so scraps don&apos;t block the wire slots.</li>
        <li>Pull out plastic wrap, foam, food, wood and wax-coated boxes. Tape and labels can stay.</li>
      </ol>

      <h2>Making the bale</h2>
      <ol>
        <li>Flatten boxes and lay them in evenly, right into the corners.</li>
        <li>Close the gate and run the press.</li>
        <li>Load again once the press has stopped and gone back up. Never reach in while it moves.</li>
        <li>Keep going until the full-bale light or mark shows.</li>
        <li>Put large flat sheets on top for the last load, to hold the bale together.</li>
      </ol>

      <h2>Tying and ejecting</h2>
      <ol>
        <li>Leave the press down on the bale.</li>
        <li>Open the door the way the manual describes. It can be under pressure.</li>
        <li>Thread a wire through every slot and fasten each one.</li>
        <li>Set a pallet in front, clear everyone away, and eject.</li>
        <li>Tag the bale with the date and weight, and move it somewhere dry.</li>
      </ol>

      <h2>Who is allowed to use a baler?</h2>
      <p>US federal rules set this by age:</p>
      <div className="scroll">
        <table>
          <thead><tr><th scope="col">Age</th><th scope="col">Load</th><th scope="col">Run</th><th scope="col">Unload</th></tr></thead>
          <tbody>
            <tr><td><strong>18 and over</strong></td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
            <tr><td><strong>16 and 17</strong></td><td>Only if every condition is met</td><td>No</td><td>No</td></tr>
            <tr><td><strong>Under 16</strong></td><td>No</td><td>No</td><td>No</td></tr>
          </tbody>
        </table>
      </div>
      <p>For 16 and 17-year-olds to load, all of these must be true:</p>
      <ul>
        <li>The baler meets a listed ANSI safety standard.</li>
        <li>It has a key lock or similar, controlled by someone 18 or over.</li>
        <li>The switch is off when the baler isn&apos;t in use, and it can&apos;t run during loading.</li>
        <li>A notice on the machine names the standard and states the age limits.</li>
      </ul>
      <p>State law can be stricter.</p>

      <h2>How do I clear a jam?</h2>
      <p>
        Stop, switch off and lock out the power, so nobody can restart it, before anyone reaches in. If the press is raised, it
        has to be blocked as well. If your staff haven&apos;t been trained in lockout, call for service.
      </p>

      <h2>Five mistakes that spoil a bale</h2>
      <ul>
        <li>Skipping a wire. The bale bursts on the forklift.</li>
        <li>Baling wet boxes. They mold, and buyers take weight off or refuse them.</li>
        <li>Hiding trash in the middle. It&apos;s found at the mill, and you&apos;re charged for it.</li>
        <li>Tying off half-full. Light bales cost the same to move.</li>
        <li>Storing bales outside uncovered.</li>
      </ul>
      <p>Next, <Link href="/first-bale-pickup">arrange your first bale pickup</Link>.</p>

      <GuideCta heading="Bales stacking up?" text="We price one-time and regular bale pickups across the US." label="Get a pickup price" />
    </Guide>
  );
}
