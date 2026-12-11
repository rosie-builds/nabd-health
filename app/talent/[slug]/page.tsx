import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { people, getPerson } from "@/lib/data";
import { PersonProfile } from "@/components/PersonProfile";

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) return { title: "Profile not found" };
  return {
    title: `${person.name.en} — ${person.title.en}`,
    description: person.bio.en.slice(0, 150),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();
  return <PersonProfile person={person} />;
}
