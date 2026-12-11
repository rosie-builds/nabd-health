import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { facilities, getFacility } from "@/lib/data";
import { FacilityProfile } from "@/components/FacilityProfile";

export function generateStaticParams() {
  return facilities.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const facility = getFacility(slug);
  if (!facility) return { title: "Facility not found" };
  return {
    title: `${facility.name.en} — Hiring`,
    description: facility.about.en.slice(0, 150),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const facility = getFacility(slug);
  if (!facility) notFound();
  return <FacilityProfile facility={facility} />;
}
