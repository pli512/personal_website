import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "博客",
  description: "所有文章列表。",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="page-stack">
      <section className="section-header">
        <div>
          <p className="eyebrow">Blog</p>
          <h2>全部文章</h2>
        </div>
      </section>

      <section className="post-grid">
        {posts.map((post) => (
          <article key={post.slug} className="post-card">
            <p className="post-date">{post.date}</p>
            <h3>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p>{post.summary}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
