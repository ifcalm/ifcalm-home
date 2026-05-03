export type ArticleSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
};

export type ArticleDetail = ArticleSummary & {
  content: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
};

export type LoginResult = {
  token: string;
  user: UserProfile;
};
