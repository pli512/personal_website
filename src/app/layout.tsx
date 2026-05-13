import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "个人博客",
    template: "%s | 个人博客",
  },
  description: "使用 Next.js 和 Markdown 搭建的个人博客示例。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full">
        <div className="site-shell">
          <header className="site-header">
            <div className="site-header__inner">
              <Link href="/" className="site-brand">
                Personal Blog
              </Link>
              <nav className="site-nav" aria-label="主导航">
                <Link href="/">首页</Link>
                <Link href="/blog">博客</Link>
                <Link href="/about">关于</Link>
              </nav>
            </div>
          </header>
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <p>使用 Next.js 16 和 Markdown 构建。</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
