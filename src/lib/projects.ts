import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export type ProjectStatus = "production" | "open-source" | "internal" | "archived" | "wip";
export type ProjectCategory = "engineering" | "experiment" | "tool";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  tech: string[];
  excerpt: string;
  repo?: string;
  live?: string;
  client?: string;
  draft?: boolean;
  readingTime?: string;
};

export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];

  const files = fs.readdirSync(PROJECTS_DIR).filter((f) => /\.(md|mdx)$/.test(f));

  return files
    .map((file) => {
      const slug = file.replace(/\.(md|mdx)$/, "");
      const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const rt = readingTime(content);

      return {
        slug,
        title: data.title ?? slug,
        category: (data.category ?? "engineering") as ProjectCategory,
        status: (data.status ?? "production") as ProjectStatus,
        year: data.year ?? "",
        tech: Array.isArray(data.tech) ? data.tech : (data.tech ?? "").split("·").map((t: string) => t.trim()).filter(Boolean),
        excerpt: data.excerpt ?? "",
        repo: data.repo,
        live: data.live,
        client: data.client,
        draft: data.draft ?? false,
        readingTime: rt.text,
      } satisfies Project;
    })
    .filter((p) => !p.draft)
    .sort((a, b) => Number(b.year) - Number(a.year));
}

export function getProjectBySlug(slug: string): {
  frontmatter: Project;
  content: string;
} | null {
  const extensions = ["mdx", "md"];
  let filePath: string | null = null;

  for (const ext of extensions) {
    const candidate = path.join(PROJECTS_DIR, `${slug}.${ext}`);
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
      category: (data.category ?? "engineering") as ProjectCategory,
      status: (data.status ?? "production") as ProjectStatus,
      year: data.year ?? "",
      tech: Array.isArray(data.tech) ? data.tech : (data.tech ?? "").split("·").map((t: string) => t.trim()).filter(Boolean),
      excerpt: data.excerpt ?? "",
      repo: data.repo,
      live: data.live,
      client: data.client,
      draft: data.draft ?? false,
      readingTime: rt.text,
    },
    content,
  };
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  production: "Production",
  "open-source": "Open Source",
  internal: "Internal",
  archived: "Archived",
  wip: "In Progress",
};
