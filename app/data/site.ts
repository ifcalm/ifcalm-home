export type SubSite = {
  name: string;
  href: string;
  label: string;
  description: string;
};

// ifcalm 这一组站点的其它去处，主站作为门面把它们串起来。
export const subSites: SubSite[] = [
  {
    name: "Blog",
    href: "https://blog.ifcalm.org",
    label: "博客",
    description: "想清楚之后写下来的长文。",
  },
  {
    name: "Books",
    href: "https://books.ifcalm.org",
    label: "文库",
    description: "收集与重读的经典。",
  },
  {
    name: "English",
    href: "https://english.ifcalm.org",
    label: "英语",
    description: "学习英语的练习与记录。",
  },
];
