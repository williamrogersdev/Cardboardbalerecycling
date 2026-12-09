import type { LocationContent } from "./types";
import { statesA } from "./states-a";
import { statesB } from "./states-b";
import { statesC } from "./states-c";
import { citiesA } from "./cities-a";
import { citiesB } from "./cities-b";
import { stateExtras } from "./extras-states";
import { cityExtras } from "./extras-cities";

export type { LocationContent } from "./types";

function withExtras(
  base: Record<string, LocationContent>,
  extras: Record<string, { h: string; p: string }>
): Record<string, LocationContent> {
  return Object.fromEntries(
    Object.entries(base).map(([key, value]) => [
      key,
      extras[key]
        ? { ...value, sections: [...value.sections, extras[key]] }
        : value,
    ])
  );
}

const states = withExtras({ ...statesA, ...statesB, ...statesC }, stateExtras);

const cities = withExtras({ ...citiesA, ...citiesB }, cityExtras);

export const stateAbbreviations: Record<string, string> = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
  Colorado: "CO", Connecticut: "CT", Delaware: "DE", Florida: "FL", Georgia: "GA",
  Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA",
  Kansas: "KS", Kentucky: "KY", Louisiana: "LA", Maine: "ME", Maryland: "MD",
  Massachusetts: "MA", Michigan: "MI", Minnesota: "MN", Mississippi: "MS",
  Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV",
  "New Hampshire": "NH", "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY",
  "North Carolina": "NC", "North Dakota": "ND", Ohio: "OH", Oklahoma: "OK",
  Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI", "South Carolina": "SC",
  "South Dakota": "SD", Tennessee: "TN", Texas: "TX", Utah: "UT", Vermont: "VT",
  Virginia: "VA", Washington: "WA", "West Virginia": "WV", Wisconsin: "WI",
  Wyoming: "WY",
};

export function getStateContent(stateSlug: string): LocationContent | undefined {
  return states[stateSlug];
}

export function getCityContent(
  stateSlug: string,
  citySlug: string
): LocationContent | undefined {
  return cities[`${stateSlug}/${citySlug}`];
}
