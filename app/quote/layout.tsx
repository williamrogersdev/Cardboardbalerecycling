import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Get a Cardboard Bale Pickup or Baler Rental Quote" },
  description:
    "Request a free, no-obligation quote for commercial cardboard bale pickup, OCC bale sales, loose cardboard collection, or baler rental.",
  alternates: { canonical: "/quote" },
};

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
