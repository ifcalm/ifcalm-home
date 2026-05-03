import type { Route } from "./+types/articles._index";
import { Link, data } from "react-router";

import { fallbackArticles } from "~/data/fallback.server";
import { apiFetch, getEnv } from "~/services/api.server";
import type { ArticleSummary } from "~/types/content";

export const meta: Route.MetaFunction = () => [
  { title: "文章 | IfCalm" },
  { name: "description", content: "IfCalm 文章列表。" },
];

export async function loader({ context }: Route.LoaderArgs) {
  try {
    const env = getEnv(context);
    const articles = await apiFetch<ArticleSummary[]>(env, "/articles");
    return data({ articles, fromApi: true });
  } catch {
    return data({ articles: fallbackArticles, fromApi: false });
  }
}

export default function ArticlesIndex({ loaderData }: Route.ComponentProps) {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Articles</p>
        <h1>文章列表</h1>
        {!loaderData.fromApi ? <p className="muted">当前显示本地演示数据。</p> : null}
      </div>
      <div className="article-list">
        {loaderData.articles.map((article) => (
          <Link to={`/articles/${article.slug}`} className="article-card" key={article.id}>
            <time>{article.publishedAt}</time>
            <h2>{article.title}</h2>
            <p>{article.excerpt}</p>
            <span>{article.author}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
