import Link from "next/link";
import { useState, useMemo } from "react";
import { useRouter } from "next/router";
import Fuse from "fuse.js";

export default function Sidebar({ docs }) {
  const [q, setQ] = useState("");
  const router = useRouter();

  const fuse = useMemo(() => {
    return new Fuse(docs, { keys: ["title", "description"], threshold: 0.35 });
  }, [docs]);

  const filtered = useMemo(() => {
    if (!q || q.trim() === "") return docs;
    const res = fuse.search(q);
    return res.map((r) => r.item);
  }, [q, docs, fuse]);
  return (
    <aside className="sidebar">
      <h2 className="title">Docs</h2>
      <div className="search">
        <input
          aria-label="Search docs"
          placeholder="Search..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: 6,
            border: "1px solid rgba(255,255,255,0.04)",
            background: "transparent",
            color: "inherit",
          }}
        />
      </div>
      <ul className="doc-list">
        {filtered.map((d) => {
          const href = "/docs/" + d.slug.join("/");
          const isActive = router.asPath === href;
          return (
            <li key={href} className={isActive ? "active" : ""}>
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
    </aside>
  );
}
