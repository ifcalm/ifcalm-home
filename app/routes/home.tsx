import type { Route } from "./+types/home";
import { Link } from "react-router";

import { subSites } from "~/data/site";
import { sortedThoughts } from "~/data/thoughts";

export const meta: Route.MetaFunction = () => [
  { title: "青衍 | 一个安静的角落" },
  { name: "description", content: "青衍 的主站：随意思考，以及通往博客、文库和英语的入口。" },
];

export function loader() {
  return { thoughts: sortedThoughts().slice(0, 3), subSites };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">青衍</p>
          <h1>一个安静的角落。</h1>
          <p>
            这里是随意思考、记录念头的地方——不打磨、不追求结论。
            想读点别的，可以去下面几个角落看看。
          </p>
        </div>
      </section>

      <section className="content-section">
        <ul className="subsites">
          {loaderData.subSites.map((site) => (
            <li key={site.href}>
              <a href={site.href}>
                <span className="subsite-label">{site.label}</span>
                <span className="subsite-name">{site.name}</span>
                <span className="subsite-desc">{site.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="content-section">
        <div className="section-heading row">
          <p className="eyebrow">最近的随想</p>
          <Link to="/thoughts" className="text-link">
            全部 →
          </Link>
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
    </div>
  );
}
