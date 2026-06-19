import type { Route } from "./+types/login";
import { Form, data, redirect } from "react-router";

import { apiFetch, getEnv, toJsonBody } from "~/services/api.server";
import { createSessionCookie, destroySessionCookie } from "~/services/session.server";
import type { LoginResult } from "~/types/content";

export const meta: Route.MetaFunction = () => [
  { title: "登录 | 青衍" },
  { name: "description", content: "登录 青衍 用户中心。" },
];

export async function action({ context, request }: Route.ActionArgs) {
  const formData = await request.formData();
  const intent = String(formData.get("intent") ?? "login");

  if (intent === "logout") {
    return redirect("/", {
      headers: { "Set-Cookie": destroySessionCookie(request) },
    });
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return data({ ok: false, message: "请输入邮箱和密码。" }, { status: 400 });
  }

  const env = getEnv(context);
  const result = await apiFetch<LoginResult>(env, "/auth/login", {
    method: "POST",
    body: toJsonBody({ email, password }),
  });

  return redirect("/me", {
    headers: { "Set-Cookie": createSessionCookie(result.token, request) },
  });
}

export default function LoginPage({ actionData }: Route.ComponentProps) {
  return (
    <section className="auth-page">
      <div className="section-heading">
        <p className="eyebrow">Account</p>
        <h1>登录</h1>
      </div>
      <Form method="post" className="form-panel">
        <label>
          邮箱
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          密码
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
        <button type="submit" name="intent" value="login">
          登录
        </button>
        {actionData?.message ? <p className="form-message">{actionData.message}</p> : null}
      </Form>
    </section>
  );
}
