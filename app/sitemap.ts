import { MetadataRoute } from "next";
import { serviceAreas } from "@/lib/data";
import { LOCATIONS_CHANGED, pageDates } from "@/lib/page-dates";
import { placeSlug } from "@/lib/utils";

const baseUrl = "https://www.cardboardbalerecycling.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(pageDates).map(([path, lastModified]) => ({ url: `${baseUrl}${path}`, lastModified })),
    ...serviceAreas.flatMap((area) => [
      { url: `${baseUrl}/${placeSlug(area.state)}`, lastModified: LOCATIONS_CHANGED },
      ...area.cities.map((city) => ({
        url: `${baseUrl}/${placeSlug(area.state)}/${placeSlug(city)}`,
        lastModified: LOCATIONS_CHANGED,
      })),
    ]),
  ];
}
