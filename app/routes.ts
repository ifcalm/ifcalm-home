import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("articles", "routes/articles._index.tsx"),
  route("articles/:slug", "routes/articles.$slug.tsx"),
  route("login", "routes/login.tsx"),
  route("me", "routes/me.tsx"),
  route("admin", "routes/admin.tsx"),
  route("*", "routes/$.tsx"),
] satisfies RouteConfig;
