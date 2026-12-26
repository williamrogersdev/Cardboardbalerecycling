/** Baler classes and rents, read December 26, 2026. Weights are the makers' maximums for cardboard. */
export const BALERS_READ = "2026-12-26";

export interface BalerClass {
  id: string;
  name: string;
  /** Width x depth x height, inches. */
  bale: string;
  maxPounds: number;
  /** Overall machine height, inches. */
  height: string;
  suits: string;
}

export const balers: BalerClass[] = [
  { id: "30", name: "30-inch vertical", bale: "30 x 24 x 30", maxPounds: 240, height: "88 to 96", suits: "Small shops and stockrooms" },
  { id: "42", name: "42 to 46-inch vertical", bale: "46 x 24 x 30", maxPounds: 400, height: "93 to 102", suits: "Pharmacies, larger shops, restaurants" },
  { id: "48", name: "48-inch vertical", bale: "48 x 30 x 48", maxPounds: 750, height: "148", suits: "Mid-size stores and light manufacturing" },
  { id: "60", name: "60-inch vertical (mill size)", bale: "60 x 30 x 48", maxPounds: 1100, height: "147 to 166; low-profile 96", suits: "Supermarkets and warehouses" },
];

/** EPA factors, pounds per cubic yard in an open container. */
export const POUNDS_PER_YARD = { flattened: 106, unflattened: 75 };

export const HORIZONTAL_FROM = 11000;

/** Smallest vertical baler that keeps a week's cardboard to about five bales. */
export function pickBaler(poundsPerWeek: number): BalerClass | null {
  if (poundsPerWeek >= HORIZONTAL_FROM) return null;
  return balers.find((b) => poundsPerWeek / b.maxPounds <= 5) ?? balers[balers.length - 1];
}

export const sources = {
  harmony: { name: "Harmony, vertical baler sizes and weights", href: "https://harmony1.com/products/vertical-balers/" },
  epa: {
    name: "EPA, volume to weight conversion factors",
    href: "https://www.epa.gov/sites/production/files/2016-04/documents/volume_to_weight_conversion_factors_memorandum_04192016_508fnl.pdf",
  },
  wastecare: { name: "WasteCare, 60-inch baler rental", href: "https://www.wastecare.com/Products-Services/Balers/Baler_Rental_Special_60_Inch.htm" },
  ely: { name: "Ely Recycling Equipment, baler rentals", href: "https://www.elyrecyclingequipment.com/rentals/" },
  price: { name: "Recycling.com, what a cardboard baler costs", href: "https://www.recycling.com/cost-cardboard-baler/" },
  dol: { name: "US Department of Labor, Fact Sheet 57", href: "https://www.dol.gov/agencies/whd/fact-sheets/57-child-labor-balers-compactors" },
  occ: { name: "Resource Recycling, December 2026 cardboard prices", href: "https://resource-recycling.com/plastics/2026/12/08/pet-stays-low-hdpe-and-pp-grades-dip/" },
  bramidan: { name: "Equipt, Bramidan 6030 baler specification", href: "https://www.equipt.com/listings/1059741-new-2026-bramidan-6030-vertical-baler-balers-in-ohio" },
  m30: { name: "Harmony, M30HD specification sheet", href: "https://harmony1.com/wp-content/uploads/2016/11/M30HD.pdf" },
};
