export type Thought = {
  id: string;
  content: string;
  createdAt: string;
};

// 随意思考的短片段流。最新的写在最上面。
// 暂时是静态数据，以后接了后台再改成从服务端读取。
export const thoughts: Thought[] = [
  {
    id: "3",
    content:
      "把站点拆成几个安静的角落：写长文的去博客，重读经典的去文库，练英语的去英语站。这里留给那些还没想清楚、却不想丢掉的念头。",
    createdAt: "2026-06-18",
  },
  {
    id: "2",
    content:
      "“随手记下来”和“写成文章”是两件事。前者保留温度，后者需要打磨。这个地方只做前者。",
    createdAt: "2026-06-12",
  },
  {
    id: "1",
    content: "安静不是没有声音，而是不急着发出声音。",
    createdAt: "2026-06-05",
  },
];

export function sortedThoughts() {
  return [...thoughts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
