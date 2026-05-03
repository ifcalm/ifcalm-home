import type { LinksFunction, LoaderFunctionArgs, MetaFunction } from "react-router";
import type { ReactNode } from "react";
import {
  Form,
  Links,
  Meta,
  NavLink,
  Outlet,
  Scripts,
  ScrollRestoration,
  data,
  isRouteErrorResponse,
  useLoaderData,
  useRouteError,
} from "react-router";

import stylesheet from "./styles/app.css?url";

export const links: LinksFunction = () => [{ rel: "stylesheet", href: stylesheet }];

export const meta: MetaFunction = () => [
  { title: "IfCalm" },
  {
    name: "description",
    content: "IfCalm 内容站：文章、书籍、评论、AI 查询和后台管理。",
  },
];

export async function loader({ request }: LoaderFunctionArgs) {
  const cookie = request.headers.get("Cookie") ?? "";
  return data({ isSignedIn: cookie.includes("ifcalm_session=") });
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { isSignedIn } = useLoaderData<typeof loader>();

  return (
    <div className="shell">
      <div className="top-ribbon">
        <span>React Router 7 + Cloudflare Workers</span>
        <strong>服务端数据加载、登录、评论和后台管理已就绪</strong>
      </div>
      <header className="site-header">
        <NavLink to="/" className="brand" end>
          IfCalm
        </NavLink>
        <nav className="site-nav" aria-label="主导航">
          <NavLink to="/articles">文章</NavLink>
          <NavLink to="/me">用户中心</NavLink>
          <NavLink to="/admin">后台</NavLink>
          {isSignedIn ? (
            <Form method="post" action="/login" className="inline-form">
              <button type="submit" name="intent" value="logout">
                退出
              </button>
            </Form>
          ) : (
            <NavLink to="/login">登录</NavLink>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} IfCalm</span>
        <span>内容、书籍、评论与 AI 查询的长期站点底座。</span>
      </footer>
    </div>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  let title = "页面出错了";
  let message = "请求处理失败，请稍后再试。";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message =
      typeof error.data === "string"
        ? error.data
        : error.data?.message ?? "当前页面暂时不可用。";
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <main className="error-page">
      <p className="eyebrow">ErrorBoundary</p>
      <h1>{title}</h1>
      <p>{message}</p>
      <NavLink to="/">回到首页</NavLink>
    </main>
  );
}
