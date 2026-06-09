import { notFound } from "next/navigation";
import { getAllPublications, getPublicationBySlug } from "@/lib/content";
import { Masthead, Colophon } from "@/components/site-chrome";
import { PoemLayout } from "@/components/layouts/poem-layout";
import { ArticleLayout } from "@/components/layouts/article-layout";
import { ManualLayout } from "@/components/layouts/manual-layout";
import { compileMDX } from "next-mdx-remote/rsc";
import { PullQuote, Note, Break, Epigraph, Figure, StageGrid, Stage } from "@/components/mdx-components";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPublications().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);
  if (!pub) return {};
  return {
    title: `${pub.frontmatter.title} — Asfandyar`,
    description: pub.frontmatter.excerpt,
  };
}

export default async function PublicationPage({ params }: Props) {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);
  if (!pub) notFound();

  const { content } = await compileMDX({
    source: pub.content,
    components: { PullQuote, Note, Break, Epigraph, Figure, StageGrid, Stage },
    options: { parseFrontmatter: false },
  });

  const Layout =
    pub.frontmatter.type === "poem"
      ? PoemLayout
      : pub.frontmatter.type === "manual"
        ? ManualLayout
        : ArticleLayout;

  return (
    <main className="min-h-screen bg-paper text-ink font-mono">
      <Masthead />
      <Layout frontmatter={pub.frontmatter}>{content}</Layout>
      <Colophon />
    </main>
  );
}
