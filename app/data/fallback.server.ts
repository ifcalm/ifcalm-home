import type { ArticleDetail, ArticleSummary } from "~/types/content";

export const fallbackArticles: ArticleSummary[] = [
  {
    id: "1",
    slug: "react-router-framework",
    title: "React Router Framework Mode 的内容站底座",
    excerpt: "用服务端 loader/action 承接内容、登录、后台和外部 API。",
    author: "IfCalm",
    publishedAt: "2026-05-03",
  },
  {
    id: "2",
    slug: "cloudflare-workers",
    title: "部署到 Cloudflare Workers 的边缘渲染实践",
    excerpt: "把密钥留在 Worker，把数据加载留在服务端。",
    author: "IfCalm",
    publishedAt: "2026-05-03",
  },
];

export const fallbackArticleDetails: Record<string, ArticleDetail> = {
  "react-router-framework": {
    ...fallbackArticles[0],
    content:
      "Framework Mode 让路由模块同时拥有服务端 loader、action、meta 和页面组件。内容站后续扩展文章、书籍、评论、AI 查询和后台管理时，可以把数据读取、表单提交和外部 API 调用留在服务端边界内。",
  },
  "cloudflare-workers": {
    ...fallbackArticles[1],
    content:
      "Cloudflare Workers 负责运行 React Router 的服务端渲染入口，并把 env 注入 loader/action。GO_API_BASE_URL 可以作为普通变量配置，GO_API_TOKEN 等敏感值应通过 Cloudflare secrets 注入。",
  },
};
