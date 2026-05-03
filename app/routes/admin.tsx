import type { Route } from "./+types/admin";
import { Form, data, redirect } from "react-router";

import { apiFetch, getEnv, toJsonBody } from "~/services/api.server";
import { getSessionToken } from "~/services/session.server";

export const meta: Route.MetaFunction = () => [
  { title: "后台 | IfCalm" },
  { name: "robots", content: "noindex,nofollow" },
];

export async function loader({ request }: Route.LoaderArgs) {
  if (!getSessionToken(request)) {
    return redirect("/login");
  }

  return data({ ready: true });
}

export async function action({ context, request }: Route.ActionArgs) {
  if (!getSessionToken(request)) {
    return redirect("/login");
  }

  const env = getEnv(context);
  const formData = await request.formData();
  const intent = String(formData.get("intent"));
  const slug = String(formData.get("slug") ?? "").trim();

  if (intent === "create") {
    await apiFetch(env, "/admin/articles", {
      method: "POST",
      request,
      body: toJsonBody({
        title: String(formData.get("title") ?? ""),
        slug,
        excerpt: String(formData.get("excerpt") ?? ""),
        content: String(formData.get("content") ?? ""),
      }),
    });
    return data({ ok: true, message: "文章已创建。" });
  }

  if (intent === "update") {
    await apiFetch(env, `/admin/articles/${slug}`, {
      method: "PUT",
      request,
      body: toJsonBody({
        title: String(formData.get("title") ?? ""),
        excerpt: String(formData.get("excerpt") ?? ""),
        content: String(formData.get("content") ?? ""),
      }),
    });
    return data({ ok: true, message: "文章已更新。" });
  }

  if (intent === "delete") {
    await apiFetch(env, `/admin/articles/${slug}`, {
      method: "DELETE",
      request,
    });
    return data({ ok: true, message: "文章已删除。" });
  }

  return data({ ok: false, message: "未知操作。" }, { status: 400 });
}

export default function AdminPage({ actionData }: Route.ComponentProps) {
  return (
    <section className="admin-page">
      <div className="section-heading">
        <p className="eyebrow">Admin</p>
        <h1>后台入口</h1>
      </div>
      <Form method="post" className="form-panel wide">
        <label>
          标题
          <input name="title" placeholder="文章标题" />
        </label>
        <label>
          Slug
          <input name="slug" placeholder="article-slug" required />
        </label>
        <label>
          摘要
          <input name="excerpt" placeholder="列表页摘要" />
        </label>
        <label>
          正文
          <textarea name="content" rows={8} placeholder="文章正文" />
        </label>
        <div className="button-row">
          <button type="submit" name="intent" value="create">
            创建
          </button>
          <button type="submit" name="intent" value="update">
            更新
          </button>
          <button type="submit" name="intent" value="delete" className="danger">
            删除
          </button>
        </div>
        {actionData?.message ? <p className="form-message">{actionData.message}</p> : null}
      </Form>
    </section>
  );
}
