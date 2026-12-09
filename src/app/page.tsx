import Image from "next/image";
import Link from "next/link";
import { projects } from "./portfolio/projects";

export default function Home() {
  return <main id="main" className="wrap">
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow"><i aria-hidden="true" /> Software engineer / México</p>
        <h1>Alan <em>Castro.</em></h1>
        <p className="lead">I build software for startups, from the first mobile screen to the systems behind it.</p>
        <Link className="action" href="/portfolio">Explore my work <span aria-hidden="true">↗</span></Link>
      </div>
      <figure><Image src="/wrigley-field.webp" width={960} height={1280} preload sizes="(max-width: 700px) 90vw, 390px" alt="Alan in sunglasses beneath the Cubs Win marquee at Wrigley Field" />
        <figcaption><span>Wrigley Field</span><span>Chicago, IL</span></figcaption>
      </figure>
    </section>
    <section className="section"><div className="section-head"><h2>Selected work</h2><Link href="/portfolio">All projects ↗</Link></div>
      {projects.slice(0,3).map(p => <Link className="row" href={'/portfolio#'+p.id} key={p.id}><strong>{p.name}</strong><span>{p.field}</span><small>{p.years}</small><b aria-hidden="true">↗</b></Link>)}
    </section>
    <section id="about" className="about"><h2>About me</h2><p>I’ve spent over a decade working with startup teams. I like writing tests for the parts people depend on, whether that’s paying an invoice or booking a pet sitter. Away from the keyboard, I’m usually playing a game.</p></section>
  </main>;
}
