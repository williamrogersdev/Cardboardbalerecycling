"use client";

import { useState } from "react";
import { HORIZONTAL_FROM, POUNDS_PER_YARD, pickBaler } from "@/lib/balers";

const WEEKS = 52 / 12;
const num = (v: string) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const usd = (n: number) => `$${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
const input = "mt-2 min-h-11 w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-base";

export default function BalerCostCalculator() {
  const [yards, setYards] = useState("8");
  const [loads, setLoads] = useState("3");
  const [flat, setFlat] = useState(true);
  const [bill, setBill] = useState("500");
  const [rent, setRent] = useState("300");
  const [price, setPrice] = useState("40");

  const pounds = num(yards) * num(loads) * (flat ? POUNDS_PER_YARD.flattened : POUNDS_PER_YARD.unflattened);
  const baler = pickBaler(pounds);
  const income = ((pounds * WEEKS) / 2000) * num(price);
  const saving = num(bill) - num(rent) + income;

  const field = (id: string, label: string, value: string, set: (v: string) => void) => (
    <div>
      <label htmlFor={id} className="block font-semibold">{label}</label>
      <input id={id} inputMode="decimal" value={value} onChange={(e) => set(e.target.value.replace(/[^\d.]/g, ""))} className={input} />
    </div>
  );

  return (
    <div className="my-8 rounded-xl border border-gray-300 bg-gray-50 p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="yards" className="block font-semibold">Cardboard dumpster size</label>
          <select id="yards" value={yards} onChange={(e) => setYards(e.target.value)} className={input}>
            {[2, 4, 6, 8, 30, 40].map((y) => <option key={y} value={y}>{y} yards</option>)}
          </select>
        </div>
        {field("loads", "Full dumpsters a week", loads, setLoads)}
        <div>
          <label htmlFor="flat" className="block font-semibold">Are boxes flattened?</label>
          <select id="flat" value={flat ? "yes" : "no"} onChange={(e) => setFlat(e.target.value === "yes")} className={input}>
            <option value="yes">Yes</option>
            <option value="no">Not usually</option>
          </select>
        </div>
        {field("bill", "Cardboard hauling cost you'd drop ($ a month)", bill, setBill)}
        {field("rent", "Baler rent ($ a month)", rent, setRent)}
        {field("price", "What a buyer pays for bales ($ a ton)", price, setPrice)}
      </div>
      <div aria-live="polite" className="mt-6">
        {pounds > 0 ? (
          <>
            <p className="!my-0 text-2xl font-bold text-primary-700">
              {saving >= 0 ? `${usd(saving)} a month better off` : `${usd(saving)} a month worse off`}
            </p>
            <p className="!mb-0">
              You throw away about {Math.round(pounds).toLocaleString("en-US")} pounds of cardboard a week.{" "}
              {baler
                ? `That suits a ${baler.name} baler, making about ${Math.max(1, Math.round(pounds / baler.maxPounds))} ${Math.round(pounds / baler.maxPounds) <= 1 ? "bale" : "bales"} a week at full weight.`
                : `Above ${HORIZONTAL_FROM.toLocaleString("en-US")} pounds, price a horizontal baler too.`}
            </p>
            <p className="!mb-0">
              {usd(num(bill))} of hauling saved, plus {usd(income)} for bales, less {usd(num(rent))} rent. Labor, wire and power
              aren&apos;t included.
            </p>
          </>
        ) : (
          <p className="!my-0">Enter how many dumpsters you fill.</p>
        )}
      </div>
    </div>
  );
}
