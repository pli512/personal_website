import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "这个博客的说明页。",
};

export default function AboutPage() {
  return (
    <section className="about-card">
      <p className="eyebrow">About</p>
      <h1>这是一个适合继续扩展的博客起点。</h1>
      <div className="stack-lg">
        <p>
          当前版本已经具备最基本的博客能力：文章列表、详情页、静态生成和 Markdown 内容读取。
        </p>
        <p>
          接下来你可以把文案换成自己的介绍，继续补充头像、项目、友情链接，或者加入标签和归档页。
        </p>
      </div>
    </section>
  );
}
