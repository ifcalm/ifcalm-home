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

## 构建检查

```bash
npm run build
```

静态文件位于 `public/`，构建命令仅检查文件是否存在，无需编译。

## Cloudflare Workers Builds

- 构建命令 `npm run build`
- 部署命令 `npx wrangler deploy`
- 根目录为仓库根目录

## 部署

```bash
npm run deploy
```

无需构建步骤。当前项目没有数据库、登录或外部 API 依赖。
