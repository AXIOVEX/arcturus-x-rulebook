// Build the Arcturus-X rulebook section from the Markdown in this
// repository. Dependency-free. Run from the repo root:
//   node tools/build-site.mjs
// Output goes to build/rulebook/ in this repo. Those files are
// copied, unchanged, into the Arcturus app at app/public/rulebook/
// and served as a section of Arcturus at
// https://arcturus.axiovexsystems.com/rulebook/.
// This repository stays the single source of truth: if the served
// section and this repository ever disagree, this repository governs.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const VERSION = 'Version 1 (in preparation)';
const DATE_LINE = 'December 27, 2026';
const OUT = 'build/rulebook';

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, text, href) => {
    return `<a href="${rewriteHref(href)}">${text}</a>`;
  });
  return out;
}

function rewriteHref(href) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  let h = href.replace(/\.md(#.*)?$/, '.html$1');
  h = h.replace(/(^|\/)README\.html$/, '$1index.html');
  h = h.replace(/(^|\/)GOVERNANCE\.html$/, '$1governance.html');
  h = h.replace(/(^|\/)VERSIONING\.html$/, '$1versioning.html');
  h = h.replace(/(^|\/)CHANGELOG\.html$/, '$1changelog.html');
  return h;
}

function render(md) {
  const lines = md.split('\n');
  const html = [];
  let i = 0;
  let para = [];
  const flushPara = () => {
    if (para.length) {
      html.push(`<p>${inline(para.join(' '))}</p>`);
      para = [];
    }
  };
  while (i < lines.length) {
    const line = lines[i];
    if (/^```/.test(line)) {
      flushPara();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) { buf.push(lines[i]); i++; }
      i++;
      html.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flushPara();
      const level = h[1].length;
      html.push(`<h${level}>${inline(h[2])}</h${level}>`);
      i++;
      continue;
    }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { flushPara(); html.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(line)) {
      flushPara();
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      html.push(`<blockquote><p>${inline(buf.join(' '))}</p></blockquote>`);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      flushPara();
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      html.push('<ul>' + items.map((t) => `<li>${inline(t)}</li>`).join('') + '</ul>');
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      flushPara();
      const items = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+[.)]\s+/, ''));
        i++;
      }
      html.push('<ol>' + items.map((t) => `<li>${inline(t)}</li>`).join('') + '</ol>');
      continue;
    }
    if (line.trim() === '') { flushPara(); i++; continue; }
    para.push(line.trim());
    i++;
  }
  flushPara();
  return html.join('\n');
}

function firstHeading(md, fallback) {
  const m = md.match(/^#\s+(.*)$/m);
  return m ? m[1].trim() : fallback;
}

const partFiles = readdirSync('rules').filter((f) => f.endsWith('.md')).sort();
const parts = partFiles.map((f) => {
  const md = readFileSync(`rules/${f}`, 'utf8');
  return { file: f, slug: f.replace(/\.md$/, ''), title: firstHeading(md, f), md };
});

function page({ title, description, body, prefix }) {
  const nav = parts.map((p) => `<a href="${prefix}${p.slug}.html">${esc(p.title)}</a>`).join('\n        ');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="${prefix}rulebook.v1.css">
</head>
<body>
<header>
  <div class="head-wrap">
    <p class="brand">AXIOVEX Arcturus</p>
    <p class="section-name">Arcturus-X Rulebook</p>
    <p class="version">${VERSION} &middot; ${DATE_LINE}</p>
  </div>
</header>
<div class="layout">
  <nav class="side" aria-label="Rulebook parts">
    <h2>Parts</h2>
        ${nav}
    <h2>About</h2>
    <a href="${prefix}governance.html">Governance</a>
    <a href="${prefix}versioning.html">Versioning</a>
    <a href="${prefix}changelog.html">Changelog</a>
    <a href="${prefix}index.html">Rulebook home</a>
  </nav>
  <main>
${body}
  </main>
</div>
<footer>
  <div class="head-wrap">
    <p>Arcturus-X Rulebook, ${VERSION}. Arcturus-X is operated by Axiovex Systems, LLC. Participation is by agreement and invite-only.</p>
  </div>
</footer>
</body>
</html>
`;
}

function write(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log('wrote', path);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
copyFileSync('tools/rulebook.v1.css', join(OUT, 'rulebook.v1.css'));
console.log('wrote', join(OUT, 'rulebook.v1.css'));

// Section front page: README body, with the version and date up front.
const readme = readFileSync('README.md', 'utf8');
const indexBody = `<p class="status-line"><strong>${VERSION}</strong> &middot; ${DATE_LINE} &middot; No version has been released yet.</p>\n` + render(readme);
write(join(OUT, 'index.html'), page({
  title: 'Arcturus-X Rulebook | AXIOVEX Arcturus',
  description: 'The Arcturus-X Rulebook: the official rules of the dataspace network operated by Axiovex Systems, LLC. Participation is by agreement and invite-only.',
  body: indexBody,
  prefix: '',
}));

for (const p of parts) {
  write(join(OUT, `${p.slug}.html`), page({
    title: `${p.title} | Arcturus-X Rulebook`,
    description: `${p.title} of the Arcturus-X Rulebook, ${VERSION}.`,
    body: render(p.md),
    prefix: '',
  }));
}

for (const [src, out, label] of [
  ['GOVERNANCE.md', 'governance.html', 'Governance'],
  ['VERSIONING.md', 'versioning.html', 'Versioning'],
  ['CHANGELOG.md', 'changelog.html', 'Changelog'],
]) {
  const md = readFileSync(src, 'utf8');
  write(join(OUT, out), page({
    title: `${label} | Arcturus-X Rulebook`,
    description: `${label} of the Arcturus-X Rulebook, ${VERSION}.`,
    body: render(md),
    prefix: '',
  }));
}
console.log('build complete');
