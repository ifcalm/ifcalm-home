import type { Route } from "./+types/me";
import { Link, data, redirect } from "react-router";

import { apiFetch, getEnv } from "~/services/api.server";
import { getSessionToken } from "~/services/session.server";
import type { UserProfile } from "~/types/content";

export const meta: Route.MetaFunction = () => [
  { title: "用户中心 | IfCalm" },
  { name: "description", content: "IfCalm 用户中心。" },
];

export async function loader({ context, request }: Route.LoaderArgs) {
  if (!getSessionToken(request)) {
    return redirect("/login");
  }

  const env = getEnv(context);
  const user = await apiFetch<UserProfile>(env, "/me", { request });
  return data({ user });
}

export default function MePage({ loaderData }: Route.ComponentProps) {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Profile</p>
        <h1>用户中心</h1>
      </div>
      <div className="profile-panel">
        <dl>
          <div>
            <dt>昵称</dt>
            <dd>{loaderData.user.name}</dd>
          </div>
          <div>
            <dt>邮箱</dt>
            <dd>{loaderData.user.email}</dd>
          </div>
          <div>
            <dt>角色</dt>
            <dd>{loaderData.user.role}</dd>
          </div>
        </dl>
        <Link to="/articles" className="button secondary">
          继续阅读
        </Link>
      </div>
    </section>
  );
}
