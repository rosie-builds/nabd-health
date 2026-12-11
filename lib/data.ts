import { cities, specialties, type CityId, type SpecialtyId, type Loc } from "./taxonomy";
import { doctors } from "./doctors";
import { nurses } from "./nurses";
import { facilities } from "./facilities";
import { jobs } from "./jobs";

export { cities, specialties, facilities, jobs };
export type { CityId, SpecialtyId, Loc };

export const people = [...doctors, ...nurses];

export function cityName(id: CityId, lang: "en" | "ar" = "en") {
  const c = cities.find((x) => x.id === id);
  return c ? c[lang] : id;
}

export function specialtyName(id: SpecialtyId, lang: "en" | "ar" = "en") {
  const s = specialties.find((x) => x.id === id);
  return s ? s[lang] : id;
}

export function getPerson(slug: string) {
  return people.find((p) => p.slug === slug);
}

export function getFacility(slug: string) {
  return facilities.find((f) => f.slug === slug);
}

export function facilityName(slug: string, lang: "en" | "ar" = "en") {
  const f = getFacility(slug);
  return f ? f.name[lang] : slug;
}

export function jobsForFacility(slug: string) {
  return jobs.filter((j) => j.facility === slug);
}

export function relatedPeople(slug: string, limit = 3) {
  const person = getPerson(slug);
  if (!person) return [];
  return people
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const score = (x: typeof a) =>
        (x.specialty === person.specialty ? 2 : 0) + (x.city === person.city ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
}

export const stats = [
  { value: 1240, suffix: "+", key: "profiles" },
  { value: 320, suffix: "+", key: "facilities" },
  { value: 27, suffix: "", key: "governorates" },
  { value: 48, suffix: "h", key: "shortlist" },
] as const;
