import type { Route } from "./+types/home";
import { Link, data } from "react-router";

import { fallbackArticles } from "~/data/fallback.server";
import { apiFetch, getEnv } from "~/services/api.server";
import type { ArticleSummary } from "~/types/content";

export const meta: Route.MetaFunction = () => [
  { title: "IfCalm | 内容、书籍与 AI 查询" },
  { name: "description", content: "IfCalm 内容站首页，聚合文章、书籍、评论和 AI 查询。" },
];

export async function loader({ context }: Route.LoaderArgs) {
  try {
    const env = getEnv(context);
    const articles = await apiFetch<ArticleSummary[]>(env, "/articles?limit=3");
    return data({ articles, fromApi: true });
  } catch {
    return data({ articles: fallbackArticles, fromApi: false });
  }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <section className="home-grid">
      <div className="hero">
        <p className="eyebrow">Content Platform</p>
        <h1>一个面向长期内容、书籍和 AI 查询的站点骨架。</h1>
        <p>
          首页、文章、登录、用户中心和后台入口已经接入 React Router Framework
          Mode，可以继续扩展评论、书籍章节、AI 查询和管理能力。
        </p>
        <div className="hero-actions">
          <Link to="/articles" className="button primary">
            浏览文章
          </Link>
          <Link to="/admin" className="button secondary">
            进入后台
          </Link>
        </div>
      </div>

      <aside className="status-panel" aria-label="服务端状态">
        <span>数据来源</span>
        <strong>{loaderData.fromApi ? "Go API" : "本地演示数据"}</strong>
        <p>真实部署后由 Worker 的 loader 在服务端调用 GO_API_BASE_URL。</p>
      </aside>

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">Latest</p>
          <h2>最新文章</h2>
        </div>
        <div className="article-list compact">
          {loaderData.articles.map((article) => (
            <Link to={`/articles/${article.slug}`} className="article-card" key={article.id}>
              <time>{article.publishedAt}</time>
              <h3>{article.title}</h3>
              <p>{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
