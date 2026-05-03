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
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">IfCalm Content OS</p>
          <h1>
            <span>为长期写作、</span>
            <span>书籍沉淀和</span>
            <span>AI 查询搭建</span>
            <span>一个安静但强大的</span>
            <span>内容站。</span>
          </h1>
          <p>
            <span>用 React Router Framework Mode</span>
            <span>承接服务端数据加载、表单提交、登录会话、</span>
            <span>评论和后台管理，把外部 API 与密钥</span>
            <span>留在 Cloudflare Workers 服务端边界内。</span>
          </p>
          <div className="hero-actions">
            <Link to="/articles" className="button primary">
              开始阅读
            </Link>
            <Link to="/admin" className="button secondary">
              管理内容
            </Link>
          </div>
        </div>

        <div className="hero-board" aria-label="内容站能力概览">
          <div className="board-topline">
            <span>Framework Mode</span>
            <strong>SSR</strong>
          </div>
          <div className="board-window">
            <span className="window-dot green" />
            <span className="window-dot yellow" />
            <span className="window-dot purple" />
            <div className="query-card">
              <span>Ask IfCalm AI</span>
              <strong>“帮我找出这本书里关于平静的章节。”</strong>
            </div>
            <div className="metric-row">
              <span>loader</span>
              <span>action</span>
              <span>secrets</span>
            </div>
          </div>
          <div className="status-strip">
            <span>数据来源</span>
            <strong>{loaderData.fromApi ? "Go API" : "本地演示数据"}</strong>
          </div>
        </div>
      </section>

      <section className="feature-strip" aria-label="站点能力">
        <div>
          <span>01</span>
          <strong>文章与书籍</strong>
          <p>结构化承载长文、章节、专题和后续检索。</p>
        </div>
        <div>
          <span>02</span>
          <strong>登录与评论</strong>
          <p>action 处理提交，HttpOnly Cookie 管理会话。</p>
        </div>
        <div>
          <span>03</span>
          <strong>AI 查询</strong>
          <p>外部 API 统一在服务端封装，密钥不进客户端。</p>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">Latest Articles</p>
          <h2>从这里开始构建内容网络</h2>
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
    </div>
  );
}
