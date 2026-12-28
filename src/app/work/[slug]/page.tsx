import type { Metadata } from "next";
import { notFound } from "next/navigation";
import library from "@/data/portfolio-library.json";
import ProjectExperience, { type PortfolioProject } from "@/components/ProjectExperience";

const projects = library.projects as PortfolioProject[];

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return { title: "Selected Work | Yash Raj" };
  return {
    title: `${project.title} | Yash Raj — Beyond the Frame`,
    description: project.description,
    openGraph: { title: `${project.title} | Yash Raj`, description: project.description, type: "website" },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return <ProjectExperience project={project} />;
}
