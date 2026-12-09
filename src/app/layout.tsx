import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alannnc.com"),
  title: { default: "Alan Castro · Software Engineer", template: "%s · Alan Castro" },
  description: "Alan Castro’s portfolio of full-stack engineering work in scheduling, payments and marketplaces.",
  openGraph: { images: [{ url: "/wrigley-field.webp", alt: "Alan outside Wrigley Field in Chicago" }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="wrap mast"><Link className="brand" href="/"><span aria-hidden="true" className="monogram">ac</span> Alan Castro</Link>
      <nav aria-label="Main navigation"><Link href="/portfolio">Work</Link><Link href="/#about">About</Link><a href="https://github.com/alannnc">GitHub ↗</a></nav>
    </header>
    {children}
    <footer className="wrap"><span>Alan Castro</span><nav aria-label="Social links"><a href="https://github.com/alannnc">GitHub ↗</a><a href="https://www.linkedin.com/in/alan-castro-a0945a89/">LinkedIn ↗</a><a href="https://x.com/alannnc_">X ↗</a></nav></footer>
  </body></html>;
}
