import Link from "next/link";
import { getAllDocs } from "../lib/docs";
import Sidebar from "../components/Sidebar";

export async function getStaticProps() {
  const docs = await getAllDocs();
  return { props: { docs } };
}

export default function Home({ docs }) {
  return (
    <div className="app">
      <Sidebar docs={docs} />
      <main className="content">
        <h1 className="title">Welcome to Static Wiki</h1>
        <p className="meta">
          A minimal static documentation site using Markdown + Next.js
        </p>
        <h3>All pages</h3>
        <ul>
          {docs.map((d) => {
            const href = "/docs/" + d.slug.join("/");
            return (
              <li key={href}>
                <Link href={href} legacyBehavior>
                  <a>
                    <div>{d.title}</div>
                    {d.description ? (
                      <div className="doc-desc">{d.description}</div>
                    ) : null}
                  </a>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
