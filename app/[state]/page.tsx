import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceAreas } from "@/lib/data";
import { placeSlug } from "@/lib/utils";
import { getStateContent } from "@/lib/locations";
import { LocationBody } from "@/components/locations/location-body";
import { OrganizationJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";

interface StatePageProps {
  params: Promise<{
    state: string;
  }>;
}

function findState(stateSlug: string) {
  return serviceAreas.find((area) => placeSlug(area.state) === stateSlug);
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return serviceAreas.map((area) => ({
    state: placeSlug(area.state),
  }));
}

export async function generateMetadata({
  params,
}: StatePageProps): Promise<Metadata> {
  const { state } = await params;
  const stateName = findState(state)?.state ?? state;
  const content = getStateContent(state);

  return {
    title: { absolute: `Cardboard Bale Recycling in ${stateName}` },
    description:
      content?.meta ??
      `Cardboard bale pickup, OCC bale sales and baler rental in ${stateName}. Request a free quote.`,
    keywords: [
      `${stateName} cardboard recycling`,
      `cardboard bale pickup ${stateName}`,
      `sell cardboard bales ${stateName}`,
      `cardboard recycling services ${stateName}`,
    ],
    alternates: { canonical: `/${state}` },
  };
}

export default async function StatePage({ params }: StatePageProps) {
  const { state } = await params;
  const stateService = findState(state);
  const content = getStateContent(state);

  if (!stateService || !content) {
    notFound();
  }

  const stateName = stateService.state;

  return (
    <>
      <OrganizationJsonLd state={stateName} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.cardboardbalerecycling.com" },
          { name: "Service Areas", url: "https://www.cardboardbalerecycling.com/service-areas" },
          { name: stateName, url: `https://www.cardboardbalerecycling.com/${state}` },
        ]}
      />
      <LocationBody
        label={stateName}
        title={`Cardboard bale recycling in ${stateName}`}
        content={content}
        links={{
          heading: `City pages in ${stateName}`,
          items: stateService.cities.map((city) => ({
            href: `/${state}/${placeSlug(city)}`,
            text: city,
          })),
        }}
      />
    </>
  );
}
