// Build the rulebook site from the Markdown in this repository.
// Dependency-free. Run from the repo root: node tools/build-site.mjs
// Output is committed HTML at the repo root (Pages serves the root).
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const VERSION = 'Version 1 (in preparation)';
const DATE_LINE = 'December 27, 2026';
const SITE_URL = 'https://rulebook.axiovexsystems.com';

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
  const nav = parts.map((p) => `<a href="${prefix}rules/${p.slug}.html">${esc(p.title.replace(/^Part \d+:\s*/, ''))}</a>`).join('\n        ');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="stylesheet" href="${prefix}styles.v1.css">
</head>
<body>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${prefix}index.html">[[NETWORK_NAME]] Rulebook</a>
    <span class="version">${VERSION}</span>
  </div>
</header>
<div class="wrap layout">
  <nav class="side" aria-label="Rulebook parts">
    <h2>Parts</h2>
        ${nav}
    <h2>About</h2>
    <a href="${prefix}governance.html">Governance</a>
    <a href="${prefix}versioning.html">Versioning</a>
    <a href="${prefix}changelog.html">Changelog</a>
  </nav>
  <main>
${body}
  </main>
</div>
<footer class="site-footer">
  <div class="wrap">
    <p>[[NETWORK_NAME]] Rulebook, ${VERSION}. Operated by Axiovex Systems, LLC. Participation is by agreement and invite-only.</p>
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

// Front page: README body, with the version and date stated up front.
const readme = readFileSync('README.md', 'utf8');
const readmeBody = render(readme);
const indexBody = `<p class="status-line"><strong>${VERSION}</strong> &middot; ${DATE_LINE} &middot; No version has been released yet.</p>\n` + readmeBody;
write('index.html', page({
  title: '[[NETWORK_NAME]] Rulebook',
  description: 'The official rulebook of the dataspace network operated by Axiovex Systems, LLC. Participation is by agreement and invite-only.',
  body: indexBody,
  prefix: '',
}));

for (const p of parts) {
  write(`rules/${p.slug}.html`, page({
    title: `${p.title} | [[NETWORK_NAME]] Rulebook`,
    description: `${p.title} of the [[NETWORK_NAME]] Rulebook, ${VERSION}.`,
    body: render(p.md),
    prefix: '../',
  }));
}

for (const [src, out, label] of [
  ['GOVERNANCE.md', 'governance.html', 'Governance'],
  ['VERSIONING.md', 'versioning.html', 'Versioning'],
  ['CHANGELOG.md', 'changelog.html', 'Changelog'],
]) {
  const md = readFileSync(src, 'utf8');
  write(out, page({
    title: `${label} | [[NETWORK_NAME]] Rulebook`,
    description: `${label} of the [[NETWORK_NAME]] Rulebook, ${VERSION}.`,
    body: render(md),
    prefix: '',
  }));
}

const urls = ['/', '/governance.html', '/versioning.html', '/changelog.html',
  ...parts.map((p) => `/rules/${p.slug}.html`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('build complete');
