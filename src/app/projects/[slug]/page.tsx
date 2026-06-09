import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { Masthead, Colophon } from "@/components/site-chrome";
import { ProjectLayout } from "@/components/layouts/project-layout";
import { compileMDX } from "next-mdx-remote/rsc";
import { PullQuote, Note, Break, Epigraph } from "@/components/mdx-components";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.frontmatter.title} — Asfandyar`,
    description: project.frontmatter.excerpt,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { content } = await compileMDX({
    source: project.content,
    components: { PullQuote, Note, Break, Epigraph },
    options: { parseFrontmatter: false },
  });

  return (
    <main className="min-h-screen bg-paper text-ink font-mono">
      <Masthead />
      <ProjectLayout frontmatter={project.frontmatter}>{content}</ProjectLayout>
      <Colophon />
    </main>
  );
}
