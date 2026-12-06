import { readdir, readFile, access } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const pages = [];
const errors = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) pages.push(full);
  }
}
await walk(root);
if (!pages.length) throw new Error("No HTML pages found.");

for (const file of pages) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(root, file);
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${relative}: missing page title`);
  if (!/<html[^>]+lang=["']en["']/i.test(html)) errors.push(`${relative}: missing document language`);
  const description = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!description || description[1].trim().length < 40) errors.push(`${relative}: missing or too-short meta description`);
  for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=["'][^"']*["']/i.test(image[0])) errors.push(`${relative}: image is missing an alt attribute`);
  }
  for (const link of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
    if (!/\brel=["'][^"']*noopener[^"']*["']/i.test(link[0])) errors.push(`${relative}: new-tab link is missing rel=noopener`);
  }
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"'#]+)["']/gi)) {
    const ref = match[1].trim();
    if (!ref || /^(?:https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(ref)) continue;
    const local = decodeURIComponent(ref.split(/[?#]/, 1)[0]);
    if (!local) continue;
    try { await access(path.resolve(path.dirname(file), local)); }
    catch { errors.push(`${relative}: missing local target ${ref}`); }
  }
}
for (const required of ["main.js","style.css"]) {
  try { await access(path.join(root,required)); }
  catch { errors.push(`missing required file ${required}`); }
}
const projectPage = await readFile(path.join(root, "projects.html"), "utf8");
for (const url of [
  "https://github.com/richardsyops/jamb-cbt-practice",
  "https://github.com/richardsyops/Multi-LLM-Unified-Workspace",
  "https://github.com/richardsyops/Nkiru-s-Kitchen"
]) {
  if (!projectPage.includes(url)) errors.push("missing verified project link: " + url);
}

if (errors.length) {
  console.error(errors.map(error => `- ${error}`).join("\n"));
  process.exit(1);
}
console.log(`Portfolio integrity passed: ${pages.length} HTML pages and local references checked.`);
