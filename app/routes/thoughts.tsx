import type { Route } from "./+types/thoughts";

import { sortedThoughts } from "~/data/thoughts";

export const meta: Route.MetaFunction = () => [
  { title: "随想 | 青衍" },
  { name: "description", content: "一些还没想清楚、却不想丢掉的念头。" },
];

export function loader() {
  return { thoughts: sortedThoughts() };
}

export default function Thoughts({ loaderData }: Route.ComponentProps) {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">随想</p>
        <h1>随手记下的念头</h1>
      </div>
      <ul className="thought-stream">
        {loaderData.thoughts.map((thought) => (
          <li className="thought" key={thought.id}>
            <time>{thought.createdAt}</time>
            <p>{thought.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
