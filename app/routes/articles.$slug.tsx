import type { Route } from "./+types/articles.$slug";
import { Form, data, redirect } from "react-router";

import { fallbackArticleDetails } from "~/data/fallback.server";
import { apiFetch, getEnv, toJsonBody } from "~/services/api.server";
import type { ArticleDetail } from "~/types/content";

export async function loader({ context, params }: Route.LoaderArgs) {
  try {
    const env = getEnv(context);
    const article = await apiFetch<ArticleDetail>(env, `/articles/${params.slug}`);
    return data({ article, fromApi: true });
  } catch {
    const article = fallbackArticleDetails[params.slug ?? ""];
    if (!article) {
      throw redirect("/404");
    }
    return data({ article, fromApi: false });
  }
}

export async function action({ context, request, params }: Route.ActionArgs) {
  const env = getEnv(context);
  const formData = await request.formData();
  const content = String(formData.get("content") ?? "").trim();

  if (!content) {
    return data({ ok: false, message: "评论内容不能为空。" }, { status: 400 });
  }

  await apiFetch(env, `/articles/${params.slug}/comments`, {
    method: "POST",
    request,
    body: toJsonBody({ content }),
  });

  return data({ ok: true, message: "评论已提交。" });
}

export const meta: Route.MetaFunction = ({ data }) => [
  { title: data ? `${data.article.title} | IfCalm` : "文章详情 | IfCalm" },
  { name: "description", content: data?.article.excerpt ?? "IfCalm 文章详情。" },
];

export default function ArticleDetailPage({ loaderData, actionData }: Route.ComponentProps) {
  const { article } = loaderData;

  return (
    <article className="article-detail">
      <header>
        <p className="eyebrow">{article.author}</p>
        <h1>{article.title}</h1>
        <time>{article.publishedAt}</time>
        {!loaderData.fromApi ? <p className="muted">当前显示本地演示数据。</p> : null}
      </header>
      <div className="prose">{article.content}</div>

      <section className="comment-box">
        <h2>发表评论</h2>
        <Form method="post">
          <textarea name="content" rows={5} placeholder="写下你的想法" />
          <button type="submit">提交评论</button>
        </Form>
        {actionData?.message ? <p className="form-message">{actionData.message}</p> : null}
      </section>
    </article>
  );
}
