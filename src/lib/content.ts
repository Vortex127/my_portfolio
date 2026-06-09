import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_DIR = path.join(process.cwd(), "content", "publications");

export type ContentType = "poem" | "article" | "manual";

export type Publication = {
  slug: string;
  title: string;
  type: ContentType;
  year: string;
  venue: string;
  kind: string;
  excerpt: string;
  draft?: boolean;
  readingTime?: string;
  // poem-specific
  collection?: string;
  // article-specific
  publication?: string;
  // manual-specific
  client?: string;
  version?: string;
};

export function getAllPublications(): Publication[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => /\.(md|mdx)$/.test(f));

  return files
    .map((file) => {
      const slug = file.replace(/\.(md|mdx)$/, "");
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const rt = readingTime(content);

      return {
        slug,
        title: data.title ?? slug,
        type: (data.type ?? "article") as ContentType,
        year: data.year ?? "",
        venue: data.venue ?? data.publication ?? data.collection ?? "",
        kind: data.kind ?? data.type ?? "Essay",
        excerpt: data.excerpt ?? "",
        draft: data.draft ?? false,
        readingTime: rt.text,
        collection: data.collection,
        publication: data.publication,
        client: data.client,
        version: data.version,
      } satisfies Publication;
    })
    .filter((p) => !p.draft)
    .sort((a, b) => Number(b.year) - Number(a.year));
}

export function getPublicationBySlug(slug: string): {
  frontmatter: Publication;
  content: string;
} | null {
  const extensions = ["mdx", "md"];
  let filePath: string | null = null;

  for (const ext of extensions) {
    const candidate = path.join(CONTENT_DIR, `${slug}.${ext}`);
    if (fs.existsSync(candidate)) {
      filePath = candidate;
      break;
    }
  }

  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const rt = readingTime(content);

  return {
    frontmatter: {
      slug,
      title: data.title ?? slug,
      type: (data.type ?? "article") as ContentType,
      year: data.year ?? "",
      venue: data.venue ?? data.publication ?? data.collection ?? "",
      kind: data.kind ?? data.type ?? "Essay",
      excerpt: data.excerpt ?? "",
      draft: data.draft ?? false,
      readingTime: rt.text,
      collection: data.collection,
      publication: data.publication,
      client: data.client,
      version: data.version,
    },
    content,
  };
}
