import type { Route } from "./+types/$";
import { Link, data } from "react-router";

export const meta: Route.MetaFunction = () => [
  { title: "404 | IfCalm" },
  { name: "robots", content: "noindex,nofollow" },
];

export function loader() {
  return data(null, { status: 404 });
}

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404</p>
      <h1>页面不存在</h1>
      <p>这个地址还没有对应内容，可能是文章尚未发布或路径输入有误。</p>
      <Link to="/" className="button primary">
        回到首页
      </Link>
    </section>
  );
}
