import type { CityId, Loc, Role, Availability, SpecialtyId } from "./taxonomy";

export type Person = {
  slug: string;
  name: Loc;
  role: Role;
  title: Loc;
  specialty: SpecialtyId;
  city: CityId;
  experience: number;
  availability: Availability;
  photo: string;
  bio: Loc;
  skills: Loc[];
  languages: Loc[];
  shift: Loc;
};

export type FacilityType = "hospital" | "clinic" | "center";

export type Facility = {
  slug: string;
  name: Loc;
  city: CityId;
  type: FacilityType;
  beds: number;
  photo: string;
  about: Loc;
  departments: Loc[];
  hiring: Loc;
};

export type JobType = "full-time" | "part-time" | "locum";

export type Job = {
  id: string;
  title: Loc;
  facility: string;
  city: CityId;
  specialty: SpecialtyId;
  type: JobType;
  experience: Loc;
  salary: Loc;
  postedDays: number;
  summary: Loc;
  responsibilities: Loc[];
};
