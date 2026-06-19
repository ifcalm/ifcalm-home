import type { LinksFunction, MetaFunction } from "react-router";
import type { ReactNode } from "react";
import {
  Links,
  Meta,
  NavLink,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
} from "react-router";

import stylesheet from "./styles/app.css?url";

export const links: LinksFunction = () => [{ rel: "stylesheet", href: stylesheet }];

export const meta: MetaFunction = () => [
  { title: "青衍" },
  {
    name: "description",
    content: "一个安静的角落，用来写作、阅读和沉淀想法。",
  },
];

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
  return (
    <div className="shell">
      <header className="site-header">
        <NavLink to="/" className="brand" end>
          青衍
        </NavLink>
        <nav className="site-nav" aria-label="主导航">
          <NavLink to="/" end>
            首页
          </NavLink>
          <NavLink to="/thoughts">随想</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} 青衍</span>
        <span>写作、阅读与安静的想法。</span>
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
