# IfCalm Home

极简静态网站，使用原生 HTML 和 CSS，通过 Cloudflare Workers Static Assets 托管。

## 目录

```text
public/
  index.html  首页
  style.css   样式
  404.html    404 页面
wrangler.jsonc
package.json
```

## 本地开发

```bash
npm install
npm run dev
```

## 部署

```bash
npm run deploy
```

无需构建步骤。当前项目没有数据库、登录或外部 API 依赖。
