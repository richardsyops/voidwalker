const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const pages = ["index.html", "about.html", "skills.html", "projects.html", "services.html", "contact.html"];
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("all pages load the shared stylesheet and working root-level script", () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /href="style\.css"/, page);
    assert.match(html, /src="main\.js"/, page);
    assert.match(html, /<title>/i, page);
  }
});

test("all navigation destinations exist", () => {
  for (const page of pages) {
    const html = read(page);
    for (const destination of pages) {
      assert.ok(html.includes('href="' + destination + '"'), page + " missing " + destination);
    }
  }
});

test("projects page links only to real current repositories", () => {
  const html = read("projects.html");
  for (const url of [
    "https://github.com/Team-Daredevil/Family-location-tracker-",
    "https://github.com/richardsyops/jamb-cbt-practice",
    "https://github.com/richardsyops/Multi-LLM-Unified-Workspace",
    "https://github.com/richardsyops/Nkiru-s-Kitchen"
  ]) assert.ok(html.includes(url), "missing " + url);
  assert.doesNotMatch(html, /href="#"/);
});

test("contact page has no fake form or invalid email address", () => {
  const html = read("contact.html");
  assert.doesNotMatch(html, /<form\b|mailto:kongd6428@email\.com|Send Message/i);
  assert.match(html, /github\.com\/richardsyops/);
});

test("the script has no blocking alert or false sent-message claim", () => {
  const js = read("main.js");
  assert.doesNotMatch(js, /\balert\s*\(/);
  assert.doesNotMatch(js, /Message sent!/i);
  assert.match(js, /aria-expanded/);
});

test("skill levels use descriptive labels rather than unsupported percentages", () => {
  const html = read("skills.html");
  assert.match(html, /Python/);
  assert.match(html, /Firebase/);
  assert.match(html, /FastAPI/);
  assert.match(html, /skill-level/);
  assert.doesNotMatch(html, /skill-fill.*width:\s*\d+%/);
});

test("styles support keyboard focus and reduced motion", () => {
  const css = read("style.css");
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
