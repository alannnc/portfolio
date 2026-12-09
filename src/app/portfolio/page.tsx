import { projects } from "./projects";
export const metadata = { title: "Work" };

export default function Portfolio() {
  return <main id="main" className="wrap archive">
    <h1>Project <em>archive.</em></h1>
    {projects.map(p => <article key={p.id} id={p.id}>
      <span className="date">{p.years}</span>
      <div><p className="eyebrow">{p.field}</p><h2>{p.name}</h2><p>{p.description}</p><small>{p.stack}</small></div>
      <a className="visit" href={p.url} aria-label={'Visit '+p.name}>Visit site ↗</a>
    </article>)}
  </main>;
}
