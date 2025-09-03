const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
// remark and remark-html are ESM-only. We'll import them dynamically inside
// parseDocFile to avoid Next.js bundler trying to require them at module scope.

const docsDirectory = path.join(process.cwd(), "content");

function getAllDocFiles() {
  if (!fs.existsSync(docsDirectory)) return [];
  const walk = (dir) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    let out = [];
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) out = out.concat(walk(full));
      else if (e.isFile() && full.endsWith(".md")) out.push(full);
    }
    return out;
  };
  return walk(docsDirectory);
}

function filePathToSlug(filePath) {
  const rel = path.relative(docsDirectory, filePath);
  const parts = rel.split(path.sep).map((p) => p.replace(/\.md$/, ""));
  return parts;
}

async function parseDocFile(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  // dynamic import ESM modules
  const { remark } = await import("remark");
  const remarkHtml = (await import("remark-html")).default;
  const processed = await remark().use(remarkHtml).process(content);
  const contentHtml = processed.toString();
  const slug = filePathToSlug(filePath);
  return { slug, frontmatter: data || {}, contentHtml };
}

async function getAllDocs() {
  const files = getAllDocFiles();
  const docs = await Promise.all(files.map(parseDocFile));
  // Build tree-friendly list
  return docs.map((d) => ({
    slug: d.slug,
    title: d.frontmatter.title || d.slug.slice(-1)[0],
    description: d.frontmatter.description || "",
    contentHtml: d.contentHtml,
  }));
}

module.exports = { getAllDocFiles, parseDocFile, getAllDocs };
