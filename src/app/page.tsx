import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getAllPosts();
  const featuredPosts = posts.slice(0, 3);

  return (
    <div className="page-stack">
      <section className="hero">
        <p className="eyebrow">个人博客模板</p>
        <h1>把内容先发出来，再慢慢把网站打磨成你自己的样子。</h1>
        <p className="hero-copy">
          这是一个基于 Next.js 和 Markdown 的博客骨架。你可以直接开始写文章，后面再逐步加入标签、搜索、评论和统计。
        </p>
        <div className="hero-actions">
          <Link href="/blog" className="button button--primary">
            查看文章
          </Link>
          <Link href="/about" className="button button--secondary">
            了解本站
          </Link>
        </div>
      </section>

      <section className="section-header">
        <div>
          <p className="eyebrow">最新内容</p>
          <h2>最近发布的文章</h2>
        </div>
        <Link href="/blog" className="inline-link">
          查看全部
        </Link>
      </section>

      <section className="post-grid">
        {featuredPosts.map((post) => (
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
