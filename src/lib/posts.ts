import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

export type Post = PostMeta & {
  contentHtml: string;
};

type Frontmatter = {
  title?: string;
  date?: string;
  summary?: string;
};

function sortPostsByDate(posts: PostMeta[]) {
  return posts.sort(
    (left, right) =>
      new Date(right.date).getTime() - new Date(left.date).getTime(),
  );
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const filenames = await fs.readdir(postsDirectory);

  const posts = await Promise.all(
    filenames
      .filter((filename) => filename.endsWith(".md"))
      .map(async (filename) => {
        const slug = filename.replace(/\.md$/, "");
        const fullPath = path.join(postsDirectory, filename);
        const fileContents = await fs.readFile(fullPath, "utf8");
        const { data } = matter(fileContents);
        const frontmatter = data as Frontmatter;

        return {
          slug,
          title: frontmatter.title ?? slug,
          date: frontmatter.date ?? "",
          summary: frontmatter.summary ?? "",
        };
      }),
  );

  return sortPostsByDate(posts);
}

export async function getPostSlugs(): Promise<string[]> {
  const posts = await getAllPosts();
  return posts.map((post) => post.slug);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);

  try {
    const fileContents = await fs.readFile(fullPath, "utf8");
    const { data, content } = matter(fileContents);
    const frontmatter = data as Frontmatter;
    const processedContent = await remark().use(html).process(content);

    return {
      slug,
      title: frontmatter.title ?? slug,
      date: frontmatter.date ?? "",
      summary: frontmatter.summary ?? "",
      contentHtml: processedContent.toString(),
    };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }

    throw error;
  }
}
