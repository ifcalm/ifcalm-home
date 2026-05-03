# IfCalm Home

React Router 7 Framework Mode + TypeScript + Vite 内容型站点骨架，目标部署到 Cloudflare Workers。

## 目录结构

```txt
.
├── app
│   ├── entry.client.tsx
│   ├── entry.server.tsx
│   ├── root.tsx
│   ├── routes.ts
│   ├── routes
│   │   ├── $.tsx
│   │   ├── admin.tsx
│   │   ├── articles.$slug.tsx
│   │   ├── articles._index.tsx
│   │   ├── home.tsx
│   │   ├── login.tsx
│   │   └── me.tsx
│   ├── data
│   │   └── fallback.server.ts
│   ├── services
│   │   ├── api.server.ts
│   │   └── session.server.ts
│   ├── styles
│   │   └── app.css
│   └── types
│       └── content.ts
├── workers
│   └── app.ts
├── package.json
├── react-router.config.ts
├── tsconfig.json
├── vite.config.ts
├── worker-configuration.d.ts
└── wrangler.jsonc
```

## 运行命令

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

如果使用 pnpm：

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
```

## 部署命令

```bash
npx wrangler secret put GO_API_TOKEN
npm run deploy
```

`GO_API_BASE_URL` 是普通环境变量，示例写在 `wrangler.jsonc`。生产环境请改成真实 Go 后端地址。`GO_API_TOKEN` 这类密钥不要写进仓库，使用 Cloudflare secrets 管理。

## 关键文件

- `app/routes.ts`：集中式路由配置，使用 React Router 7 Framework Mode 的 `index` 和 `route`，不是 `BrowserRouter` SPA。
- `app/root.tsx`：全站 Root Layout，包含导航、SEO meta、样式引入和 ErrorBoundary。
- `app/routes/*.tsx`：Route Module API 页面。每个页面按需导出 `loader`、`action`、`meta` 和默认组件。
- `app/services/api.server.ts`：统一封装服务端 Go API 调用。读取 `context.cloudflare.env.GO_API_BASE_URL`，并在服务端附加 secret 和登录 token。
- `app/services/session.server.ts`：HttpOnly Cookie 登录会话封装。
- `workers/app.ts`：Cloudflare Workers 入口，将 `env` 和 `ctx` 注入 React Router loader/action 的 `context.cloudflare`。
- `vite.config.ts`：启用 Cloudflare Vite plugin、React Router plugin 和 TS path alias。
- `react-router.config.ts`：开启 SSR 和 React Router Framework Mode 配置。
- `wrangler.jsonc`：Cloudflare Workers 部署配置和静态资源目录。

## 已包含页面

- `/` 首页：服务端 loader 加载最新文章。
- `/articles` 文章列表：loader 从 Go API 拉取列表。
- `/articles/:slug` 文章详情：loader 拉取详情，action 提交评论。
- `/login` 登录页：action 登录和退出，登录成功写入 HttpOnly Cookie。
- `/me` 用户中心：loader 校验登录态并拉取用户资料。
- `/admin` 后台入口：action 演示创建、更新、删除文章。
- `*` 404 页面：集中兜底未知路由。
