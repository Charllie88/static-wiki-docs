import { parseDocFile, getAllDocs } from "../../lib/docs";
import Sidebar from "../../components/Sidebar";

export async function getStaticPaths() {
  const docs = await getAllDocs();
  const paths = docs.map((d) => ({ params: { slug: d.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const slugParts = params.slug;
  const filePath =
    require("path").join(process.cwd(), "content", ...slugParts) + ".md";
  const doc = await parseDocFile(filePath);
  const docs = await getAllDocs();
  return { props: { doc, docs } };
}

export default function DocPage({ doc, docs }) {
  return (
    <div className="app">
      <Sidebar docs={docs} />
      <main className="content">
        <article className="markdown">
          <h1>{doc.frontmatter.title || doc.slug.slice(-1)[0]}</h1>
          <div dangerouslySetInnerHTML={{ __html: doc.contentHtml }} />
        </article>
      </main>
    </div>
  );
}
