#!/usr/bin/env node
// build.mjs — assemble the usefulapi.io static site into <outDir> (default: dist).
// Run in-repo (Cloudflare Pages build command: `node build.mjs dist`, output dir `dist`).
//   <outDir>/index.html            (homepage with search, categories and 12 featured integrations)
//   <outDir>/servers/              (static directory, 24 integrations per page)
//   <outDir>/search-index.json     (compact search data, derived from manifest.json)
//   <outDir>/privacy/index.html    (rendered from legal/privacy.md)
//   <outDir>/terms/index.html      (rendered from legal/terms.md)
//   <outDir>/dpa/index.html        (rendered from legal/dpa.md)
//   <outDir>/outreach-privacy/index.html (rendered from legal/outreach-privacy.md: notice for business contacts)
// Minimal md->html tuned to the legal docs. No deps.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { loadContent } from "./content.mjs";
import { ACCOUNTS, ACCOUNT_SERVERS, connectionsText, CONNECTIONS, EXTRA, EXTRA_ACCOUNT, extraText, maxPlan, sharedPlans, withPrices } from "./pricing.mjs";
import { pageHash, readLastmod, w3cTime } from "./lastmod.mjs";
import { loadBlog, BLOG_LOCALES } from "./blog.mjs";
import { blogPath, blogIndexPath, alternates } from "./locales.mjs";
import { PAGE_SIZE, cardsHtml, normalize, paginate, paginationHtml, selectServers, staticPagePath } from "./portal/catalog-model.mjs";

const ROOT = new URL("./", import.meta.url);          // repo root (this file's dir)
const outDir = process.argv[2] || "dist";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function inline(s) {
  s = esc(s);
  s = s.replace(/`([^`]+)`/g, (_, x) => `<code>${x}</code>`);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, (_, x) => `<strong>${x}</strong>`);
  return s;
}
function mdToHtml(md) {
  md = md.replace(/^\s*<!--[\s\S]*?-->\s*/, "").trim();
  const out = [];
  let para = [], list = [];
  const flushPara = () => { if (para.length) { out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } };
  const flushList = () => { if (list.length) { out.push("<ul>" + list.map((x) => "<li>" + inline(x) + "</li>").join("") + "</ul>"); list = []; } };
  for (const raw of md.split("\n")) {
    const line = raw.replace(/\s+$/, "");
    if (/^#{1,4}\s/.test(line)) {
      flushPara(); flushList();
      const lvl = line.match(/^#+/)[0].length;
      const text = line.replace(/^#+\s/, "");
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      out.push(`<h${lvl} id="${id}">${inline(text)}</h${lvl}>`);
    } else if (/^\s*-\s+/.test(line)) {
      flushPara(); list.push(line.replace(/^\s*-\s+/, ""));
    } else if (line.trim() === "") {
      flushPara(); flushList();
    } else if (list.length) {
      list[list.length - 1] += " " + line.trim();
    } else {
      if (/^\*\*/.test(line.trim())) flushPara();
      para.push(line.trim());
    }
  }
  flushPara(); flushList();
  return out.join("\n");
}
// Shared top bar on every page: logo (home), main sections, custom work at the top right.
// On phones "Integrations" hides (the logo leads to the search page) so the bar stays on one row.
const topbar = (current = "", lang = "en") => {
  const copy = BLOG_LOCALES[lang];
  const nav = [["/servers/", copy.integrations, "nav-wide"], [blogIndexPath(lang), "Blog"], ["/services/", copy.custom, "nav-cta"]];
  return `<header class="topbar"><a class="logo" href="/" aria-label="${copy.home}"><img src="/icon.svg" width="28" height="28" alt=""><span>usefulapi</span></a>` +
    `<nav aria-label="${copy.main}">${nav.map(([href, label, cls]) => `<a href="${href}"${cls ? ` class="${cls}"` : ""}${current === href ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav></header>`;
};
// SITE_CSS: the one shared base for every page (appended last, so it wins): colours, page width, headings,
// top bar, footer, search field, category pills. Page CSS keeps only page-specific layout.
const CHEV = (c) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23${c}' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`;
const SITE_CSS = `
:root{--bg:#fbfbfa;--fg:#1a1a1a;--muted:#626262;--card:#fff;--border:#e6e6e3;--accent:#0f766e;--on-accent:#fff;--chip:#f0f0ee;--chev:${CHEV("626262")}}
@media(prefers-color-scheme:dark){:root{--bg:#0f0f11;--fg:#ececec;--muted:#aaa;--card:#17171a;--border:#2e2e33;--accent:#14b8a6;--on-accent:#0f0f11;--chip:#212125;--chev:${CHEV("aaaaaa")}}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.wrap{max-width:1008px;margin:0 auto;padding:20px 24px 56px}
h1{font-size:32px;line-height:1.2;letter-spacing:-.025em}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.crumbs{margin:0 0 16px;font-size:13px;color:var(--muted)}.crumbs a{color:var(--muted);text-decoration:none}.crumbs a:hover{color:var(--accent);text-decoration:none}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 40px;font-size:14px;line-height:1.3}
.topbar .logo{display:flex;align-items:center;gap:8px;color:var(--fg);font-weight:700;font-size:17px;letter-spacing:-.01em;text-decoration:none}
.topbar .logo img{display:block;border-radius:7px}
.topbar nav{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:6px 18px}
.topbar nav a{color:var(--muted);text-decoration:none}.topbar nav a:hover,.topbar nav a[aria-current]{color:var(--fg);text-decoration:none}
.topbar .nav-cta{color:var(--accent);border:1px solid var(--border);border-radius:999px;padding:6px 12px}.topbar .nav-cta:hover,.topbar .nav-cta[aria-current]{color:var(--accent);border-color:var(--accent)}
footer.site{margin-top:56px;padding-top:22px;border-top:1px solid var(--border);color:var(--muted);font-size:13px;line-height:1.55}
footer.site p{margin:0 0 10px}footer.site nav{display:flex;flex-wrap:wrap;gap:8px 18px}
footer.site a{color:var(--muted);text-decoration:none}footer.site a:hover{color:var(--accent);text-decoration:none}
.search-form{margin:0 0 32px}
.search-field{position:relative;min-width:0}
.search-field svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--muted);pointer-events:none}
.search-field input{width:100%;height:46px;margin:0;padding:0 96px 0 40px;background:var(--card);color:var(--fg);border:1px solid var(--border);border-radius:10px;font:inherit;font-size:16px;-webkit-appearance:none;appearance:none}
.search-field input::placeholder{color:var(--muted);opacity:1}
.search-field input:focus{border-color:var(--accent)}
.search-field input::-webkit-search-cancel-button{display:none}
.search-submit{position:absolute;top:5px;right:5px;bottom:5px;padding:0 14px;border:0;border-radius:7px;background:var(--accent);color:var(--on-accent);font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.search-submit:hover{filter:brightness(1.08)}
.category-links{display:flex;flex-wrap:wrap;gap:8px}
.category-link{display:inline-flex;gap:8px;align-items:center;border:1px solid var(--border);border-radius:999px;padding:7px 14px;color:var(--fg);font-size:14px;line-height:1.3;background:var(--card);white-space:nowrap;text-decoration:none}
.category-link:hover{border-color:var(--accent);color:var(--accent);text-decoration:none}
.category-link span{color:var(--muted);font-size:13px;font-variant-numeric:tabular-nums}
.category-more{display:none;align-items:center;border:1px solid var(--border);border-radius:999px;padding:6px 12px;background:none;color:var(--accent);font:inherit;font-size:13px;font-weight:600;line-height:1.3;cursor:pointer}.category-more:hover{border-color:var(--accent)}
@media(max-width:560px){
.wrap{padding:16px 16px 44px}h1{font-size:26px}
.topbar{margin-bottom:28px}.topbar .logo span,.topbar .nav-wide{display:none}.topbar nav{flex-wrap:nowrap;gap:14px}.topbar .nav-cta{white-space:nowrap}
.search-form{margin-bottom:26px}
.category-link{padding:6px 12px;font-size:13px}
.category-links.collapsible .category-link:nth-child(n+7){display:none}.category-links.collapsible .category-more{display:inline-flex}}`;
const siteFooter = (lang = "en") => {
  const c = BLOG_LOCALES[lang];
  return `<footer class="site"><p>${c.footerText}</p><nav aria-label="${c.footer}"><a href="/servers/">${c.allIntegrations}</a><a href="/services/">${c.customPlural}</a><a href="${blogIndexPath(lang)}">Blog</a><a href="/pricing/">${c.pricing}</a><a href="/docs/">Docs</a><a href="/privacy/">${c.privacy}</a><a href="/terms/">${c.terms}</a><a href="mailto:support@usefulapi.io">support@usefulapi.io</a></nav></footer>`;
};
const SITE_FOOTER = siteFooter();
// Category pills (homepage, category pages, 404). On phones the script shows the first PILLS_PHONE and a
// "Show all" button; without JS, or on wider screens, every pill shows.
const PILLS_PHONE = 6;
const PILLS_JS = `(function(){var row=document.currentScript.previousElementSibling,n=row.children.length,b=document.createElement("button");b.type="button";b.className="category-more";b.textContent="Show all "+n+" categories";row.appendChild(b);row.classList.add("collapsible");b.addEventListener("click",function(){row.classList.remove("collapsible");b.remove();var next=row.children[${PILLS_PHONE}];if(next)next.focus();});})();`;
const categoryPills = (list) => `<div class="category-links">${list.map((g) => `<a class="category-link" href="${g.url}">${esc(g.name)} <span>${g.count}</span></a>`).join("")}</div>` +
  (list.length > PILLS_PHONE ? `<script>${PILLS_JS}</script>` : "");
// One search field (homepage, directory, category pages, 404); it submits to the directory.
const searchField = (n) => `<label class="sr-only" for="search">Search all integrations</label><div class="search-field">` +
  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m16 16 5 5"></path></svg>` +
  `<input id="search" name="q" type="search" placeholder="Search ${n} integrations" autocomplete="off"><button class="search-submit" type="submit">Search</button></div>`;
const SHELL = (title, body, current = "") => `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} — UsefulAPI</title>
<style>
 a{color:var(--accent)} h1{margin:0 0 24px}
 h2{font-size:20px;margin:36px 0 10px} p{margin:0 0 14px} ul,ol{margin:0 0 14px;padding-left:22px}
 li{margin:4px 0} code{background:var(--chip);padding:2px 6px;border-radius:6px;font-size:13px}
 .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
 .notfound .search-form{margin:20px 0 28px}.notfound h2{font-size:16px;margin:0 0 12px}
${SITE_CSS}
</style></head><body><div class="wrap">
${topbar(current)}
${body}
${SITE_FOOTER}
</div></body></html>`;
const render = (mdName, title) => SHELL(title, mdToHtml(readFileSync(new URL(`legal/${mdName}`, ROOT), "utf8")));

// ---- per-product pages (generated from manifest.json — the single source of truth) ----
const manifest = JSON.parse(readFileSync(new URL("manifest.json", ROOT), "utf8"));
withPrices(manifest.servers); // amounts from prices.json, the one copy (manifest rows carry none)
const SITE = manifest.portal.domain.replace(/\/$/, "");
// Portal-owned page text (content/<slug>.json: audience + use cases), checked against each product's real tools.
const { content: CONTENT, errors: contentErrors } = loadContent(manifest);
if (contentErrors.length) throw new Error(`content/ has ${contentErrors.length} error(s):\n${contentErrors.join("\n")}`);
// Blog posts (blog/<slug>.md, newest first), checked against the manifest's servers and tools.
const { posts: POSTS, errors: blogErrors } = loadBlog(manifest);
if (blogErrors.length) throw new Error(`blog/ has ${blogErrors.length} error(s):\n${blogErrors.join("\n")}`);
const postPath = blogPath;
const postsFor = (s) => POSTS.filter((p) => p.lang === "en" && p.products.includes(s.slug));
const BLOG_LANGS = Object.keys(BLOG_LOCALES).filter(lang => POSTS.some(p => p.lang === lang));
const dateText = (d, lang = "en") => new Date(`${d}T00:00:00Z`).toLocaleDateString(BLOG_LOCALES[lang].locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// URL + SEO helpers. Canonical page URLs carry the trailing slash: Pages serves /<slug>/index.html
// and 308-redirects /<slug> → /<slug>/, so links/sitemap/canonical all use the final form.
const pagePath = (s) => `/${s.slug}/`;
const groupSlug = (g) => g.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const categoryPath = (g) => `/category/${groupSlug(g)}/`;
const attr = (s) => esc(String(s)).replace(/"/g, "&quot;");
const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
const headMeta = ({ title, desc, url }) => `<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="${attr(url)}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="UsefulAPI">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${attr(url)}">
<meta property="og:image" content="${SITE}/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(desc)}">
<meta name="twitter:image" content="${SITE}/og.png">`;

// Guardrail: the MCP Registry caps server.json `description` at 100 chars. Fail the
// build rather than ship a record the registry will reject.
for (const s of manifest.servers) {
  if ((s.description || "").length > 100) {
    throw new Error(`description for "${s.slug}" is ${s.description.length} chars (max 100): ${s.description}`);
  }
}

// Derived (never stored, so they can't drift): tool count + GitHub docs link.
const toolCount = (s) => (s.tools ? s.tools.length : 0);
const docsUrl = (s) => `${manifest.portal.repository.url}/tree/main/servers/${s.slug}`;
// "$9/mo · $90/yr" — a Free/$0 tier just shows "$0".
const priceText = (p) => {
  if (!p.monthly || p.monthly === "$0") return "$0";
  return [p.monthly && `${p.monthly}/mo`, p.yearly && `${p.yearly}/yr`].filter(Boolean).join(" · ");
};
// Whole months that a year saves against 12 monthly payments (the runtime's yearlySaving uses the same rule).
const cents = (v) => Math.round(Number(String(v || "").replace(/[$,]/g, "")) * 100) || 0;
const freeMonths = (p) => { const m = cents(p.monthly), y = cents(p.yearly); return m && y ? Math.max(0, Math.floor((12 * m - y) / m + 1e-9)) : 0; };
const monthsText = (n) => `${n} month${n === 1 ? "" : "s"} free`;
const proTier = (s) => (s.pricing || []).find((p) => /^pro$/i.test(p.plan));
const plusTier = (s) => (s.pricing || []).find((p) => /^pro\+$/i.test(p.plan));
// Team (tier max; Max until 2026-12-19) is sold on every server (_upgrade plan "team") but is not in the manifest rows: every
// per-server list (price table, FAQ, JSON-LD, llms.txt) adds it after Pro+, with Pro+'s billing unit.
const planRows = (s) => {
  const plus = plusTier(s), max = maxPlan();
  return [...(s.pricing || []), ...(plus && max ? [{ ...max, ...(plus.scope ? { scope: plus.scope } : {}) }] : [])];
};
const maxTier = (s) => planRows(s).find((p) => /^team$/i.test(p.plan));
const freeTier = (s) => (s.pricing || []).find((p) => /free/i.test(p.plan));
// Short free-tier label for cards and the product header, e.g. "50 free tool calls a month".
const freeShort = (s) => {
  const ft = freeTier(s); if (!ft) return "";
  const m = String(ft.limit).match(/^([\d,]+)\s*tool calls\s*\/\s*month$/i);
  return m ? `${m[1]} free tool calls a month` : `Free: ${ft.limit}`;
};
// Compatibility for older manifest entries that still describe Pro as "Unlimited".
const PRO_FAIR_USE = "fair use limit: 10,000 tool calls a month";
const isUnlimitedPro = (p) => /pro/i.test(p.plan) && /^unlimited$/i.test(p.limit);
/** The limit as a sentence shows it: Pro's "Unlimited" carries its fair use limit. */
const limitText = (p) => (isUnlimitedPro(p) ? `${p.limit} (${PRO_FAIR_USE})` : p.limit);
const MARK = `<svg class="mark" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="tl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b8a6"/><stop offset="1" stop-color="#0f766e"/></linearGradient></defs><rect width="512" height="512" rx="114" fill="url(#tl)"/><g fill="#fff"><circle cx="169" cy="256" r="61"/><circle cx="343" cy="256" r="61"/><rect x="169" y="223" width="174" height="66" rx="33"/></g></svg>`;
const PRODUCT_CSS = `
a{color:inherit}
.brand{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.brand .mark{width:38px;height:38px;border-radius:10px;flex:none}
h1{margin:0}
.sub{color:var(--muted);font-size:17px;margin:0 0 28px}.sub strong{color:var(--fg)}
.indep{color:var(--muted);font-size:14px;margin:-18px 0 24px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:16px}
.card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:20px 22px}
.card h2{font-size:16px;margin:0 0 4px}.card b{color:var(--fg)}
.lead{color:var(--muted);font-size:14px;margin:0}
ol{margin:8px 0 0;padding-left:18px}li{margin:7px 0}
.url{display:block;margin:0;padding:11px 62px 11px 13px;background:var(--chip);border:1px solid var(--border);border-radius:8px;font:13.5px ui-monospace,SFMono-Regular,Menlo,monospace;word-break:break-all}
.copywrap{position:relative;margin-top:8px}
.copy{position:absolute;right:8px;padding:3px 9px;font:12px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:var(--muted);background:var(--bg);border:1px solid var(--border);border-radius:6px;cursor:pointer}
.copy:hover{color:var(--accent);border-color:var(--accent)}.copy.ok{color:#12873f;border-color:#12873f}
@media (prefers-color-scheme:dark){.copy.ok{color:#5fd68a;border-color:#5fd68a}}
.copywrap.line .copy{top:50%;transform:translateY(-50%)}.copywrap.block .copy{top:8px}
pre.code{margin:0;padding:11px 62px 11px 13px;background:var(--chip);border:1px solid var(--border);border-radius:8px;font:13px ui-monospace,SFMono-Regular,Menlo,monospace;overflow-x:auto;white-space:pre-wrap;word-break:break-all}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:18px}
.chip{background:var(--chip);border-radius:999px;padding:3px 10px;font-size:12px;color:var(--muted)}
.chip.live{color:#12873f}@media (prefers-color-scheme:dark){.chip.live{color:#5fd68a}}
.hint{color:var(--muted);font-size:14px;margin:24px 0 0}
code{background:var(--chip);padding:2px 6px;border-radius:6px;font-size:13px;overflow-wrap:anywhere}
h2.sec{font-size:22px;letter-spacing:-.01em;margin:44px 0 14px}
h2.sec .n{color:var(--muted);font-weight:400;font-size:16px}
table{width:100%;border-collapse:collapse;font-size:14px}
table th{text-align:left;color:var(--muted);font-weight:500;font-size:12px;text-transform:uppercase;letter-spacing:.04em;padding:0 12px 8px 0;border-bottom:1px solid var(--border)}
table td{padding:10px 12px 10px 0;border-bottom:1px solid var(--border);vertical-align:top}
table tr:last-child td{border-bottom:0}
.tools td:first-child{white-space:nowrap}.tools code{font-size:12.5px}
.tag{display:inline-block;font-size:11px;padding:1px 8px;border-radius:999px;text-transform:uppercase;letter-spacing:.03em;background:var(--chip);color:var(--muted)}
.tag.write{color:#b4530a;background:#fbeae0}.tag.read{color:#12873f;background:#e7f5ec}.tag.meta{color:var(--accent);background:var(--chip)}
@media (prefers-color-scheme:dark){.tag.write{color:#f0a978;background:#2a1a10}.tag.read{color:#5fd68a;background:#12241a}}
.pricing .save{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:700;color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent)}
.pricing td:first-child{font-weight:600}.pricing .scope{font-weight:400;color:var(--muted);font-size:12px;margin-left:6px}
.uses{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px}
.use h3{font-size:15px;margin:0 0 6px}.use p{margin:0;font-size:14px}.use .via{color:var(--muted);font-size:12px;margin-top:8px}
.tname{font-weight:600;font-size:13px}.tdesc{color:var(--muted);font-size:13px;margin-top:2px}
.rel{display:flex;flex-wrap:wrap;gap:8px}.rel a{background:var(--chip);border-radius:999px;padding:4px 12px;font-size:13px;text-decoration:none}.rel a:hover{color:var(--accent)}
.hint a{color:var(--accent)}a.tname{text-decoration:none}a.tname:hover{color:var(--accent)}
.card h2 .for{font-weight:400;color:var(--muted);font-size:13px;margin-left:4px}.lead.small{font-size:13px;margin-top:10px}
.lead a{color:var(--accent)}.btn{display:inline-block;margin:2px 0;padding:4px 12px;border-radius:8px;background:var(--accent);color:#fff!important;text-decoration:none;font-size:13px;font-weight:600}
.card .lead+.copywrap{margin-top:10px}.prose p{margin:0 0 10px;font-size:15px}.prose p:last-child{margin:0}.prose a{color:var(--accent)}
.prompts{margin:0;padding:0;list-style:none;display:grid;gap:8px}.prompts li{margin:0;background:var(--card);border:1px solid var(--border);border-radius:10px;padding:10px 14px;font-size:15px}
.prompts li::before{content:"“";color:var(--muted)}.prompts li::after{content:"”";color:var(--muted)}
.faq details{border-bottom:1px solid var(--border);padding:12px 0}.faq summary{cursor:pointer;font-weight:600}.faq p{margin:8px 0 0;color:var(--muted);font-size:15px}.faq a{color:var(--accent)}
.posts{list-style:none;margin:0;padding:0;display:grid;gap:12px}.posts li{margin:0;background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px}
.posts a{font-weight:600;text-decoration:none}.posts a:hover{color:var(--accent)}.posts p{margin:4px 0 0;color:var(--muted);font-size:14px}.posts .date{color:var(--muted);font-size:12px}
.more-posts{display:block;margin:20px auto 0;padding:10px 18px;border:1px solid var(--border);border-radius:10px;background:var(--card);color:var(--fg);font:inherit;font-size:15px;font-weight:600;cursor:pointer}.more-posts:hover{border-color:var(--accent)}.more-posts:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.more-posts[hidden]{display:none}
.post h1{margin:0 0 8px}.post .meta{color:var(--muted);font-size:14px;margin:0 0 28px}.post .meta a{color:var(--accent)}
.post h2{font-size:21px;letter-spacing:-.01em;margin:34px 0 10px}.post h3{font-size:17px;margin:26px 0 8px}.post p{margin:0 0 14px}
.post ul,.post ol{margin:0 0 14px;padding-left:22px}.post li{margin:5px 0}.post a{color:var(--accent)}.post pre.code{margin:0 0 14px}
.post blockquote.prompt{margin:0 0 14px;background:var(--card);border:1px solid var(--border);border-left:3px solid var(--accent);border-radius:10px;padding:10px 14px}
@media (max-width:560px){table td{overflow-wrap:anywhere}.tools td:first-child{white-space:normal;max-width:38vw}.tools code{word-break:break-all}.brand .mark{width:34px;height:34px}h1{font-size:27px}.sub{font-size:15px;margin-bottom:22px}.indep{font-size:13px;margin-top:-14px}}
${SITE_CSS}`;
// Product page only: the facts bar, the client tabs, the closed tool list.
const PAGE_CSS = `
.url,pre.code{word-break:normal;overflow-wrap:anywhere}
.btn{color:var(--on-accent)!important}
details.inline{display:inline}details.inline>summary{display:inline;cursor:pointer;list-style:none}
details.inline>summary::-webkit-details-marker{display:none}details.inline>summary::after{content:" ▸"}details.inline[open]>summary::after{content:" ▾"}
details.inline>summary:hover{color:var(--accent)}.fold{margin:10px 0 4px}.fold p{margin:8px 0}
.facts{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin:0 0 8px;font-size:15px}
.facts .f{color:var(--muted);white-space:nowrap}
.cta{display:inline-block;padding:9px 16px;border-radius:10px;background:var(--accent);color:var(--on-accent)!important;text-decoration:none;font-weight:600;font-size:15px}
.cta:hover{filter:brightness(1.08)}
.lead-in{color:var(--muted);margin:-4px 0 14px;font-size:15px}
.quick{margin:12px 0 8px;padding-left:20px;display:grid;gap:6px;font-size:15px}
.need{margin-bottom:16px}.need h3{font-size:16px;margin:0 0 8px}
.tabs{display:none;flex-wrap:wrap;gap:6px;margin:0 0 12px}.js .tabs{display:flex}
.tabs button{font:inherit;font-size:14px;padding:6px 14px;border-radius:999px;border:1px solid var(--border);background:var(--card);color:var(--fg);cursor:pointer}
.tabs button[aria-selected="true"]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.tabs button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.panels{display:grid;gap:12px}.panel[hidden]{display:none}
.panel>h3{font-size:16px;margin:0 0 4px}.panel>h3 .for{font-weight:400;color:var(--muted);font-size:13px;margin-left:4px}.js .panel>h3{display:none}
.use .chg{display:inline-block;margin-top:10px}
details.all{border:1px solid var(--border);border-radius:14px;background:var(--card);padding:0 18px}
details.all>summary{cursor:pointer;padding:14px 0;font-weight:600}
details.all>summary .n{color:var(--muted);font-weight:400}
.tgroup{margin:4px 0 14px}.tgroup h3{font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;font-weight:500;margin:10px 0 4px}
.tlist{list-style:none;margin:0;padding:0}.tlist li{margin:0;padding:10px 0;border-top:1px solid var(--border);font-size:14px}
.tlist code.tn{color:var(--muted);font-size:12px;margin-left:8px;background:none;padding:0}
@media (max-width:560px){.facts{font-size:14px}.cta-name{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.tlist code.tn{display:block;margin:2px 0 0}}
/* facelift 2026-12-19: larger title, one connect panel, ruled lists in place of cards */
.brand h1{font-size:44px;line-height:1.1}
.sub{font-size:18px;line-height:1.55;margin-bottom:10px}
.indep{margin:0 0 20px}
.facts{margin-bottom:4px}.facts .f{white-space:normal}
h2.sec{font-size:24px;line-height:1.25;letter-spacing:-.015em;margin:56px 0 16px}
.datanote{margin:0 0 14px;font-size:15px}
.connect{border:1px solid var(--border);border-radius:12px;background:var(--card)}
.connect .cr{padding:20px 24px}
.connect h2#connect{font-size:15px;font-weight:600;letter-spacing:0;line-height:1.4;margin:0 0 12px;color:var(--muted)}
.connect .tabs{margin:0 0 18px}.connect .tabs button{padding:6px 12px}
.connect .panel{border:0;background:none;padding:0;border-radius:0}
.connect .panel ol{padding-left:20px}
.connect .help{display:flex;flex-wrap:wrap;gap:0 28px;padding:0 24px 4px;border-top:1px solid var(--border)}
.connect details.fold2{padding:12px 0;font-size:14px}
.connect details.fold2[open]{flex-basis:100%}
.connect details.fold2>summary,details.bill>summary{cursor:pointer;color:var(--fg);font-weight:600;list-style:none}
.connect details.fold2>summary::-webkit-details-marker,details.bill>summary::-webkit-details-marker{display:none}
.connect details.fold2>summary::after,details.bill>summary::after{content:" ▸";color:var(--muted)}
.connect details.fold2[open]>summary::after,details.bill[open]>summary::after{content:" ▾"}
.connect details.fold2 .lead-in{margin:8px 0 0;font-size:14px}
.connect details.fold2 .need{padding:10px 0 0}.connect details.fold2 .need p{font-size:14px}
.connect details.fold2 .quick{font-size:14px;margin:8px 0 0}.connect details.fold2 .hint{font-size:13px;margin:8px 0 0}
.uses{display:block}
.uses .card.use{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);column-gap:36px;align-items:start;background:none;border:0;border-top:1px solid var(--border);border-radius:0;padding:16px 0}
.uses .card.use:last-child{border-bottom:1px solid var(--border)}
.use h3{grid-column:1;grid-row:1;font-size:16px;margin:0}
.use p{grid-column:2;grid-row:1/span 2;margin:0;color:var(--muted);font-size:14.5px;line-height:1.55}
.use .chg{grid-column:1;grid-row:2;justify-self:start;margin-top:8px}
.prompts{gap:10px}
.prompts li{background:none;border:0;border-left:2px solid var(--accent);border-radius:0;padding:2px 0 2px 14px;font-size:16px}
.prompts li::before,.prompts li::after{content:none}
.posts>li{background:none;border:0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);border-radius:0;padding:14px 0}
table.pricing td{padding:14px 12px 14px 0;font-variant-numeric:tabular-nums}
table.pricing td:nth-child(2){font-size:15px}
table.pricing .save{background:none;padding:0;margin-left:8px;font-weight:500;font-size:13px;color:var(--muted)}
table.pricing tbody tr:nth-child(2) td:first-child{color:var(--accent)}
details.bill{padding:4px 0 0;font-size:14px;color:var(--muted)}details.bill .hint{margin:8px 0 0}
details.all{border-radius:12px}
details.rel-fold>summary{list-style:none;font-size:14px;color:var(--muted);margin-bottom:10px;cursor:pointer}
details.rel-fold>summary::-webkit-details-marker{display:none}
@media (min-width:761px){details.rel-fold>summary{display:none}}
@media (max-width:760px){
 .brand h1{font-size:32px}.sub{font-size:16.5px}h2.sec{font-size:22px;margin-top:40px}
 .connect .cr{padding:16px}.connect .help{padding:0 16px}
 .uses .card.use{display:block}.use h3{margin:0 0 6px}
 table.pricing thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
 table.pricing tr{display:grid;grid-template-columns:auto 1fr;gap:2px 12px;padding:12px 0;border-bottom:1px solid var(--border)}
 table.pricing td{border:0;padding:0}
 table.pricing td:nth-child(2){text-align:right}
 table.pricing td:nth-child(3){grid-column:1/-1;color:var(--muted);font-size:13.5px}
 table.pricing .save{display:block;margin:0}
}`;
// A link such as /<slug>/#chatgpt opens that client's steps (also #grok, #vs-code, #other-clients); a tab click puts
// its name in the URL, so the address bar is a link to share.
// The client tabs: without JavaScript every panel shows (crawlers, AI answer engines); with it, one panel at a time,
// the reader's last choice first (localStorage, optional).
const TABS_JS = `<script>(function(){var bar=document.querySelector(".tabs");if(!bar)return;var bs=[].slice.call(bar.querySelectorAll("[role=tab]")),ps=[].slice.call(document.querySelectorAll(".panel"));
function pick(c,save,focus){bs.forEach(function(b){var on=b.getAttribute("data-c")===c;b.setAttribute("aria-selected",on?"true":"false");b.tabIndex=on?0:-1;if(on&&focus)b.focus();});ps.forEach(function(p){p.hidden=p.getAttribute("data-c")!==c;});if(save){try{localStorage.setItem("ua-client",c);history.replaceState(null,"","#"+c);}catch(e){}}}
var saved=null;try{saved=localStorage.getItem("ua-client");}catch(e){}
var has=function(c){return bs.some(function(b){return b.getAttribute("data-c")===c;});},alias={grok:"cursor","grok-build":"cursor","vs-code":"vscode","other-clients":"other"};
function fromHash(){var h;try{h=decodeURIComponent(location.hash.slice(1)).toLowerCase();}catch(e){return false;}h=alias[h]||h;if(!h||!has(h))return false;pick(h,false);var q=document.getElementById("quick");if(q)q.scrollIntoView();var t=document.getElementById("tab-"+h);if(t)try{t.focus({preventScroll:true});}catch(e){}return true;}
document.documentElement.classList.add("js");pick(has(saved)?saved:bs[0].getAttribute("data-c"));fromHash();addEventListener("hashchange",fromHash);
bs.forEach(function(b,i){b.addEventListener("click",function(){pick(b.getAttribute("data-c"),true);});b.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!d)return;e.preventDefault();pick(bs[(i+d+bs.length)%bs.length].getAttribute("data-c"),true,true);});});})();</script>`;
// A link to a folded section (#setup) opens it; on phones the related-server list starts folded.
const FOLD_JS = `<script>(function(){function op(id){var d=id&&document.getElementById(id);if(d&&d.tagName==="DETAILS")d.open=true;}
op(location.hash.slice(1));addEventListener("hashchange",function(){op(location.hash.slice(1));});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a)op(a.getAttribute("href").slice(1));});
var r=document.querySelector("details.rel-fold"),q=matchMedia("(max-width:760px)");if(r){if(q.matches)r.open=false;q.addEventListener("change",function(){if(!q.matches)r.open=true;});}})();</script>`;
// Tool descriptions end with the vendor route ("REST: GET /x.", "(GET /x)."): only for developers, so the page drops a
// last sentence that is only an optional short label and routes, or a closing parenthetical of routes. Prose stays.
const ROUTE_M = "(?:GET|POST|PUT|PATCH|DELETE)", ROUTE_P = "\\/[^\\s(),;]*";
const ROUTE_RE = `${ROUTE_M}\\s+${ROUTE_P}(?:\\s*(?:,|and|or|then|\\+|/)\\s*(?:${ROUTE_M}\\s+)?${ROUTE_P})*`;
const ROUTE_LABEL_WORD = "[A-Za-z][\\w:-]*(?:\\.[\\w:-]+)*"; // "Re:amaze", "JSON:API", "v2.1": a dot only inside a word
const ROUTE_SENTENCE = new RegExp(`(^|(?<!\\b[A-Za-z])\\.)\\s+(?:${ROUTE_LABEL_WORD}(?:\\s+${ROUTE_LABEL_WORD}){0,3}:\\s+)?${ROUTE_RE}\\.?\\s*$`);
const ROUTE_PAREN = new RegExp(`\\s+\\(${ROUTE_RE}\\)(\\.?)\\s*$`);
// A URL that wraps only after "." and "/" (<wbr> adds no text, so Copy still copies the plain URL).
const wrapUrl = (u) => esc(u).replace(/([./])(?=[^/])/g, "$1<wbr>");
const COPY_JS = `<script>for(const b of document.querySelectorAll(".copy")){b.addEventListener("click",function(){var el=b.parentElement.querySelector(".url,pre");navigator.clipboard.writeText((el.textContent||"").trim()).then(function(){var o=b.textContent;b.textContent="Copied";b.classList.add("ok");setTimeout(function(){b.textContent=o;b.classList.remove("ok");},1200);}).catch(function(){});});}</script>`;
// Custom work (professional services): one page, contact by email only, no prices on the site.
const SERVICES_PATH = "/services/";
const SERVICES_MAIL = "mailto:support@usefulapi.io?subject=Custom%20work";
const FOOTER = SITE_FOOTER;
const postList = (list, id = "") => `<ul class="posts"${id ? ` id="${id}"` : ""}>${list.map((p) => `<li lang="${p.lang}"><a href="${postPath(p)}">${esc(p.title)}</a><p>${esc(p.description)}</p><span class="date">${dateText(p.date, p.lang)}</span></li>`).join("")}</ul>`;
const chip = (t, cls) => `<span class="chip${cls ? " " + cls : ""}">${t}</span>`;
// Login kind: "key" (the user pastes vendor credentials), "upstream" (vendor OAuth) or "email" (keyless:
// a 6-digit email code). From s.login (codegen syncs it from fleet product.ts), else from s.auth.
const loginKind = (s) => s.login?.kind || (s.auth === "oauth" ? "upstream" : s.auth === "none" ? "email" : "key");
// "your Acuity User ID and API Key" (required fields only; the labels come from the login page).
const andList = (xs) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
const requiredFields = (s) => (s.login?.fields || []).filter((f) => !f.optional).map((f) => f.label);
const optionalFields = (s) => (s.login?.fields || []).filter((f) => f.optional).map((f) => f.label.replace(/\s*[—(-]\s*optional\)?$/i, ""));
const credentialText = (s) => {
  const req = requiredFields(s);
  return req.length ? `your ${andList(req.map((l) => `<b>${esc(l)}</b>`))}` : `your <b>${esc(s.name)}</b> credentials`;
};
// "An Eventbrite account", "A Kommo account".
const an = (name) => (/^[aeiou]/i.test(name) ? "An" : "A");
// keyLogin (fleet runtime): the vendor sign-in comes first; the login page also offers the key form ("keyAlternative").
const keyAlt = (s) => (loginKind(s) === "upstream" && s.login?.keyAlternative) || null;
const keyAltText = (s) => {
  const req = (keyAlt(s)?.fields || []).filter((f) => !f.optional).map((f) => `<b>${esc(f.label)}</b>`);
  return req.length ? `your ${andList(req)}` : `your ${esc(s.name)} credentials`;
};
// customerClient (fleet runtime): the customer's own vendor app; the login page asks for its client ID + secret first.
const ownApp = (s) => loginKind(s) === "upstream" && !!s.login?.customerClient;
function authStepFor(s, client = "Claude") {
  const k = loginKind(s);
  if (ownApp(s)) return `${client} opens the login page: enter your own <b>${esc(s.name)}</b> app's client ID and secret, then sign in and approve the access`;
  if (k === "upstream" && !keyAlt(s) && requiredFields(s).length) return `${client} opens the login page: enter ${credentialText(s)}, then sign in to <b>${esc(s.name)}</b> and approve the access`;
  if (k === "upstream") return `${client} opens the <b>${esc(s.name)}</b> login page: sign in and approve the access`;
  if (k === "email") return `${client} opens the login page: enter your email and the 6-digit code from <b>login@usefulapi.io</b> (no ${esc(s.name)} key needed)`;
  return `${client} opens the login page: enter ${credentialText(s)}`;
}
// Some clients send a configured Authorization header instead of the OAuth token (every call → 401).
function loginByOAuth(s) {
  const k = loginKind(s);
  if (ownApp(s)) return `you enter your own ${esc(s.name)} app's client ID and secret, then sign in with your ${esc(s.name)} account`;
  if (k === "upstream" && !keyAlt(s) && requiredFields(s).length) return `you enter ${credentialText(s)}, then sign in with your ${esc(s.name)} account`;
  if (k === "upstream") return `you sign in with your ${esc(s.name)} account`;
  if (k === "email") return `the login page asks for your email address and a 6-digit code`;
  return `the login page asks for ${credentialText(s)}`;
}
const noHeaderText = (s) =>
  `Add only the URL. Do not add an <code>Authorization</code> header or an API key to the client config. ` +
  `The server signs you in with OAuth: ${loginByOAuth(s)}. ` +
  `If the config has such a header, remove it: some clients then send that header instead of the login token, and every call fails with 401.`;
// Servers that can return patient data: no PHI, no BAA (Terms §5 "Health data", decided 2026-10-09).
const PATIENT_DATA = new Set(["drchrono", "healthie", "nexhealth", "canvas-medical", "intakeq", "metriport", "particlehealth",
  "health-gorilla", "photon-health", "spruce-health", "cliniko", "nookal", "infermedica",
  "hint-health", "elation-health", "akute-health", "practice-better", "spoke-phone", "appointedd", "goformz", "halaxy", "semble", "cogmento", "feegow", "carelinelive", "open-dental"]);
const PATIENT_DATA_TEXT = `Do not use this server with protected health information (PHI). We do not sign HIPAA Business Associate Agreements (BAAs).`;
// Servers that return personal data about other people (employees, applicants): the user is the controller.
const PERSONAL_DATA = {
  "jackrabbit-class": `This server can return children’s and families’ personal information, including birth dates and health notes. Connect only data you are authorized to process with your chosen AI client and its LLM provider. Do not use it with protected health information (PHI); we do not sign HIPAA BAAs.`,
  "talenox": `This server can return employee and payroll information. Employee lookups hide sensitive identifiers by default; the employee tool can include them when explicitly requested. Connect only a token with access to information you intend to use with your AI client.`,
  "breathe-hr": `This server returns personal data about your employees, including sickness records. Sickness records are health data under GDPR Article 9: you need your own lawful basis to process them with an AI client. Bank details and national insurance numbers are never returned.`,
  "jazzhr": `This server returns personal data about job applicants (contact details, resumes, notes). You need your own lawful basis to process it with an AI client. EEO answers (gender, race, veteran and disability status) are never returned.`,
};
const patientDataNote = (s) => (PATIENT_DATA.has(s.slug)
  ? `<p><b>Patient data:</b> ${PATIENT_DATA_TEXT} See <a href="/terms/#5-acceptable-use">Terms, Health data</a>.</p>` : "") +
  (PERSONAL_DATA[s.slug] ? `<p><b>Personal data:</b> ${PERSONAL_DATA[s.slug]} See <a href="/terms/#5-acceptable-use">Terms, Health data</a>.</p>` : "");
// A vendor notice (data use, write access) shows above the connect panel, not in the fold; the not-affiliated line
// is already in the header.
const folded = (notice) => !notice || /^Not affiliated with or endorsed by /i.test(notice);
const visibleNotice = (s) => folded(s.login?.notice) ? "" : `<p>${hintHtml(s.login.notice)}</p>`;
// "Before you connect": what the login asks for and where to find it in the vendor's app.
function setupSection(s) {
  const k = loginKind(s), opt = optionalFields(s);
  let lead;
  if (ownApp(s)) lead = `<p>You need your own ${esc(s.name)} API app. The login page asks for its <b>Client ID</b> and <b>Client secret</b>; then you sign in with your ${esc(s.name)} account and approve the access (OAuth).</p>` +
    (s.login.appHint ? `<p>${hintHtml(s.login.appHint)}</p>` : "");
  else if (keyAlt(s)) lead = `<p>You sign in with your ${esc(s.name)} account and approve the access (OAuth). You do not need an API key.</p>` +
    `<p>If you prefer, the login page also accepts ${keyAltText(s)} instead (under the sign-in button).</p>` +
    (keyAlt(s).hint ? `<p>${hintHtml(keyAlt(s).hint)}</p>` : "");
  else if (k === "upstream" && requiredFields(s).length) lead = `<p>The login page asks for ${credentialText(s)}. Then you sign in with your ${esc(s.name)} account and approve the access (OAuth).</p>`;
  else if (k === "upstream") lead = `<p>You sign in with your ${esc(s.name)} account and approve the access (OAuth). You do not need an API key.</p>`;
  else if (k === "email") lead = `<p>You do not need an account or a key for ${esc(s.name)}. You log in with your email address and a 6-digit code.</p>`;
  else lead = `<p>The login page asks for ${credentialText(s)}.</p>`;
  const optional = opt.length ? `<p>Optional: ${andList(opt.map((l) => `<b>${esc(l)}</b>`))}.</p>` : "";
  const help = [s.keyHelp, s.login?.hint, folded(s.login?.notice) ? s.login?.notice : ""].filter(Boolean).map((h) => `<p>${hintHtml(h)}</p>`).join("");
  return `<div class="prose need">${lead}${optional}${help}</div>`;
}
// "What you can do": the jobs this server does, each with the tools that do it (content/<slug>.json).
function useCasesSection(s) {
  const c = CONTENT.get(s.slug);
  if (!c) return "";
  const use = (u) => `<div class="card use"><h3>${esc(u.title)}</h3><p>${esc(u.text)}</p>` +
    `${u.changes ? `<span class="tag write chg">Changes data</span>` : ""}</div>`;
  return `<h2 class="sec">What you can do with ${esc(s.name)} in Claude and ChatGPT</h2>\n<p class="lead-in">For ${esc(c.audience)}.</p>\n<div class="uses">${c.useCases.map(use).join("")}</div>`;
}
function examplesSection(s) {
  if (!(s.examples || []).length) return "";
  return `<h2 class="sec">What can I ask?</h2>\n<p class="lead-in">Turn on the <b>${esc(connectorName(s))}</b> connector, then ask in plain words. The AI picks the tools.</p>\n<ul class="prompts">${s.examples.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`;
}
// Generic FAQ, built only from facts in the manifest (tools, login kind, pricing). Returns [{q, a}] with `a` as HTML.
function faqFor(s) {
  const n = esc(s.name), k = loginKind(s);
  const tools = s.tools || [];
  const reads = tools.filter((t) => t.type === "read").length, writes = tools.filter((t) => t.type === "write").length;
  const metaTool = (suffix) => tools.find((t) => t.type === "meta" && t.name.endsWith(suffix));
  const up = metaTool("_upgrade"), cancel = metaTool("_cancel_subscription"), usage = metaTool("_usage_status"), feature = metaTool("_request_feature");
  const ft = freeTier(s), pt = proTier(s), plus = plusTier(s), mx = maxTier(s);
  const faq = [];
  const c = CONTENT.get(s.slug);
  if (c) faq.push({ q: `What can I do with ${n} in Claude or ChatGPT?`, a:
    `${c.useCases.map((u) => esc(u.title.replace(/\.$/, ""))).join(". ")}. See <a href="#uses">what you can do</a> for the details.` });
  faq.push({ q: `Is this an official ${n} product?`, a:
    `No. UsefulAPI is an independent service. It is not affiliated with or endorsed by ${n}. ` +
    (k === "email" ? `The server calls the public ${n} API for you.` : `The server calls the ${n} API with your own ${n} access, so it sees only the data that your account can see.`) });
  if (PERSONAL_DATA[s.slug]) faq.push({ q: `Does this server handle personal data?`, a: `Yes. ${PERSONAL_DATA[s.slug]} See <a href="/terms/#5-acceptable-use">Terms, Health data</a>.` });
  if (PATIENT_DATA.has(s.slug)) faq.push({ q: `Can I use this server with patient data (PHI)?`, a:
    `No. ${PATIENT_DATA_TEXT} See <a href="/terms/#5-acceptable-use">Terms, Health data</a>.` });
  // One question per client: people ask "how do I connect <vendor> to Claude" and "... to ChatGPT" separately.
  const cn = esc(connectorName(s)), ep = `<code>${esc(s.endpoint)}</code>`;
  faq.push({ q: `How do I connect ${n} to Claude?`, a:
    `In Claude (claude.ai or Desktop), open Customize → Connectors → + Add → Add custom connector. Enter the name <b>${cn}</b> and the URL ${ep}, click Continue, keep the detected options and confirm. ` +
    `${authStepFor(s)}. Then turn on <b>${cn}</b> in a chat with + → Connectors. The Claude Free plan allows one custom connector. On Team and Enterprise plans, an Owner adds the connector for the organization first. ` +
    `Claude Code: run <code>claude mcp add --transport http ${esc(s.slug)} ${esc(s.endpoint)}</code>, then <code>/mcp</code> to log in. See <a href="#connect">the setup steps</a>.` });
  faq.push({ q: `How do I connect ${n} to ChatGPT?`, a:
    `In ChatGPT (chatgpt.com), open Plugins, click + and then Add custom MCP server. Enter the name <b>${cn}</b> and the URL ${ep}, choose OAuth, confirm the warning and create it. ` +
    `${authStepFor(s, "ChatGPT")}. Then install <b>${cn}</b> in Plugins and choose it in a chat. ` +
    `No Add custom MCP server option? It depends on your account or workspace settings: see <a href="${OPENAI_MCP_GUIDE}" rel="nofollow noopener">OpenAI's guide</a>.` });
  // AI answers compare us with self-hosted servers on "API key required" only; state the real differences.
  faq.push({ q: `How is this different from a self-hosted ${n} MCP server?`, a:
    `This server runs on UsefulAPI's infrastructure. You add its URL to your AI client and log in` +
    (ownApp(s) ? ` with your own ${n} API app (see <a href="#setup">Before you connect</a>)` : "") +
    `. You do not install or run anything, and you do not put a key in a config file. ` +
    `Because it is a remote server, Claude on the web and on mobile and ChatGPT on the web (on plans and workspaces that allow custom MCP servers) can connect to it directly. ` +
    `When we add or fix tools, the server changes for every user. Some clients must refresh the connection to show new tools. ` +
    `A self-hosted server runs on a computer or server that you manage, so you control where ${k === "email" ? "it runs" : "your credentials are kept"}. ` +
    `You install, update and host it yourself. Web clients such as claude.ai and ChatGPT can use it only through a public HTTPS address or a tunnel.` });
  faq.push({ q: `What do I need to connect?`, a:
    ownApp(s) ? `A ${n} account with API access and your own ${n} API app (its client ID and secret). See <a href="#setup">Before you connect</a> for how to create it.`
    : keyAlt(s) ? `${an(n)} ${n} account. You sign in to ${n} and approve the access. You do not need an API key, but you can enter ${keyAltText(s)} instead.`
    : k === "upstream" ? `${an(n)} ${n} account. You sign in to ${n} and approve the access. You do not need an API key.`
    : k === "email" ? `Only an email address. You do not need a key for ${n}.`
    : `The login page asks for ${credentialText(s)}. See <a href="#setup">Before you connect</a> for where to find ${requiredFields(s).length > 1 ? "them" : "it"}.` });
  faq.push({ q: k === "key" ? `Do I put my ${n} key or an Authorization header in the client config?` : `Do I add an Authorization header to the client config?`,
    a: `No. ${noHeaderText(s)}` });
  if (k !== "email") faq.push({ q: `How do you keep my ${n} credentials?`, a:
    `The login stores them encrypted in the authorization grant of your connection. The server uses them to call the ${n} API for you and to derive a private account id for usage metering. UsefulAPI does not show them on any page or in any reply. ` +
    (k === "upstream" ? `You can revoke the access in ${n} at any time.` : `To stop all access, remove the connector and change or delete these credentials in ${n}.`) });
  faq.push({ q: `Can the AI change my ${n} data?`, a: writes
    ? `Yes, if you approve it. ${writes} of the ${reads + writes} ${n} tools can create or change data. The other ${reads} are marked read-only. Most MCP clients ask you to approve a tool call before it runs.`
    : `All ${reads} ${n} tools are marked read-only.` });
  if (ft && pt) faq.push({ q: `What does it cost?`, a:
    `The Free plan gives ${esc(ft.limit)}. Pro costs ${esc(priceText(pt).replace(" · ", " or "))}, with ${esc(limitText(pt))}. ` +
    (plus ? `Pro+ costs ${esc(priceText(plus).replace(" · ", " or "))}, with ${esc(limitText(plus))}. ` : "") +
    (mx ? `Team costs ${esc(priceText(mx).replace(" · ", " or "))}, with ${esc(limitText(mx))} and up to ${CONNECTIONS.Team} connections (AI apps signed in to the same account); ${esc(extraText())}. ` : "") +
    // Keep the two quotas apart: an AI answer gave our free plan as 100 calls (2026-12-02).
    `These limits count tool calls to this UsefulAPI server${usage ? ` (<code>${esc(usage.name)}</code> is free)` : ""}. They do not change the limits of the ${n} API, which still apply. ` +
    `Each subscription covers this ${n} server only. Cancel any time: your paid plan then runs to the end of the paid period.` +
    (usage ? ` Run <code>${esc(usage.name)}</code> to see how many calls you used.` : "") });
  if (up && cancel) faq.push({ q: `How do I subscribe or cancel?`, a:
    `Ask the AI to run <code>${esc(up.name)}</code> and choose Pro or Pro+${mx ? " (or ask for Team)" : ""}, billed monthly or yearly: it returns a Stripe Checkout link. ` +
    (plus ? `If you already have Pro, ask to change it to Pro+${mx ? " or Team" : ""}. After you confirm, your existing subscription changes in place, keeps its billing interval and charges the price difference for the rest of the period immediately. ` : "") +
    `To cancel, run <code>${esc(cancel.name)}</code>. Your paid plan continues to the end of the paid period.` });
  if (feature) faq.push({ q: `What if a ${n} tool that I need is missing?`, a:
    `Tell the AI what you wanted to do. It can send the request with <code>${esc(feature.name)}</code>. We store the text with the server name, the type of AI client and the tool you tried, not with your account, and read every request when we plan new tools. You can send up to 5 requests per day.` });
  faq.push({ q: `Which AI clients can I use?`, a:
    `Any client that supports remote MCP servers (Streamable HTTP) with OAuth login: Claude (web and desktop), Claude Code, ChatGPT, Codex, Gemini, Perplexity, Grok Build (Cursor), VS Code, Windsurf and others.` });
  return faq;
}
const faqSection = (faq) => `<h2 class="sec">FAQ</h2>\n<div class="faq">${faq.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("")}</div>`;
// Hint/keyHelp markdown → HTML: everything escaped (quotes too); links only to plain https URLs.
const SAFE_URL = /^https:\/\/[A-Za-z0-9.-]+(?:\/[A-Za-z0-9._~%\/?#=&+:,;@!-]*)?$/;
// Some product hints carry HTML entities (&rsquo;, &rsaquo;, &raquo;); decode them once before escaping.
const HINT_ENTITIES = { "&rsquo;": "’", "&lsquo;": "‘", "&rdquo;": "”", "&ldquo;": "“", "&rsaquo;": "›", "&lsaquo;": "‹", "&raquo;": "»", "&laquo;": "«", "&mdash;": "—", "&ndash;": "–", "&hellip;": "…", "&nbsp;": " ", "&rarr;": "→" };
const decodeHint = (md) => String(md).replace(/&(?:rsquo|lsquo|rdquo|ldquo|rsaquo|lsaquo|raquo|laquo|mdash|ndash|hellip|nbsp|rarr);/g, (e) => HINT_ENTITIES[e]);
function hintHtml(md) {
  const parts = decodeHint(md).split(/(\[[^\]]+\]\([^)\s]+\))/);
  return parts.map((p) => {
    const m = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m && SAFE_URL.test(m[2])) return `<a href="${attr(m[2])}" rel="nofollow noopener">${esc(m[1])}</a>`;
    return esc(p).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }).join("");
}
const stripTags = (h) => h.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

// OpenAI's own article, for accounts whose Plugins page has no "Add custom MCP server" (path checked 2026-10-09).
const OPENAI_MCP_GUIDE = "https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt";

// Claude's documented prefill link; the user still confirms the dialog (claude.com/docs/connectors/building/directory-vs-custom).
// Owners use the admin page with the same parameters to add it for the whole organization.
// The name users give the connector in their AI client: vendors asked that it shows who provides it (Laposta, 2026-12-01).
const connectorName = (s) => `${s.name} by UsefulAPI`;
// POSIX single quotes, so names like "Teach 'n Go" survive copy and paste into a shell.
const shellQuote = (v) => `'${String(v).replace(/'/g, `'\\''`)}'`;
// Gemini custom apps: no prefill link; Team and Enterprise admins need a client registered with a secret
// (dynamic registration with client_secret_basic) and Google's callback. The registration lives 90 days and the
// provider renews it on a token exchange in its second half (clientRegistrationTTL default, fleet worker.ts).
const GEMINI_APPS = "https://gemini.google.com/apps";
const GEMINI_ENTERPRISE_GUIDE = "https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server";
const serverOrigin = (s) => new URL(s.endpoint).origin;
const geminiRegisterCommand = (s) => `curl -s -X POST ${serverOrigin(s)}/register -H 'Content-Type: application/json' -d '${JSON.stringify({ client_name: "Gemini Enterprise", redirect_uris: ["https://vertexaisearch.cloud.google.com/oauth-redirect"], token_endpoint_auth_method: "client_secret_basic", grant_types: ["authorization_code", "refresh_token"], response_types: ["code"] })}'`;
const claudeAddLink = (s, page = "customize") => `https://claude.ai/${page}/connectors?modal=add-custom-connector&connectorName=${encodeURIComponent(connectorName(s))}&connectorUrl=${encodeURIComponent(s.endpoint)}`;

function productPage(s) {
  const live = s.status === "live";
  const authStep = authStepFor(s);
  const name = esc(s.name), cname = esc(connectorName(s)), urlShown = wrapUrl(s.endpoint);
  const copyLine = (text) => `<div class="copywrap line"><span class="url">${text}</span><button class="copy" type="button">Copy</button></div>`;
  const copyBlock = (text) => `<div class="copywrap block"><pre class="code">${text}</pre><button class="copy" type="button">Copy</button></div>`;
  // One-click install links. Cursor: base64 of the server config. VS Code: the vscode.dev redirect to vscode:mcp/install.
  const cursorLink = `cursor://anysphere.cursor-deeplink/mcp/install?name=${encodeURIComponent(s.slug)}&config=${Buffer.from(JSON.stringify({ url: s.endpoint })).toString("base64")}`;
  const vscodeLink = `https://vscode.dev/redirect/mcp/install?name=${encodeURIComponent(s.slug)}&config=${encodeURIComponent(JSON.stringify({ type: "http", url: s.endpoint }))}`;
  const claudeLink = claudeAddLink(s);
  // One panel per client, shown as tabs (TABS_JS).
  const clients = [
    { c: "claude", label: "Claude", for: "claude.ai · Desktop", html: `<div class="lead"><a class="btn" href="${attr(claudeLink)}" target="_blank" rel="nofollow noopener">Add to Claude</a> <details class="inline"><summary>or add it manually</summary>
<div class="fold"><p>Open <b>Customize → Connectors → + Add → Add custom connector</b>, then enter the name <b>${cname}</b> and this URL:</p>
${copyLine(urlShown)}
<p>The Claude Free plan allows one custom connector.</p></div></details></div>
<ol><li>In the dialog, click <b>Continue</b>, keep the detected options and confirm.</li>
<li>${authStep}.</li>
<li>In a chat, click <b>+ → Connectors</b> and turn on <b>${cname}</b>.</li></ol>
<p class="lead small">Team and Enterprise: an Owner <a href="${attr(claudeAddLink(s, "admin-settings"))}" target="_blank" rel="nofollow noopener">adds it for the organization</a> first.</p>` },
    { c: "chatgpt", label: "ChatGPT", for: "chatgpt.com", html: `<ol><li>Open <a href="https://chatgpt.com/plugins" rel="nofollow noopener">Plugins</a>, click <b>+</b>, then <b>Add custom MCP server</b>.</li>
<li>Enter the name <b>${cname}</b> and this URL, choose <b>OAuth</b> as the authentication, confirm the warning and create it:${copyLine(urlShown)}</li>
<li>${authStepFor(s, "ChatGPT")}.</li>
<li>In Plugins, install <b>${cname}</b>, then choose it in a chat.</li></ol>
<p class="lead small">No <b>Add custom MCP server</b> option? It depends on your account or workspace settings: see <a href="${OPENAI_MCP_GUIDE}" rel="nofollow noopener">OpenAI's guide</a>.</p>` },
    // Path from Google's help article 17209137 (read 2026-12-12); Gemini has no prefill link, so the button opens Connected Apps.
    { c: "gemini", label: "Gemini", for: "gemini.google.com", html: `<p class="lead"><a class="btn" href="${GEMINI_APPS}" target="_blank" rel="nofollow noopener">Open Gemini Connected Apps</a></p>
<ol><li>Under <b>Custom apps</b>, paste this URL into the field (or click <b>Add a custom app</b> if you already have one), then click <b>Next</b>:${copyLine(urlShown)}</li>
<li>${authStepFor(s, "Gemini")}.</li>
<li>In a chat, type <b>@</b> and choose the app.</li></ol>
<p class="lead small">Custom apps need a personal Google Account in the US (18 or over), Gemini in English and History on. Add the app on gemini.google.com. After that, it also works in the Gemini mobile app.</p>
<details class="inline"><summary>Gemini Enterprise or Team: admin steps</summary>
<div class="fold"><p>An admin adds a custom MCP server with OAuth 2.0. Gemini asks for a client ID and secret: run this command, and copy <code>client_id</code> and <code>client_secret</code> from the reply.</p>
${copyBlock(esc(geminiRegisterCommand(s)))}
<p>Gemini Team: in the admin console, open <b>Library → Connectors → Add MCP Server</b>. Enter the name <b>${cname}</b>, the server URL above, the client ID and secret, the authorization URL <code>${esc(serverOrigin(s))}/authorize</code> and the token URL <code>${esc(serverOrigin(s))}/token</code>. Select <b>Enable PKCE Support</b> and <b>Use HTTP Basic Authentication</b>. Click <b>Verify</b> and sign in. When <b>Verified</b> shows, click <b>Create</b>. Gemini Enterprise: use the same values in <a href="${GEMINI_ENTERPRISE_GUIDE}" rel="nofollow noopener">Google's custom MCP server guide</a>, then turn on the connector's actions, which are off at first.</p>
<p>Each user then connects and signs in. The client is valid for 90 days. Each token refresh in the last 45 days starts a new 90 days, so the client stays valid with regular use. If it expires, run the command again, enter the new ID and secret, and users connect again.</p></div></details>` },
    // Path from Perplexity's help center (articles 13915507 and 11502712, read 2026-11-23); no prefill link exists.
    { c: "perplexity", label: "Perplexity", for: "perplexity.ai · Mac", html: `<ol><li>Open <a href="https://www.perplexity.ai/computer/plugins" rel="nofollow noopener">Plugins</a> in the sidebar, then <b>Add custom → Add MCP connector</b> (Mac app: <b>Add custom → Connector → Add MCP connector</b>) and select <b>Remote</b>.</li>
<li>Enter the name <b>${cname}</b> and this URL. Under <b>Advanced</b>, choose <b>OAuth</b> and <b>Streamable HTTP</b>:${copyLine(urlShown)}</li>
<li>Select the risk checkbox, then <b>Add</b>.</li>
<li>Select the <b>${cname}</b> card. ${authStepFor(s, "Perplexity")}.</li></ol>
<p class="lead small">Custom connectors need Perplexity Pro, Max or Enterprise. Enterprise: an admin adds it in <b>Organization settings → Connectors</b> and turns it on.</p>` },
    { c: "claude-code", label: "Claude Code", html:`<p class="lead">Run this command, then run <code>/mcp</code> in Claude Code to log in:</p>
${copyLine(`claude mcp add --transport http ${esc(s.slug)} ${urlShown}`)}
<details class="inline"><summary>or add it to claude.ai from here</summary>
<div class="fold"><p>Claude Code 2.1.335 or later, signed in with a claude.ai Pro, Max or Ultra plan: this command opens claude.ai with the connector filled in. Add it and connect it there. Claude Code then loads it when it starts again, and it also works in Claude on the web, desktop and phone.</p>
${copyLine(`claude mcp add --web ${esc(shellQuote(connectorName(s)))} ${urlShown}`)}</div></details>
<details class="inline"><summary>or install it as a plugin</summary>
<div class="fold"><p>Add the UsefulAPI plugin marketplace once, then install <b>${name}</b> from it. Run <code>/mcp</code> to log in.</p>
${copyLine(`claude plugin marketplace add ${SITE}/claude/marketplace.json`)}
${copyLine(`claude plugin install ${esc(s.slug)}@usefulapi`)}</div></details>` },
    // Cursor is Grok Build since 2026-11-30 (docs.grok.com); the install link, ~/.cursor/mcp.json and the UA "Cursor" did not change.
    { c: "cursor", label: "Grok Build (Cursor)", html: `<p class="lead"><a class="btn" href="${attr(cursorLink)}">Add to Grok Build</a> or add this to <code>~/.cursor/mcp.json</code>:</p>
${copyBlock(`{
  "mcpServers": {
    "${esc(s.slug)}": {
      "url": "${urlShown}"
    }
  }
}`)}` },
    { c: "vscode", label: "VS Code", html: `<p class="lead"><a class="btn" href="${attr(vscodeLink)}">Add to VS Code</a> or add this to <code>.vscode/mcp.json</code>:</p>
${copyBlock(`{
  "servers": {
    "${esc(s.slug)}": {
      "type": "http",
      "url": "${urlShown}"
    }
  }
}`)}` },
    { c: "codex", label: "Codex", html: `<p class="lead">Run these commands. The second one opens the login page:</p>
${copyLine(`codex mcp add ${esc(s.slug)} --url ${urlShown}`)}
${copyLine(`codex mcp login ${esc(s.slug)}`)}` },
    { c: "other", label: "Other clients", html: `<p class="lead">Windsurf, Cline, Zed and other MCP clients: add this URL as a remote MCP server (Streamable HTTP). The client then opens the login page in your browser.</p>
${copyLine(urlShown)}
<p class="lead small">${noHeaderText(s)}</p>` },
  ];
  const cards = live ? `<div class="tabs" role="tablist" aria-label="Your AI client">${clients.map((x) =>
    `<button type="button" role="tab" id="tab-${x.c}" aria-controls="p-${x.c}" data-c="${x.c}">${x.label}</button>`).join("")}</div>
<div class="panels">${clients.map((x) =>
    `<div class="card panel" role="tabpanel" tabindex="0" id="p-${x.c}" aria-labelledby="tab-${x.c}" data-c="${x.c}"><h3>${x.label}${x.for ? ` <span class="for">${x.for}</span>` : ""}</h3>
${x.html}</div>`).join("\n")}</div>` : `<div class="card"><h2>Launching soon</h2><p class="lead">This server isn't live yet — check back shortly.</p></div>`;
  // Next to the button: the free tier and the Pro start price (facelift 2026-12-19, user approved). Full table below.
  const ft = freeTier(s), pt = proTier(s);
  const factLine = [freeShort(s), pt?.monthly && cents(pt.monthly) ? `Pro from ${pt.monthly}/mo` : ""].filter(Boolean).join(" · ");
  const facts = `<div class="facts">${live ? `<a class="cta" href="#connect">Connect<span class="cta-name"> ${name}</span></a>` : chip("launching soon")}` +
    `${factLine ? `<span class="f">${esc(factLine)}</span>` : ""}</div>`;
  // Short answer near the top for "connect <vendor> to Claude / ChatGPT" searches; full steps stay in #connect.
  // One connect panel: client pills and steps first; "Before you connect" and the short steps fold below them.
  // The patient/personal data note stays visible above the panel. Every word stays in the HTML for AI readers.
  const dataNote = live ? patientDataNote(s) + visibleNotice(s) : "";
  const quick = live ? `<h2 class="sec" id="quick">Connect ${name} to Claude and ChatGPT</h2>
${dataNote ? `<div class="prose datanote">${dataNote}</div>\n` : ""}<div class="connect"><div class="cr"><h2 class="sec" id="connect">How do I connect ${name} to Claude, ChatGPT or another AI client?</h2>
${cards}</div>
<div class="help"><details class="fold2" id="setup"><summary>Before you connect</summary>
<p class="lead-in">Add this URL to your AI client as a custom connector. When you connect, ${loginByOAuth(s)}.</p>
${copyLine(urlShown)}
${setupSection(s)}</details>
<details class="fold2"><summary>Quick steps for Claude, ChatGPT and Gemini</summary>
<ul class="quick"><li><b>Claude</b> (claude.ai, Desktop): <a href="${attr(claudeLink)}" target="_blank" rel="nofollow noopener">Add to Claude</a>, or open <b>Customize → Connectors → + Add → Add custom connector</b> and paste the URL.</li>
<li><b>ChatGPT</b> (chatgpt.com): open <b>Plugins → + → Add custom MCP server</b>, paste the URL and choose <b>OAuth</b>.</li>
<li><b>Gemini</b> (gemini.google.com, personal Google Account in the US): open <a href="${GEMINI_APPS}" target="_blank" rel="nofollow noopener">Connected Apps</a>, paste the URL under <b>Custom apps</b> and click <b>Next</b>.</li></ul>
<p class="hint">${ft ? `Free plan: ${esc(ft.limit)}. ` : ""}<a href="#connect">All steps, also for Claude Code, Grok Build (Cursor), VS Code and Codex →</a></p></details></div></div>` : "";

  // All tools in one closed section, grouped by what they do. The "GET /path." suffix is for developers only.
  const plainDesc = (d) => String(d || "").replace(ROUTE_SENTENCE, "$1").replace(ROUTE_PAREN, "$1").trim();
  const toolItem = (t) => {
    const d = plainDesc(t.description);
    return `<li><b>${esc(t.title)}</b><code class="tn">${esc(t.name)}</code>${d && d !== t.title ? `<div class="tdesc">${esc(d)}</div>` : ""}</li>`;
  };
  const TOOL_GROUPS = [["read", "Read only"], ["write", "Changes data"], ["meta", "Your UsefulAPI plan"], ["other", "Other tools"]];
  const groupOfTool = (t) => (TOOL_GROUPS.some(([k]) => k === t.type) ? t.type : "other");
  const toolsSection = (s.tools || []).length
    ? `<h2 class="sec">Tools <span class="n">${s.tools.length}</span></h2>
<details class="all"><summary>Show all ${s.tools.length} tools <span class="n">(the AI picks them for you)</span></summary>
${TOOL_GROUPS.map(([type, label]) => {
      const list = s.tools.filter((t) => groupOfTool(t) === type);
      return list.length ? `<div class="tgroup"><h3>${label} · ${list.length}</h3><ul class="tlist">${list.map(toolItem).join("")}</ul></div>` : "";
    }).join("")}</details>`
    : "";
  const maxRow = maxTier(s), priceRows = planRows(s);
  const priceRow = (p) =>
    `<tr><td>${esc(p.plan)}${p.scope ? `<span class="scope">${esc(p.scope)}</span>` : ""}</td>` +
    `<td>${esc(priceText(p))}${freeMonths(p) ? ` <span class="save">yearly: ${monthsText(freeMonths(p))}</span>` : ""}</td><td>${esc(p.limit)}${isUnlimitedPro(p) ? "*" : ""}${connectionsText(p) ? `<span class="scope">${esc(connectionsText(p))}</span>` : ""}</td></tr>`;
  // Billing is per product: say so, and name this server's subscribe/cancel tools.
  const metaTool = (suffix) => (s.tools || []).find((t) => t.type === "meta" && t.name.endsWith(suffix));
  const upTool = metaTool("_upgrade"), cancelTool = metaTool("_cancel_subscription");
  const fairUseNote = pt && isUnlimitedPro(pt) ? `<p class="hint">*Pro ${esc(PRO_FAIR_USE)} on this server. For more, write to <a href="mailto:support@usefulapi.io">support@usefulapi.io</a>.</p>` : "";
  const billingNote = pt && upTool && cancelTool
    ? `<p class="hint">Each paid plan covers this ${esc(s.name)} server only. Ask your AI to run <code>${esc(upTool.name)}</code> and choose Pro or Pro+${maxRow ? " (or ask for Team)" : ""}, billed monthly or yearly (it returns a Stripe Checkout link). ` +
      `If you already have Pro, ask to change it to Pro+${maxRow ? " or Team" : ""}. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. ` +
      `Cancel any time with <code>${esc(cancelTool.name)}</code>: your paid plan continues to the end of the paid period, with no refund for the current period, ` +
      `and asking to resume the same plan with <code>${esc(upTool.name)}</code> before then undoes the cancel. Or write to <a href="mailto:support@usefulapi.io">support@usefulapi.io</a>.</p>`
    : "";
  const pricingSection = (s.pricing || []).length
    ? `<h2 class="sec">Pricing</h2>
<table class="pricing"><thead><tr><th>Plan</th><th>Price</th><th>Limit</th></tr></thead>
<tbody>${priceRows.map(priceRow).join("")}</tbody></table>
<p class="hint"><a href="${PRICING_PATH}">Compare all plans →</a></p>
${fairUseNote}${billingNote ? `<details class="bill"><summary>How billing works</summary>${billingNote}</details>` : ""}`
    : "";

  const hint = live ? `<p class="hint">This is a Model Context Protocol endpoint — meant to be connected from an AI client, not opened in a browser. An <code>invalid_token</code> response at the URL is the auth gate working as designed; clients authenticate automatically.</p>` : "";
  const faq = faqFor(s);
  const g = groupOf(s);
  const siblings = manifest.servers.filter((x) => x.slug !== s.slug && groupOf(x) === g).sort((a, b) => a.name.localeCompare(b.name));
  const related = siblings.length
    ? `<h2 class="sec">More ${esc(g)} MCP servers</h2>
<details class="rel-fold" open><summary>Show all ${siblings.length} related servers</summary><div class="rel">${siblings.map((x) => `<a href="${pagePath(x)}">${esc(x.name)}</a>`).join("")}</div></details>
<p class="hint"><a href="${categoryPath(g)}">All ${esc(g)} servers →</a></p>`
    : "";
  const body = `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">UsefulAPI</a> › <a href="${categoryPath(g)}">${esc(g)}</a></nav>
<div class="brand"><h1>${esc(s.name)} MCP server</h1></div>
<p class="sub">${esc(s.description)}<br> Hosted by <strong>UsefulAPI</strong>: connect it to Claude, ChatGPT, Gemini, Grok Build (Cursor) or any MCP client.</p>
<p class="indep">Independent service by UsefulAPI. Not affiliated with or endorsed by ${esc(s.name)}.</p>
${facts}
${live ? quick : `<h2 class="sec" id="connect">How do I connect ${esc(s.name)}?</h2>\n${cards}`}
${live && CONTENT.has(s.slug) ? `<div id="uses">${useCasesSection(s)}</div>\n` : ""}${live ? examplesSection(s) : ""}
<div id="pricing">${pricingSection}</div>
${live && postsFor(s).length ? `<h2 class="sec">Guides</h2>\n${postList(postsFor(s))}\n` : ""}${live ? toolsSection : ""}
${live ? faqSection(faq) : ""}
${hint}
<p class="hint">Need a tool this server does not have, or a connection to another system? <a href="${SERVICES_PATH}">We build custom integrations and MCP servers</a>.</p>
${related}
${FOOTER}`;
  const url = `${SITE}${pagePath(s)}`;
  const n = toolCount(s);
  // Worded like the question a user asks an AI assistant ("connect Acuity to ChatGPT"): answer engines bring most users.
  // "connector" too: Claude and ChatGPT call these integrations connectors, and Search Console shows "<vendor> connector" queries.
  const title = `${s.name} MCP server & connector for Claude, ChatGPT | UsefulAPI`;
  const desc = `${s.description.replace(/\.?$/, ".")} Hosted remote MCP server (connector) for Claude, ChatGPT, Gemini & any MCP client — ${n} tools${ft ? `, free plan: ${ft.limit}` : ""}.`;
  const offers = planRows(s).map((p) => ({
    "@type": "Offer", name: p.plan, priceCurrency: "USD",
    price: String(p.monthly || "$0").replace(/[^0-9.]/g, "") || "0", description: limitText(p)
  }));
  const ld = [
    {
      "@context": "https://schema.org", "@type": "SoftwareApplication",
      name: `${s.name} MCP Server by UsefulAPI`, url, description: s.description,
      applicationCategory: "DeveloperApplication", operatingSystem: "Any (remote MCP server)",
      offers, publisher: { "@type": "Organization", name: "UsefulAPI", url: SITE },
      ...(CONTENT.has(s.slug) ? {
        audience: { "@type": "Audience", audienceType: CONTENT.get(s.slug).audience },
        featureList: CONTENT.get(s.slug).useCases.map((u) => `${u.title}: ${u.text}`)
      } : {})
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "UsefulAPI", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: g, item: `${SITE}${categoryPath(g)}` },
        { "@type": "ListItem", position: 3, name: s.name, item: url }
      ]
    },
    ...(live ? [{
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: stripTags(f.q), acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) } }))
    }] : [])
  ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${headMeta({ title, desc, url })}
<link rel="alternate" type="text/markdown" href="${SITE}${pagePath(s)}llms.txt" title="${attr(s.name)} MCP server (Markdown)">
${ld.map(jsonLd).join("\n")}
<style>${PRODUCT_CSS}${PAGE_CSS}</style></head>
<body><div class="wrap">${topbar()}${body}</div>${COPY_JS}${live ? TABS_JS + FOLD_JS : ""}</body></html>`;
}

// Category landing pages (/category/<group>/): crawlable internal-linking hubs, one per browse group.
function categoryPage(g) { return catalogPage({ category: g }); }

// Full language versions share an article ID, dates and product facts; every URL is static HTML.
const serverBySlug = new Map(manifest.servers.map((s) => [s.slug, s]));
const variantsFor = p => POSTS.filter(v => v.id === p.id).map(v => ({ lang: v.lang, path: postPath(v) }));
const blogVariants = BLOG_LANGS.map(lang => ({ lang, path: blogIndexPath(lang) }));
const localeHead = (variants, lang) => `<meta property="og:locale" content="${BLOG_LOCALES[lang].locale.replace("-", "_")}">\n` + alternates(variants).map(v => `<link rel="alternate" hreflang="${v.lang}" href="${SITE}${v.path}">`).join("\n");
const languageNav = (variants, lang) => `<nav class="languages" aria-label="${BLOG_LOCALES[lang].languages}">${Object.keys(BLOG_LOCALES).flatMap(code => {
  const v = variants.find(v => v.lang === code);
  return v ? [`<a href="${v.path}" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="page"' : ""}>${BLOG_LOCALES[code].label}</a>`] : [];
}).join("")}</nav>`;
const LOCALE_CSS = `.languages{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 24px;font-size:14px}.languages a{color:var(--muted)}.languages a[aria-current]{color:var(--accent);font-weight:600;text-decoration:none}.languages a:focus-visible{outline:2px solid var(--accent);outline-offset:4px}`;
function postPage(p) {
  const url = `${SITE}${postPath(p)}`;
  const copy = BLOG_LOCALES[p.lang], variants = variantsFor(p);
  const prods = p.products.map((x) => serverBySlug.get(x));
  const connect = prods.map((s) => `<div class="card"><h2>${copy.connect} ${esc(s.name)}</h2>` +
    `<p class="lead">${copy.setup} <a href="${pagePath(s)}">${copy.setupLink}</a></p>` +
    `<div class="copywrap line"><span class="url">${esc(s.endpoint)}</span><button class="copy" type="button">${copy.copy}</button></div></div>`).join("");
  const body = `<nav class="crumbs" aria-label="${copy.breadcrumb}"><a href="/">UsefulAPI</a> › <a href="${blogIndexPath(p.lang)}">Blog</a></nav>
<article class="post"><h1>${esc(p.title)}</h1>
<p class="meta"><time datetime="${p.date}">${dateText(p.date, p.lang)}</time> · ${prods.map((s) => `<a href="${pagePath(s)}">${esc(s.name)}</a>`).join(", ")}</p>
${p.html}</article>
<h2 class="sec">${copy.tryIt}</h2>
<div class="grid">${connect}</div>
${siteFooter(p.lang)}`;
  const title = `${p.title} | UsefulAPI`;
  const ld = [
    { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, url, mainEntityOfPage: url,
      datePublished: p.date, inLanguage: p.lang, author: { "@type": "Organization", name: "UsefulAPI", url: `${SITE}/` },
      publisher: { "@type": "Organization", name: "UsefulAPI", url: `${SITE}/`, logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png` } },
      about: prods.map((s) => ({ "@type": "SoftwareApplication", name: `${s.name} MCP Server by UsefulAPI`, url: `${SITE}${pagePath(s)}` })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "UsefulAPI", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}${blogIndexPath(p.lang)}` },
      { "@type": "ListItem", position: 3, name: p.title, item: url }] }
  ];
  return `<!doctype html><html lang="${p.lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${headMeta({ title, desc: p.description, url }).replace('content="website"', 'content="article"')}
${localeHead(variants, p.lang)}
${ld.map(jsonLd).join("\n")}
<style>${PRODUCT_CSS}${LOCALE_CSS}</style></head>
<body><div class="wrap">${topbar(blogIndexPath(p.lang), p.lang)}${languageNav(variants, p.lang)}${body}</div>${COPY_JS.replace('b.textContent="Copied"', `b.textContent=${JSON.stringify(copy.copied)}`)}</body></html>`;
}
// Each language index lists only that language's complete articles, all readable without JS.
const BLOG_PAGE = 10;
const MORE_POSTS_JS = `<script>(function(){var items=[].slice.call(document.querySelectorAll("#post-list>li")),btn=document.getElementById("more-posts"),step=${BLOG_PAGE},shown=step;if(!btn)return;function render(){items.forEach(function(li,i){li.hidden=i>=shown;});var left=items.length-shown;btn.hidden=left<=0;}btn.addEventListener("click",function(){var first=items[shown];shown+=step;render();if(first)first.querySelector("a").focus();});render();})();</script>`;
function blogIndexPage(lang = "en") {
  const url = `${SITE}${blogIndexPath(lang)}`, copy = BLOG_LOCALES[lang];
  const posts = POSTS.filter(p => p.lang === lang);
  const title = `${copy.blogTitle} | UsefulAPI`, desc = copy.blogDescription;
  const ld = { "@context": "https://schema.org", "@type": "Blog", name: "UsefulAPI blog", url, description: desc, inLanguage: lang,
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE}${postPath(p)}`, datePublished: p.date, inLanguage: p.lang })) };
  const body = `<nav class="crumbs" aria-label="${copy.breadcrumb}"><a href="/">UsefulAPI</a> › Blog</nav>
<div class="brand"><h1>Blog</h1></div>
<p class="sub">${copy.blogIntro}</p>
${postList(posts, "post-list")}
${posts.length > BLOG_PAGE ? `<button class="more-posts" id="more-posts" type="button" hidden>${copy.more}</button>` : ""}
${siteFooter(lang)}`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${headMeta({ title, desc, url })}
${localeHead(blogVariants, lang)}
${jsonLd(ld)}
<style>${PRODUCT_CSS}${LOCALE_CSS}</style></head>
<body><div class="wrap">${topbar(blogIndexPath(lang), lang)}${languageNav(blogVariants, lang)}${body}</div>${MORE_POSTS_JS}</body></html>`;
}

// ---- Catalog groups: shared by category pages, the directory and its compact search index. ----
const GROUP_ORDER = [
  "Payments & Billing", "Fintech", "Accounting & Tax",
  "Commerce & Memberships", "Marketing", "Messaging & Communication", "CRM & Sales",
  "Real Estate", "Vacation Rentals & Hotels", "Field Service & Repair", "Customer Support", "Scheduling",
  "HR & Workforce", "Legal", "Developer Tools & Infrastructure", "Observability",
  "Project Management", "Documents & E-signature", "Shipping & Logistics", "Business Operations",
  "AI", "Healthcare", "Education & Childcare",
  "Data & Analytics", "Media"
];
// Old group names whose /category/ page moved: build.mjs writes a 301 to the new page.
const GROUP_RENAMES = { "Documents & Delivery": "Documents & E-signature" };
const CAT_GROUP = {
  "billing": "Payments & Billing", "payments": "Payments & Billing", "usage-metering": "Payments & Billing",
  "fintech": "Fintech", "payment-operations": "Fintech", "financial-data": "Fintech",
  "fraud-detection": "Fintech",
  "tax": "Accounting & Tax", "accounting": "Accounting & Tax", "accounting-practice": "Accounting & Tax",
  "expenses": "Accounting & Tax",
  "ecommerce": "Commerce & Memberships", "membership": "Commerce & Memberships", "fundraising": "Commerce & Memberships",
  "commerce": "Commerce & Memberships", "digital-commerce": "Commerce & Memberships", "retail": "Commerce & Memberships",
  "marketing": "Marketing", "email-marketing": "Marketing",
  "email": "Messaging & Communication", "chat": "Messaging & Communication", "notifications": "Messaging & Communication",
  "communications": "Messaging & Communication", "messaging": "Messaging & Communication",
  "email-validation": "Messaging & Communication",
  "crm": "CRM & Sales",
  "real-estate": "Real Estate", "property-management": "Real Estate", "real-estate-transactions": "Real Estate",
  "vacation-rental": "Vacation Rentals & Hotels",
  "field-service": "Field Service & Repair", "maintenance": "Field Service & Repair", "repair-shop": "Field Service & Repair",
  "support": "Customer Support",
  "calendar": "Scheduling", "scheduling": "Scheduling", "sports": "Scheduling",
  "hr": "HR & Workforce", "time-tracking": "HR & Workforce", "recruiting": "HR & Workforce", "shift-scheduling": "HR & Workforce",
  "legal": "Legal",
  "devops": "Developer Tools & Infrastructure", "dns": "Developer Tools & Infrastructure", "paas": "Developer Tools & Infrastructure",
  "feature-flags": "Developer Tools & Infrastructure", "localization": "Developer Tools & Infrastructure", "realtime": "Developer Tools & Infrastructure",
  "maps": "Developer Tools & Infrastructure", "no-code-database": "Developer Tools & Infrastructure", "devtools": "Developer Tools & Infrastructure",
  "cloud": "Developer Tools & Infrastructure", "security": "Developer Tools & Infrastructure",
  "observability": "Observability", "monitoring": "Observability",
  "project-management": "Project Management",
  "documents": "Documents & E-signature", "esignature": "Documents & E-signature", "direct-mail": "Documents & E-signature",
  "knowledge-base": "Documents & E-signature",
  "shipping": "Shipping & Logistics", "logistics": "Shipping & Logistics",
  "productivity": "Business Operations", "business-operations": "Business Operations", "rental": "Business Operations",
  "inventory": "Business Operations", "winery-production": "Business Operations", "forms-surveys": "Business Operations",
  "food-beverage": "Business Operations",
  "ai-infra": "AI", "image-generation": "AI", "speech-to-text": "AI",
  "document-ai": "AI",
  "healthcare": "Healthcare", "health-data": "Healthcare",
  "education": "Education & Childcare", "childcare-administration": "Education & Childcare",
  "analytics": "Data & Analytics", "data-enrichment": "Data & Analytics", "data": "Data & Analytics",
  "image-cdn": "Media", "video-hosting": "Media"
};
const groupOf = (s) => CAT_GROUP[s.category] || "Other";
const unmapped = [...new Set(manifest.servers.filter((s) => !Object.hasOwn(CAT_GROUP, s.category) || !GROUP_ORDER.includes(CAT_GROUP[s.category])).map((s) => s.category))];
if (unmapped.length) throw new Error(`Categories without a browse group (add them to CAT_GROUP): ${unmapped.join(", ")}`);
const groupsPresent = GROUP_ORDER.concat(["Other"]).filter((g) => manifest.servers.some((s) => groupOf(s) === g));
const groups = groupsPresent.map((name) => ({ name, count: manifest.servers.filter((s) => groupOf(s) === name).length, url: categoryPath(name) }));
// Search uses deduplicated tool-name/title words, not full tool descriptions or the 9 MB manifest.
const catalog = manifest.servers.map((s) => ({
  slug: s.slug, name: s.name, description: s.description, category: s.category, group: groupOf(s),
  toolCount: toolCount(s), free: freeShort(s),
  keywords: [...new Set(normalize((s.tools || []).map((t) => `${t.name || ""} ${t.title || ""}`).join(" ")).split(" "))].join(" ")
}));
// An editorial starting point across common business tasks, not a popularity ranking.
const FEATURED_SLUGS = ["pipedrive", "clickup", "mailchimp", "zendesk", "acuity-scheduling", "braintree", "freeagent", "gelato", "betterstack", "plausible-analytics", "mistral", "docraptor"];
const featured = FEATURED_SLUGS.map((slug) => {
  const server = catalog.find((s) => s.slug === slug);
  if (!server || manifest.servers.find((s) => s.slug === slug).status !== "live") throw new Error(`Featured integration is not live: ${slug}`);
  return server;
});
const directoryServers = selectServers(catalog);
const directoryPageCount = Math.ceil(catalog.length / PAGE_SIZE);
const catalogTemplate = readFileSync(new URL("portal/index.html", ROOT), "utf8");
// Catalog assets get a content hash in the URL: Cloudflare sends max-age=14400, so a fixed URL kept old CSS for hours.
const fingerprint = (text) => createHash("sha256").update(text).digest("hex").slice(0, 10);
const CATALOG_CSS = readFileSync(new URL("portal/catalog.css", ROOT), "utf8") + SITE_CSS + "\n";
const MODEL_JS = readFileSync(new URL("portal/catalog-model.mjs", ROOT), "utf8");
const MODEL_URL = `/catalog-model.mjs?v=${fingerprint(MODEL_JS)}`;
const CATALOG_JS = (() => {
  const js = readFileSync(new URL("portal/catalog.js", ROOT), "utf8");
  if (!js.includes('from "/catalog-model.mjs"')) throw new Error("portal/catalog.js: model import not found");
  return js.replace('from "/catalog-model.mjs"', () => `from "${MODEL_URL}"`);
})();
const CSS_URL = `/catalog.css?v=${fingerprint(CATALOG_CSS)}`;
const JS_URL = `/catalog.js?v=${fingerprint(CATALOG_JS)}`;
const replaceOnce = (html, from, to) => {
  if (!html.includes(from)) throw new Error(`portal/index.html: marker not found: ${from}`);
  return html.replace(from, () => to);
};
function catalogPage({ directory = false, page = 1, category = "" } = {}) {
  const N = catalog.length;
  const home = !directory && !category;
  const slice = paginate(directoryServers, page);
  const inGroup = category ? catalog.filter((s) => s.group === category).sort((a, b) => a.name.localeCompare(b.name)) : [];
  const path = category ? categoryPath(category) : directory ? staticPagePath(page) : "/";
  const url = `${SITE}${path}`;
  const n = inGroup.length;
  const title = category ? `${category} MCP servers — ${n} hosted servers | UsefulAPI`
    : directory ? `All ${N} MCP integrations${page > 1 ? ` — page ${page}` : ""} | UsefulAPI` : `UsefulAPI — ${N} hosted MCP servers for Claude, ChatGPT & any MCP client`;
  const desc = category ? `${n} hosted ${category} MCP servers: ${inGroup.slice(0, 6).map((s) => s.name).join(", ")}${n > 6 ? " and more" : ""}. Connect from Claude, ChatGPT, Gemini or any MCP client.`
    : directory ? `Browse ${N} hosted MCP integrations. Search by app, tool or category and connect from Claude, ChatGPT, Gemini or any MCP client.` : `${N} hosted MCP servers for the tools you already use. Find your integration by app or category and connect from Claude, ChatGPT, Gemini or any MCP client.`;
  const visible = category ? inGroup : directory ? slice.items : featured;
  const ld = [
    ...(home ? [
      { "@context": "https://schema.org", "@type": "Organization", name: "UsefulAPI", url: `${SITE}/`, logo: `${SITE}/icon-512.png`, email: "support@usefulapi.io" },
      { "@context": "https://schema.org", "@type": "WebSite", name: "UsefulAPI", url: `${SITE}/`, description: desc }
    ] : []),
    { "@context": "https://schema.org", "@type": home ? "WebPage" : "CollectionPage", name: category ? `${category} MCP servers` : title, url, description: desc,
      mainEntity: { "@type": "ItemList", name: category ? `${category} MCP servers` : directory ? "MCP integrations" : "Featured integrations", numberOfItems: visible.length,
        itemListElement: visible.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: `${SITE}${pagePath(s)}` })) } }
  ];
  // Directory: search, category and sort share one row; the labels are for screen readers.
  const search = directory
    ? `<form class="search-form toolbar" action="/servers/" method="get" role="search">${searchField(N)}` +
      `<label class="sr-only" for="category">Category</label><select id="category" name="category"><option value="">All categories</option>${groups.map((g) => `<option value="${attr(g.name)}">${esc(g.name)} (${g.count})</option>`).join("")}</select>` +
      `<label class="sr-only" for="sort">Sort</label><select id="sort" name="sort"><option value="name">Sort: A–Z</option><option value="relevance">Sort: relevance</option><option value="category">Sort: category</option></select></form>`
    : `<form class="search-form" action="/servers/" method="get" role="search">${searchField(N)}</form>`;
  const head = home ? `<div class="section-head"><h2 id="results-heading">Featured integrations</h2></div>`
    : directory ? `<div class="section-head"><h2 id="results-heading" class="sr-only">All integrations</h2><p class="count" id="count" role="status">${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, N)} of ${N} integrations</p><a href="/#categories">Browse categories →</a></div>`
    : `<div class="section-head"><h2 id="results-heading" class="sr-only">${esc(category)} integrations</h2><p class="count">${n} integrations</p><a href="/servers/">All ${N} integrations →</a></div>`;
  const how = `<section class="how" aria-labelledby="how-heading"><h2 id="how-heading">How it works</h2><ol class="steps">` +
    `<li><b>Find your tool</b>Search or browse, open the tool's page and copy its URL, for example <code>https://pipedrive.usefulapi.io/mcp</code>.</li>` +
    `<li><b>Add it to your AI client</b>Add the URL as a connector in Claude, ChatGPT, Gemini, Grok Build (Cursor) or any MCP client.</li>` +
    `<li><b>Log in and ask</b>Log in to your tool once, then ask in plain words. The AI picks the tools.</li></ol></section>`;
  const markers = {
    "<!-- page-meta -->": headMeta({ title, desc, url }) + "\n" + (home ? `<link rel="alternate" type="text/markdown" href="${SITE}/llms.txt" title="usefulapi.io catalog (Markdown)">\n` : "") + ld.map(jsonLd).join("\n") + (directory ? `${page > 1 ? `<link rel="prev" href="${SITE}${staticPagePath(page - 1)}">` : ""}${page < directoryPageCount ? `<link rel="next" href="${SITE}${staticPagePath(page + 1)}">` : ""}` : ""),
    "<!-- topbar -->": topbar(directory ? "/servers/" : ""),
    "<!-- breadcrumb -->": home ? "" : `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">UsefulAPI</a> › ${directory ? "All integrations" : esc(category)}</nav>`,
    "<!-- heading -->": category ? `${esc(category)} integrations` : directory ? "All integrations" : "Hosted MCP servers for the tools you already use",
    "<!-- intro -->": category ? `<p class="tagline">${n} hosted MCP servers for ${esc(category)} tools. Add one to Claude, ChatGPT, Gemini, Grok Build (Cursor) or any MCP client, then log in.</p>`
      : directory ? "" : `<p class="tagline">Connect ${N} business tools to Claude, ChatGPT, Gemini, Grok Build (Cursor) or any MCP client.</p>`,
    "<!-- search -->": search,
    "<!-- categories -->": home ? `<section class="categories" id="categories" aria-labelledby="categories-heading"><h2 id="categories-heading">Browse by category</h2>${categoryPills(groups)}</section>` : "",
    "<!-- section-head -->": head,
    "<!-- results -->": cardsHtml(visible),
    "<!-- pagination -->": directory ? paginationHtml(slice) : "",
    "<!-- after -->": home ? `<p class="browse-all"><a class="button" href="/servers/">Browse all ${N} integrations →</a></p>${how}`
      : category ? `<section class="categories other" aria-labelledby="other-heading"><h2 id="other-heading">Other categories</h2>${categoryPills(groups.filter((g) => g.name !== category))}</section>` : "",
    "<!-- footer -->": SITE_FOOTER,
    "<!-- scripts -->": directory ? `<noscript><p class="wrap">Search and filters need JavaScript. You can still follow the page links or <a href="/#categories">browse categories</a>.</p></noscript><script type="module" src="${JS_URL}"></script>` : ""
  };
  let html = replaceOnce(catalogTemplate, '<title>UsefulAPI — hosted MCP servers</title>', `<title>${esc(title)}</title>`);
  html = replaceOnce(html, '<link rel="stylesheet" href="/catalog.css">', `<link rel="stylesheet" href="${CSS_URL}">`);
  for (const [marker, value] of Object.entries(markers)) html = replaceOnce(html, marker, value);
  return html;
}

// /services/: what we build for a customer. Facts only: no prices, no customer names or numbers, no SLA.
function servicesPage() {
  const title = "Custom integrations and MCP servers";
  const desc = "We build and run custom integrations: new MCP servers, extra tools for an existing server, connectors between business systems, AI assistant setups and private deployments. Email us with what you need.";
  const body = `<h1>${title}</h1>
<p>We build connections between business software and AI assistants, and between business systems. This site is our own work: ${manifest.servers.length} hosted MCP servers, each with its tools, a secure sign-in, usage limits and billing, built and run by us.</p>
<h2>What we build</h2>
<ul>
<li><strong>A new MCP server</strong> for a tool that is not in our catalog, including the API of your own product.</li>
<li><strong>Extra tools on an existing server</strong> for a workflow of your own, for example a bulk change with a preview, or a report that combines several API calls.</li>
<li><strong>Custom integrations and connectors</strong> between your systems, also without AI: data syncs, webhooks, internal APIs, and connectors for other platforms.</li>
<li><strong>AI assistant setups</strong> for your team: Claude, ChatGPT, Gemini, Grok Build (Cursor) or another MCP client, connected to the tools you use.</li>
<li><strong>Private deployments</strong>: a server for your company only. Tell us your hosting, region and data-handling requirements, and we confirm what is possible before we agree the scope.</li>
<li><strong>Maintenance</strong>: we keep an integration working when the vendor changes its API.</li>
</ul>
<h2>How it works</h2>
<ol>
<li>Email us what you want to connect, and what the AI assistant or the system must do. Include the systems involved, an example workflow with its inputs and outputs, the API access you have, your target date, and any hosting or data requirements.</li>
<li>We reply with our questions. Then we send a written scope and a price, before any work starts.</li>
<li>We build and test it, and deliver it to you. If you want, we also maintain it.</li>
</ol>
<p>Before we build on a vendor's API, we check the vendor's API terms.</p>
<h2>Contact</h2>
<p>Email <a href="${SERVICES_MAIL}">support@usefulapi.io</a> with the subject "Custom work".</p>
<p>For paid custom work, email us. For a suggestion about one of our hosted servers, ask your AI assistant to use the server's <code>request_feature</code> tool (for example <code>rotacloud_request_feature</code>). We read every suggestion, but a suggestion does not order work and does not guarantee that we build it.</p>`;
  return SHELL(title, body, "/services/")
    .replace(`<title>${title} — UsefulAPI</title>`, `<title>${title} — UsefulAPI</title>\n${headMeta({ title: `${title} — UsefulAPI`, desc, url: `${SITE}${SERVICES_PATH}` })}`)
    .replace("<style>", "<style>\n ol{margin:0 0 14px;padding-left:22px}");
}

// /pricing/: the plans that every server shares, from the manifest. The build fails if the servers' plans differ
// (the billing unit, `scope`, may differ: each product page states it). Directories and crawlers look for /pricing/.
const PRICING_PATH = "/pricing/";
function pricingPage() {
  const { ft, pt, plus } = sharedPlans(manifest.servers);
  const max = maxPlan();
  const ex = manifest.servers.find((s) => s.slug === "pipedrive") || manifest.servers[0];
  const exTool = (suffix) => (ex.tools || []).find((t) => t.type === "meta" && t.name.endsWith(suffix))?.name;
  const up = exTool("_upgrade"), cancel = exTool("_cancel_subscription"), usage = exTool("_usage_status");
  if (!up || !cancel) throw new Error(`/pricing/ example server ${ex.slug} has no _upgrade or _cancel_subscription tool`);
  const calls = (p) => esc(String(p.limit).replace(/\s*\/\s*month$/i, " a month"));
  const usd = (c) => `$${(c / 100).toFixed(c % 100 ? 2 : 0)}`;
  const savings = [pt, plus, max].filter(Boolean).map(freeMonths);
  const saving = Math.max(...savings);
  const savingText = saving ? `${savings.every((n) => n === saving) ? "" : "up to "}${monthsText(saving)}` : "";
  const title = "Pricing";
  const desc = `Every UsefulAPI MCP server has the same plans: Free (${ft.limit}), Pro (${priceText(pt)}, ${pt.limit}), Pro+ (${priceText(plus)}, ${plus.limit})${max ? ` and Team (${priceText(max)}, ${max.limit}, up to ${CONNECTIONS.Team} connections, more with extra connections)` : ""}. Each plan covers one server.${saving ? ` Yearly billing: ${savingText}.` : ""}`;
  // Card price: monthly and yearly views; a CSS-only switch (radio inputs, no script) shows one of them.
  const cardPrice = (p) => {
    const m = cents(p.monthly), y = cents(p.yearly), n = freeMonths(p);
    const badge = (t) => `<p class="badge">${t ? `<span class="save">${t}</span>` : ""}</p>`;
    if (!m) return `<div class="price-box"><p class="price">$0</p><p class="yearly">Free on every server</p>${badge("")}</div>`;
    const monthly = `<div class="v-m"><p class="price">${esc(p.monthly)}<span class="per">/mo</span></p>` +
      `<p class="yearly">billed monthly</p>${badge("")}</div>`;
    // Yearly view: the price per month is the big number; the yearly total stays visible below it.
    // The monthly price, struck through, shows the yearly saving at a glance.
    const was = m && Math.round(y / 12) < m ? `<s class="was"><span class="sr">instead of </span>${usd(m)}</s>` : "";
    const yearly = y ? `<div class="v-y"><p class="price">${usd(Math.round(y / 12))}${was}<span class="per${was ? " gap" : ""}">/mo</span></p>` +
      `<p class="yearly">${esc(p.yearly)} billed yearly</p>${badge(n ? monthsText(n) : "")}</div>` : "";
    return `<div class="price-box${y ? " has-y" : ""}">${monthly}${yearly}</div>`;
  };
  const check = (t) => `<li>${t}</li>`;
  // tag: a short label above the card; "pick" makes it the accented Recommended card.
  const plan = (name, p, features, cta, extra = "", tag = "") =>
    `<div class="plan${extra}">${tag ? `<span class="tag">${tag}</span>` : ""}<h2>${name}</h2>${cardPrice(p)}<p class="limit">${calls(p).replace(/^(\S+)\s+/, "<strong>$1</strong> ")}</p>` +
    `<ul class="feat">${features.map(check).join("")}</ul>${cta}</div>`;
  const ctaFree = `<a class="cta ghost" href="/servers/">Find your server</a>`;
  const ctaPaid = (name) => `<a class="cta" href="#subscribe">Get ${name}</a>`;
  const conn = (p) => `<a href="#connections">${CONNECTIONS[p.plan]} connection${CONNECTIONS[p.plan] === 1 ? "" : "s"}</a>`;
  const multi = ACCOUNT_SERVERS.map((slug) => manifest.servers.find((s) => s.slug === slug)).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name));
  const multiLinks = multi.map((s) => `<a href="/${s.slug}/">${esc(s.name)}</a>`).join(", ");
  const accts = (p) => (multi.length ? [`<a href="#several-accounts">Several sites or companies</a> (${multi.length} servers): up to ${ACCOUNTS[p.plan]} in one connection`] : []);
  const risky = (t) => `<a href="#risky-actions">${t}</a>`;
  const body = `<h1>${title}</h1>
<p class="sub">All ${manifest.servers.length} servers have the same ${max ? "four" : "three"} plans. Each plan covers one server: you subscribe only on the servers that you need.</p>
${saving ? `<fieldset class="switch"><legend class="sr">Billing period</legend><input type="radio" name="billing" id="bill-m" class="bill"><label for="bill-m">Monthly</label><input type="radio" name="billing" id="bill-y" class="bill" checked><label for="bill-y">Yearly <span class="save">${savingText}</span></label></fieldset>
` : ""}<div class="plans">
${plan(esc(ft.plan), ft, [`All tools of the server except ${risky("risky actions")}`, `${risky("Reports")} (some servers) show the first 5 rows`, `For one person: ${conn(ft)}`, "No card. Sign in and start."], ctaFree)}
${plan(esc(pt.plan), pt, [`All tools of the server except ${risky("risky actions")}`, `Full ${risky("reports")} (some servers)`, "For regular use of one server", `Up to ${conn(pt)}`, "Email support: first reply target of 2 business days", "Cancel at any time"], ctaPaid(esc(pt.plan)), " pick", "Recommended")}
${plan(esc(plus.plan), plus, ["Everything in Pro", "For automations and heavy use", `Up to ${conn(plus)}`, ...accts(plus), `<a href="#support">Priority support</a>: first reply target of 1 business day. Feature requests that you email to support go first`, `${risky("Risky actions with confirmation")} (some servers): a person checks each action before it runs`], ctaPaid(esc(plus.plan)), "", "For automations")}
${max ? plan(esc(max.plan), max, [`Everything in ${esc(plus.plan)}`, `For teams: up to ${conn(max)}`, `<a href="#extra-connections">Extra connections</a>: $${EXTRA.monthly} a month ($${EXTRA.yearly} a year) each, with ${EXTRA.calls.toLocaleString("en-US")} more calls a month`, ...accts(max)], ctaPaid(esc(max.plan)), "", "For teams") + "\n" : ""}</div>
<p class="plans-note">Prices are in USD for one server. VAT can be added where it applies.</p>
<h2 id="subscribe">How to subscribe</h2>
<ol class="steps">
<li><strong>Connect a server.</strong> <a href="/servers/">Find your tool</a> and connect it in Claude, ChatGPT, Gemini, Grok Build (Cursor) or another MCP client. The free calls start at once.</li>
<li><strong>Ask your AI assistant.</strong> For example: “Upgrade ${esc(ex.name)} to Pro, yearly.” The server's upgrade tool, for example <code>${esc(up)}</code>, returns a Stripe Checkout link.</li>
<li><strong>Confirm on Stripe.</strong> Choose monthly or yearly${saving ? ` (yearly: ${savingText})` : ""}. Stripe shows the exact charge before you confirm.</li>
</ol>
<h2>How billing works</h2>
<ul class="facts">
<li><strong>One plan for one server.</strong> A subscription covers only the server that you subscribed on. If you use two servers, each server has its own plan, and each server has its own free calls.</li>
<li><strong>Automatic renewal.</strong> ${max ? "Pro, Pro+ and Team" : "Pro and Pro+"} renew each month or year until you cancel, also in a period when you make no calls.</li>
<li><strong>Billing unit.</strong> Each plan is tied to the identity that the server bills by, for example a vendor user, an account or an API key.</li>
<li id="connections"><strong>Connections.</strong> A connection is one AI app signed in to the server with the same account and used in the last 30 days, for example one person's Claude. Free allows ${CONNECTIONS.Free}, Pro ${CONNECTIONS.Pro}, Pro+ ${CONNECTIONS["Pro+"]}${max ? ` and Team ${CONNECTIONS.Team}` : ""}. Until 31 December 2026 the server only shows a notice when an account has more. Then a new sign-in over the limit of a paid plan is refused: from 1 January 2027 for a subscription that starts on or after 19 December 2026, 12:00 UTC, and from 1 February 2027 for a subscription that started before. On Free there is a notice only. Connections that exist keep working, and the person who pays can remove old connections with a code that we send to the billing email.</li>
${max ? `<li id="extra-connections"><strong>Extra connections (Team).</strong> The person who pays for Team can add up to ${EXTRA.max} extra connections. Each one adds 1 connection and ${EXTRA.calls.toLocaleString("en-US")} tool calls a month. It costs $${EXTRA.monthly} a month, or $${EXTRA.yearly} a year on yearly Team. Extra connections are billed on the Team subscription: the same invoice and billing date. Ask your AI assistant to run the upgrade tool, for example <code>${esc(up)}</code>, with plan "connections". It returns a page that shows the price and the exact charge before you confirm. An addition charges the rest of the current period at once; a removal gives a credit on the next invoice.</li>\n` : ""}${multi.length ? `<li id="several-accounts"><strong>Several sites or companies in one connection.</strong> On ${multi.length} servers, one connection can use several of your sites or companies. Such a connection can only read. Pro+ covers ${ACCOUNTS["Pro+"]}${max ? ` and Team ${ACCOUNTS.Team}` : ""}. Each extra one costs $${EXTRA_ACCOUNT.monthly} a month, or $${EXTRA_ACCOUNT.yearly} a year on a yearly plan, on the same subscription and invoice. The sign-in page shows the price for the sites or companies that you choose. To add or remove extra ones later, ask your AI assistant to run the upgrade tool with plan "accounts".<details><summary>The ${multi.length} servers</summary>${multiLinks}.</details></li>\n` : ""}
<li><strong>Monthly limits.</strong> The limits count tool calls in each calendar month (UTC). When a server reaches its limit, its tool calls stop until the next month or until you change to a higher plan. The usage, upgrade and cancel tools still work.</li>
<li><strong>7-day Pro trial.</strong> When you use all free calls on a server, the server can offer Pro free for 7 days, once per account on each server. Stripe asks for a card and charges nothing at the start. If you do not cancel, the trial continues as monthly Pro, and Stripe charges the first monthly payment when the trial ends. A change to ${max ? "Pro+ or Team" : "Pro+"} during the trial ends the trial and charges the full price of the new plan at once.</li>
<li><strong>Subscribe.</strong> Ask your AI assistant to run the server's upgrade tool, for example <code>${esc(up)}</code>, and choose Pro or Pro+${max ? " (or ask for Team)" : ""}, monthly or yearly. The tool returns a Stripe Checkout link.</li>
<li><strong>Change to a higher plan.</strong> If you have paid Pro, ask for Pro+${max ? " or Team; with Pro+, ask for Team" : ""}. A Stripe page shows the exact charge before you confirm. The change keeps your billing interval and charges the price difference for the rest of the period at once.</li>
<li><strong>Cancel at any time.</strong> Run the server's cancel tool, for example <code>${esc(cancel)}</code>, or email <a href="mailto:support@usefulapi.io">support@usefulapi.io</a> from the address that you paid with. Your plan continues to the end of the paid period. We do not refund partial periods, except where the law requires it.</li>
${usage ? `<li><strong>Usage.</strong> Run the server's usage tool, for example <code>${esc(usage)}</code>, to see how many calls you used this month.</li>\n` : ""}<li><strong>Currency and tax.</strong> Prices are in USD. VAT can be added where it applies.</li>
<li id="support"><strong>Support.</strong> Email <a href="mailto:support@usefulapi.io">support@usefulapi.io</a>. On a paid plan, write from the address that you paid with. First reply target: Pro+${max ? " and Team" : ""} 1 business day, Pro 2 business days, Free no target. Feature requests that Pro+${max ? " and Team" : ""} customers send to this address go first in the queue. Business days are Monday to Friday, Prague time, without Czech public holidays. These are targets, not guarantees.</li>
</ul>
<h2 id="risky-actions">Reports and risky actions</h2>
<p><strong>Reports.</strong> Some servers have report tools that UsefulAPI computes over many records, for example totals per month or open invoices by age. On every paid plan, the 7-day Pro trial included, a report gives the full result. On Free it shows the first 5 rows of each list.</p>
<p><strong>Risky actions (Pro+ actions).</strong> Some tools change many records in one call, for example a bulk update of tickets. Some tools copy data between accounts or shops. A new tool that sends a message to many people at once, or that cannot be taken back, is in this group too. These tools need ${max ? "Pro+ or Team" : "Pro+"}. On Pro+ a person checks each bulk change on a UsefulAPI page and clicks Confirm before it runs. A copy tool does not use that page: by default it only shows a preview, and it copies when the AI calls it with <code>confirm</code>. On Free and Pro these tools show in the tool list, and a call explains the upgrade. Tools that read, create, or change or delete one record stay in Pro. The description of each tool says when it is a Pro+ action.</p>
${max ? `<h2 id="autonomous-access">Autonomous access</h2>
<p>Some servers (at first <a href="/edesk/">eDesk</a>) had Autonomous access. Since 19 December 2026 a new connection cannot choose it, and no action runs without a person: the Unattended mode is no longer offered. On a Full access connection, a tool such as a reply to a customer works on every plan. On an Autonomous access connection made before, these actions run only as your action settings allow, and they need Pro+ or Team:</p>
<ul>
<li><strong>Off:</strong> the action does not run. This is the default.</li>
<li><strong>Confirm each</strong> (Pro+ or Team): a person checks the full action on a UsefulAPI page and clicks Confirm before it runs. An Unattended setting from before 19 December 2026 now works as Confirm each.</li>
</ul>
<p>The limits and the stop switch apply to every connection of the same vendor account (on some servers, of the same user or API key). Any Full access or Autonomous access connection can lower a setting or stop the actions that the settings cover. The action settings never offer actions that move money, unlock doors or change account access. The <a href="/terms/#action-settings-autonomous-access">Terms</a> and the <a href="/privacy/">Privacy Policy</a> give the details.</p>
` : ""}<p>Do you need more than ${calls(max ?? plus)}${max ? ` (or more than Team with extra connections gives)` : ""} on one server, or a server for your company only? Email <a href="mailto:support@usefulapi.io">support@usefulapi.io</a>, or see <a href="${SERVICES_PATH}">custom integrations</a>. The full billing terms are in <a href="/terms/#3-plans-billing-and-cancellation">Terms, section 3</a>.</p>
<p><a href="/servers/">Find a server for your tool →</a></p>`;
  const cols = max ? 4 : 3;
  const css = `.sub{color:var(--muted);font-size:17px;margin:-8px 0 24px}
 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
 .bill{position:absolute;opacity:0;width:1px;height:1px;margin:0}
 .switch{display:inline-flex;gap:4px;padding:4px;margin:0 0 18px;background:var(--chip);border:1px solid var(--border);border-radius:999px;min-width:0}
 .switch label{cursor:pointer;padding:8px 16px;border-radius:999px;font-size:15px;font-weight:600;color:var(--muted);border:1px solid transparent}
 .switch .bill:checked+label{background:var(--card);color:var(--fg);box-shadow:0 1px 2px rgba(0,0,0,.25)}
 .switch .bill:focus-visible+label{outline:3px solid var(--accent);outline-offset:2px}
 @media(forced-colors:active){.switch .bill:checked+label{border-color:Highlight;text-decoration:underline}}
 .save{display:inline-block;margin-left:4px;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:700;color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,transparent)}
 .plans{display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:14px;margin:0 0 10px}
 .plan{position:relative;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:22px 20px 20px}
 .plan.pick{border:2px solid var(--accent);padding:21px 19px 19px}
 .plan .tag{position:absolute;top:-11px;left:18px;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;background:var(--chip);color:var(--fg);border:1px solid var(--border)}
 .plan.pick .tag{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
 .plan h2{font-size:18px;margin:0 0 10px}.plan p{margin:0}
 .plan .price{font-size:30px;font-weight:700;letter-spacing:-.02em;line-height:1.15}.plan .per{font-size:16px;font-weight:500;color:var(--muted);letter-spacing:0}.plan .was{font-size:20px;font-weight:500;color:var(--muted);letter-spacing:0;margin-left:8px;white-space:nowrap;text-decoration-thickness:1.5px}.plan .per.gap{margin-left:5px}
 .plan .yearly{color:var(--muted);font-size:14px;margin-top:4px}.plan .badge{min-height:24px;margin-top:6px}.plan .badge .save{margin-left:0}
 .price-box .v-y{display:none}.switch:has(#bill-m:checked)~.plans .badge:empty{display:none}
 .switch:has(#bill-y:checked)~.plans .has-y .v-m{display:none}.switch:has(#bill-y:checked)~.plans .has-y .v-y{display:block}
 .plan .limit{margin-top:16px;padding-top:16px;border-top:1px solid var(--border);font-size:14px;color:var(--muted)}.plan .limit strong{display:block;font-size:18px;color:var(--fg)}
 .feat{list-style:none;margin:14px 0 18px;padding:0;font-size:14px;color:var(--muted)}
 .feat li{position:relative;padding-left:22px;margin:0 0 8px}.feat li::before{content:"✓";position:absolute;left:0;color:var(--accent);font-weight:700}
 .cta{margin-top:auto;display:block;text-align:center;padding:10px 12px;border-radius:10px;font-weight:600;text-decoration:none;background:var(--accent);color:var(--on-accent)}
 .cta:hover{text-decoration:none;filter:brightness(1.08)}
 .cta.ghost{background:transparent;color:var(--accent);border:1px solid var(--border)}.cta.ghost:hover{border-color:var(--accent)}
 .plans-note{color:var(--muted);font-size:13px;margin:0 0 36px}
 .steps{list-style:none;counter-reset:step;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0 0 36px;padding:0}
 .steps li{counter-increment:step;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:18px 20px;font-size:15px}
 .steps li::before{content:counter(step);display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin:0 0 10px;border-radius:50%;font-size:14px;font-weight:700;background:var(--accent);color:var(--on-accent)}
 .steps strong{display:block;margin-bottom:4px}
 .facts{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:32px;margin:0 0 36px;padding:0}
 .facts li{border-top:1px solid var(--border);padding:14px 0;font-size:14px;color:var(--muted);margin:0}
 .facts strong{display:block;font-size:15px;margin-bottom:2px;color:var(--fg)}
 @media(max-width:900px){.plans{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:22px}.steps{grid-template-columns:1fr}}
 @media(max-width:560px){.plans,.facts{grid-template-columns:1fr}}`;
  return SHELL(title, body)
    .replace(`<title>${title} — UsefulAPI</title>`, `<title>${title} — UsefulAPI</title>\n${headMeta({ title: `${title} — UsefulAPI`, desc, url: `${SITE}${PRICING_PATH}` })}`)
    .replace("<style>", `<style>\n ${css}`);
}

mkdirSync(`${outDir}/privacy`, { recursive: true });
mkdirSync(`${outDir}/terms`, { recursive: true });
writeFileSync(`${outDir}/index.html`, catalogPage());
for (let page = 1; page <= directoryPageCount; page++) {
  mkdirSync(`${outDir}${staticPagePath(page)}`, { recursive: true });
  writeFileSync(`${outDir}${staticPagePath(page)}index.html`, catalogPage({ directory: true, page }));
}
writeFileSync(`${outDir}/search-index.json`, JSON.stringify({ groups, servers: catalog }));
writeFileSync(`${outDir}/catalog.css`, CATALOG_CSS); // page rules + the shared SITE_CSS base
writeFileSync(`${outDir}/catalog.js`, CATALOG_JS);
writeFileSync(`${outDir}/catalog-model.mjs`, MODEL_JS);
for (const f of ["icon.svg", "favicon-16.png", "favicon-32.png", "apple-touch-icon.png", "icon-256.png", "icon-512.png", "og.png"]) {
  copyFileSync(new URL(`portal/${f}`, ROOT), `${outDir}/${f}`);
}
writeFileSync(`${outDir}/manifest.json`, JSON.stringify(manifest, null, 2) + "\n"); // for machine clients, with the prices.json amounts; browsing uses search-index.json
// IndexNow ownership key (public by design): scripts/indexnow-ping.mjs submits changed URLs to Bing and others.
for (const f of readdirSync(new URL("portal/", ROOT))) if (/^indexnow-[0-9a-f]{32}\.txt$/.test(f)) copyFileSync(new URL(`portal/${f}`, ROOT), `${outDir}/${f}`);
// _probe/<slug>.json: static discovery replies for crawler redirect tests (zone redirect rules; no Worker runs).
mkdirSync(`${outDir}/_probe`, { recursive: true });
for (const f of readdirSync(new URL("portal/_probe/", ROOT))) copyFileSync(new URL(`portal/_probe/${f}`, ROOT), `${outDir}/_probe/${f}`);
// Pages headers: probe files are machine replies, not pages (keep them out of search indexes; short cache).
const PUBLIC_DOC = "  X-Robots-Tag: noindex\n  Cache-Control: public, max-age=3600\n  Access-Control-Allow-Origin: *\n  Access-Control-Expose-Headers: ETag\n";
writeFileSync(`${outDir}/_headers`, `/_probe/*\n  X-Robots-Tag: noindex\n  Cache-Control: public, max-age=300\n` +
  `/*/server-card\n  Content-Type: application/mcp-server-card+json\n${PUBLIC_DOC}` +
  `/*/ai-catalog.json\n  Content-Type: application/ai-catalog+json\n${PUBLIC_DOC}`);
writeFileSync(`${outDir}/privacy/index.html`, render("privacy.md", "Privacy Policy"));
writeFileSync(`${outDir}/terms/index.html`, render("terms.md", "Terms of Service"));
mkdirSync(`${outDir}/dpa`, { recursive: true });
writeFileSync(`${outDir}/dpa/index.html`, render("dpa.md", "Data Processing Agreement"));
mkdirSync(`${outDir}/outreach-privacy`, { recursive: true });
writeFileSync(`${outDir}/outreach-privacy/index.html`, render("outreach-privacy.md", "Privacy Notice for Business Contacts"));
// Pre-launch pages (prelaunch/<slug>.md): a vendor app review can need a product page before launch. The real product
// page replaces it as soon as <slug> is in the manifest. Not listed in the sitemap.
for (const f of readdirSync(new URL("prelaunch/", ROOT))) {
  const slug = f.replace(/\.md$/, "");
  if (!/^[a-z0-9-]+\.md$/.test(f) || manifest.servers.some((s) => s.slug === slug)) continue;
  const md = readFileSync(new URL(`prelaunch/${f}`, ROOT), "utf8");
  const title = (md.match(/^# (.+)$/m) || [, slug])[1];
  mkdirSync(`${outDir}/${slug}`, { recursive: true });
  writeFileSync(`${outDir}/${slug}/index.html`, SHELL(esc(title), mdToHtml(md)));
}
// Review demo videos (prelaunch/<slug>.mp4 → /<slug>/demo.mp4); kept after launch so links sent to a vendor still work.
for (const f of readdirSync(new URL("prelaunch/", ROOT))) {
  if (!/^[a-z0-9-]+\.mp4$/.test(f)) continue;
  const slug = f.replace(/\.mp4$/, "");
  mkdirSync(`${outDir}/${slug}`, { recursive: true });
  copyFileSync(new URL(`prelaunch/${f}`, ROOT), `${outDir}/${slug}/demo.mp4`);
}
mkdirSync(`${outDir}${SERVICES_PATH}`, { recursive: true });
writeFileSync(`${outDir}${SERVICES_PATH}index.html`, servicesPage());
mkdirSync(`${outDir}${PRICING_PATH}`, { recursive: true });
writeFileSync(`${outDir}${PRICING_PATH}index.html`, pricingPage());
// ---- /docs/: how to connect, sign in, plans, tools, troubleshooting. One Markdown source for the page and for
// /llms-full.txt (AI agents guess docs.usefulapi.io/llms.txt; the zone redirects that host here). Facts come from the
// manifest and prices.json; MAX_RESULT_TEXT mirrors the runtime's MAX_RESULT_CHARS (fleet packages/runtime/src/core.ts). ----
const MAX_RESULT_TEXT = "50,000";
const DOCS_PATH = "/docs/";
function docsMarkdown() {
  const { ft, pt, plus } = sharedPlans(manifest.servers);
  const max = maxPlan();
  const ex = manifest.servers.find((s) => s.slug === "pipedrive") || manifest.servers[0];
  const meta = (suffix) => (ex.tools || []).find((t) => t.type === "meta" && t.name.endsWith(suffix))?.name;
  const up = meta("_upgrade"), cancel = meta("_cancel_subscription"), usage = meta("_usage_status"), feature = meta("_request_feature");
  if (!up || !cancel || !usage) throw new Error(`/docs/ example server ${ex.slug} lacks an _upgrade, _cancel_subscription or _usage_status tool`);
  const name = connectorName(ex), url = ex.endpoint;
  const plans = [ft, pt, plus, max].filter(Boolean).map((p) => `- **${p.plan}:** ${cents(p.monthly) ? `${priceText(p)}, ` : ""}${limitText(p)}.`).join("\n");
  return `# UsefulAPI docs

UsefulAPI hosts ${manifest.servers.length.toLocaleString("en-US")} remote MCP servers. Each server connects AI assistants (Claude, ChatGPT, Codex, Gemini, Grok Build (Cursor) and other MCP clients) to one business app. UsefulAPI is an independent service: it is not affiliated with or endorsed by the app vendors.

## Quick start

- **1. Find your server.** Search the [integrations](/servers/). Each server has its own URL, for example \`${url}\` for ${ex.name}.
- **2. Add the URL to your AI client.** The steps for each client are below.
- **3. Sign in.** The client opens a UsefulAPI sign-in page. Depending on the app, you enter an API key or a username and password, or you sign in with your account at the app. Some apps also need the client ID and secret of your own app at the vendor. A few public-data servers ask only for your email address and a code that we send to it. The server page tells you what you need.
- **4. Ask.** For example: “${(ex.examples || [`List my ${ex.name} records`])[0]}”

## Connect a client

The server URL is \`https://<server>.usefulapi.io/mcp\`. The examples use ${ex.name}.

- **Claude (claude.ai, Desktop):** open Customize → Connectors → + Add → Add custom connector. Enter the name ${name} and the URL \`${url}\`, then connect and sign in. Turn the connector on in a chat. Each server page also has an Add to Claude button.
- **Claude Code:** run \`claude mcp add --transport http ${ex.slug} ${url}\`, then run \`/mcp\` to sign in.
- **ChatGPT (chatgpt.com):** open Plugins → + → Add custom MCP server. Enter the name and the URL, choose OAuth, confirm the warning and create it. Sign in, install it in Plugins, then choose it in a chat.
- **Codex:** run \`codex mcp add ${ex.slug} --url ${url}\`, then \`codex mcp login ${ex.slug}\`.
- **Perplexity (Pro, Max, Enterprise):** open Plugins → Add custom → Add MCP connector → Remote. Enter the name and the URL. Under Advanced, choose OAuth and Streamable HTTP. Accept the risk checkbox, click Add, then select the card to sign in. On Enterprise, an admin first adds and turns on the connector under Organization settings → Connectors.
- **Gemini (gemini.google.com):** open Settings → [Connected Apps](${GEMINI_APPS}). Under Custom apps, paste the URL (or click Add a custom app), click Next and sign in. This needs a personal Google Account in the US, age 18 or over, Gemini in English and History on. Gemini Enterprise and Team: an admin adds a custom MCP server with OAuth; each server page has the admin steps.
- **Grok Build (formerly Cursor), VS Code and other MCP clients:** add the URL as a remote MCP server (Streamable HTTP). The client starts the OAuth sign-in.

Each server page has the full steps for its server, with the details for the Mac apps and for workspace admins.

## Sign-in and access

- **Your credentials.** Your API key goes to the server, not to the AI client. If you sign in at the app, you enter your password at the app, and the server gets only the access that the app gives. We keep the credentials encrypted. We use them to make your requests, and we identify your account from them for usage and billing. The [Privacy Policy](/privacy/) gives the details.
- **Paste only the key.** Copy the whole key and nothing else: no spaces, line breaks, labels or table text before or after it. If the sign-in page says that the app rejected the key, copy it again from the app.
- **Full access or Read only.** If a server has tools that change data, the sign-in page lets you choose Read only. A Read only connection does not show or run the tools that change data in the app. The usage, upgrade and cancel tools still work.
- **Disconnect.** Remove the connector in your AI client. To end the access on the app side too: if you signed in with a key, delete or rotate the key in the app; if you signed in at the app, remove the app access in your account there. The app decides how soon the old access stops.

## Plans and limits

Every server has the same plans. Each plan covers one server.

${plans}

- **Limits** count tool calls in each calendar month (UTC). At the limit, the server's tools stop until the next month or until you change to a higher plan. The usage, upgrade, cancel and feature-request tools still work, and so does a stop tool for automatic actions where a server has one.
- **7-day Pro trial.** When you use all free calls on a server, the server can offer Pro free for 7 days, once per account on each server, if that account had no subscription or trial on it before. Stripe asks for a card. If you do not cancel, the trial continues as monthly Pro. A change to ${max ? "Pro+ or Team" : "Pro+"} during the trial ends the trial and charges the full price of the new plan at once.
- **Connections.** A connection is one AI app signed in with the same account and used in the last 30 days. Free ${CONNECTIONS.Free}, Pro ${CONNECTIONS.Pro}, Pro+ ${CONNECTIONS["Pro+"]}, Team ${CONNECTIONS.Team}; ${extraText()} (Team only, billed on the Team subscription). A notice only until 31 December 2026; then a new sign-in over the limit of a paid plan is refused (subscriptions from before 19 December 2026, 12:00 UTC: from 1 February 2027). Existing connections keep working.
- **Subscribe, check usage, cancel.** Ask your AI assistant. Each server has these tools, for example \`${up}\`, \`${usage}\` and \`${cancel}\`.
- The full rules are on the [pricing page](${PRICING_PATH}) and in the [Terms](/terms/).

## Tools and results

- **Tool names** usually start with a prefix for the server, for example \`${ex.tools.find((t) => t.type !== "meta")?.name || up}\`.
- **Large results.** A tool result usually has at most ${MAX_RESULT_TEXT} characters (a few servers allow more). If a JSON result is longer, the server first removes extra spaces. If it is still too long, the server shortens it and says so. Many list tools then give the exact next call (an offset or a page).
- **Reports and risky actions.** Some servers have report tools and tools that change many records at once. The [pricing page](${PRICING_PATH}#risky-actions) tells which plans run them.
${feature ? `- **Missing a tool?** Ask your AI assistant to send a feature request with the server's request tool, for example \`${feature}\`.\n` : ""}
## Troubleshooting

- **The app rejects the key.** Copy the key again from the app. Paste only the key. Check that the key has the permissions that the tool needs.
- **A tool says that the app's rate limit is reached.** The app limits how many requests an account can make. Wait the time that the message gives, then try again.
- **The monthly limit is reached.** Run the usage tool. Then wait for the next month (UTC), or change to a higher plan.
- **The AI client shows old tools.** Disconnect and connect the server again. Some clients keep the tool list from the first connection.
- **The sign-in page expired.** Go back to your AI client and start the connection again.

## For AI agents and developers

- [/llms.txt](/llms.txt): all servers with their URLs, in Markdown.
- \`/<server>/llms.txt\`: one server: its tools, sign-in, plans and FAQ. Example: [/${ex.slug}/llms.txt](/${ex.slug}/llms.txt).
- [/llms-full.txt](/llms-full.txt): these docs and the full server list in one file.
- [/manifest.json](/manifest.json): all servers as JSON.
- [/.well-known/ai-catalog.json](/.well-known/ai-catalog.json): the AI catalog. Each server also has a server card at \`https://<server>.usefulapi.io/mcp/server-card\`.
- MCP registry: the servers are listed under the namespace \`io.usefulapi\`.

## Support

- Email [support@usefulapi.io](mailto:support@usefulapi.io). On a paid plan, write from the address that you paid with.
- [Custom integrations](${SERVICES_PATH}): new servers, extra tools and private deployments.
- [Privacy Policy](/privacy/), [Terms of Service](/terms/), [Data Processing Agreement](/dpa/).
`;
}
const DOCS_MD = docsMarkdown();
mkdirSync(`${outDir}${DOCS_PATH}`, { recursive: true });
writeFileSync(`${outDir}${DOCS_PATH}index.html`, SHELL("Docs", mdToHtml(DOCS_MD)).replace("</head>", () =>
  headMeta({ title: "UsefulAPI docs", desc: `How to connect UsefulAPI's ${manifest.servers.length.toLocaleString("en-US")} MCP servers to Claude, ChatGPT, Codex, Gemini and Grok Build (Cursor): sign-in, plans, tools and troubleshooting.`, url: `${SITE}${DOCS_PATH}` }) +
  `\n<link rel="alternate" type="text/markdown" href="${SITE}/llms-full.txt" title="UsefulAPI docs (Markdown)">\n</head>`));
for (const s of manifest.servers) {
  mkdirSync(`${outDir}/${s.slug}`, { recursive: true });
  writeFileSync(`${outDir}/${s.slug}/index.html`, productPage(s));
}
for (const g of groupsPresent) {
  mkdirSync(`${outDir}${categoryPath(g)}`, { recursive: true });
  writeFileSync(`${outDir}${categoryPath(g)}index.html`, categoryPage(g));
}
if (POSTS.length) {
  for (const lang of BLOG_LANGS) {
    mkdirSync(`${outDir}${blogIndexPath(lang)}`, { recursive: true });
    writeFileSync(`${outDir}${blogIndexPath(lang)}index.html`, blogIndexPage(lang));
  }
  for (const p of POSTS) {
    mkdirSync(`${outDir}${postPath(p)}`, { recursive: true });
    writeFileSync(`${outDir}${postPath(p)}index.html`, postPage(p));
  }
}
// A top-level 404.html makes Cloudflare Pages return a real 404 for unknown paths instead of its
// SPA fallback (serving index.html with 200 for every URL = soft-404s / duplicate content).
writeFileSync(`${outDir}/404.html`, SHELL("Page not found", `<div class="notfound"><h1>Page not found</h1>
<p>That page does not exist. Search for the tool you need, or pick a category.</p>
<form class="search-form" action="/servers/" method="get" role="search">${searchField(manifest.servers.length)}</form>
<h2>Categories</h2>
${categoryPills(groups)}</div>`).replace("<head>", '<head><meta name="robots" content="noindex">'));

// ---- sitemap.xml + robots.txt (real files — Cloudflare Pages otherwise serves index.html
// for a missing /sitemap.xml or /robots.txt, so without these search engines get no page list). ----
// <lastmod>: a product page = the date its own data last changed (portal/lastmod.json via lastmod.mjs; data changed
// after the last codegen run = the built commit's time) or its newest blog post; a list page = its newest member; a post = its
// date. Pages without a data source (services, pricing, privacy, terms) have no <lastmod>. Search engines and IndexNow use it.
const base = SITE;
// The build (/_build.json below): the commit and its committer time. Pages sets CF_PAGES_COMMIT_SHA; local builds ask git.
const gitOut = (...a) => { try { return execFileSync("git", a, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; } };
const builtFrom = process.env.CF_PAGES_COMMIT_SHA || gitOut("rev-parse", "HEAD") || null;
const builtTime = builtFrom ? Number(gitOut("log", "-1", "--format=%ct", builtFrom)) || null : null;
const LASTMOD = readLastmod(ROOT), BUILD_TIME = w3cTime(builtTime ? builtTime * 1000 : Date.now());
// Mixed precision sorts correctly: "2026-11-19" < "2026-11-19T10:00:00Z" < "2026-11-20".
const maxDate = (dates) => dates.filter(Boolean).sort().at(-1);
const productDate = (s) => maxDate([LASTMOD[s.slug]?.hash === pageHash(s, ROOT) ? LASTMOD[s.slug].date : BUILD_TIME, ...postsFor(s).map((p) => p.date)]);
const productDates = new Map(manifest.servers.map((s) => [s.slug, productDate(s)]));
const allDate = maxDate([...productDates.values()]);
const urls = [[`${base}/`, allDate], ...Array.from({ length: directoryPageCount }, (_, i) => [`${base}${staticPagePath(i + 1)}`, allDate]),
  [`${base}${SERVICES_PATH}`], [`${base}${PRICING_PATH}`], [`${base}${DOCS_PATH}`], [`${base}/privacy/`], [`${base}/terms/`], [`${base}/dpa/`], [`${base}/outreach-privacy/`],
  ...groupsPresent.map((g) => [`${base}${categoryPath(g)}`, maxDate(manifest.servers.filter((x) => groupOf(x) === g).map((x) => productDates.get(x.slug)))]),
  ...manifest.servers.map((s) => [`${base}${pagePath(s)}`, productDates.get(s.slug)]),
  ...(POSTS.length ? [...BLOG_LANGS.map(lang => [`${base}${blogIndexPath(lang)}`, maxDate(POSTS.filter((p) => p.lang === lang).map((p) => p.date))]), ...POSTS.map((p) => [`${base}${postPath(p)}`, p.date])] : [])];
writeFileSync(`${outDir}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(([u, d]) => `  <url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`).join("\n") + `\n</urlset>\n`);
writeFileSync(`${outDir}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);

// llms.txt (llmstxt.org): the catalog in plain Markdown for AI answer engines, which are how most users
// find a server. One line per server: the page, what it does, and the URL to add to an MCP client.
const ft0 = freeTier(manifest.servers[0]), pt0 = proTier(manifest.servers[0]), plus0 = plusTier(manifest.servers[0]), max0 = maxTier(manifest.servers[0]);
writeFileSync(`${outDir}/llms.txt`,
  `# usefulapi.io\n\n` +
  `> ${manifest.servers.length} hosted MCP servers that connect AI assistants (Claude, ChatGPT, Codex, Gemini, Grok Build (Cursor) and other MCP clients) to business APIs. ` +
  `Each server is a remote MCP endpoint with an OAuth login: add its URL to the client as a custom connector, then sign in ` +
  `with your vendor account or API key (a few public-data servers ask only for an email code). ` +
  (ft0 && pt0 ? `Free: ${ft0.limit}. Pro: ${priceText(pt0)}, ${limitText(pt0)}. ` +
    (plus0 ? `Pro+: ${priceText(plus0)}, ${limitText(plus0)}. ` : "") +
    (max0 ? `Team: ${priceText(max0)}, ${limitText(max0)}, up to ${CONNECTIONS.Team} connections; ${extraText()}. ` : "") +
    `Paid plans are per server; each server's page states its billing unit (for example per user or per account). All plans: ${base}${PRICING_PATH}` : "") + `\n\n` +
  groupsPresent.map((g) => `## ${g}\n\n` + manifest.servers.filter((x) => groupOf(x) === g).sort((x, y) => x.name.localeCompare(y.name))
    .map((x) => `- [${x.name} MCP server](${base}${pagePath(x)}): ${x.description.replace(/^MCP server for [^—]+— */, "").replace(/^./, (c) => c.toUpperCase())} Server URL: ${x.endpoint}`).join("\n")).join("\n\n") +
  (POSTS.length ? `\n\n## Blog\n\n` + POSTS.map((p) => `- [${p.title}](${base}${postPath(p)}): ${p.description}`).join("\n") : "") +
  `\n\n## Custom work\n\n- [Custom integrations and MCP servers](${base}${SERVICES_PATH}): we build new MCP servers, extra tools for an existing server, integrations and connectors between business systems (also without AI), AI assistant setups and private deployments. Contact: support@usefulapi.io, subject "Custom work".` +
  `\n\n## Optional\n\n- [Docs: connect, sign in, plans, troubleshooting](${base}${DOCS_PATH})\n- [Terms of Service](${base}/terms/)\n- [Privacy Policy](${base}/privacy/)\n`);
// /llms-full.txt: the docs, then the whole catalog (llms.txt), in one Markdown file for agents.
writeFileSync(`${outDir}/llms-full.txt`, DOCS_MD.trim().replace(/\]\(\//g, `](${base}/`) + "\n\n---\n\n" + readFileSync(`${outDir}/llms.txt`, "utf8"));

// Per-server llms.txt at /<slug>/llms.txt: the same facts as the product page (one source: the manifest and the
// page's own FAQ), as plain Markdown for agents. A zone redirect sends <slug>.usefulapi.io/llms.txt here.
// Literal text from the manifest (tool titles and descriptions, examples): escape what Markdown would act on, so
// vendor syntax such as <a href="..."> or [Name](/path) stays text and cannot become a link or tag.
// Split Markdown into prose and code spans (CommonMark: a run of N backticks opens a span that the next run of exactly
// N backticks on the same line closes; an unmatched run and a backslash-escaped backtick are prose). Returns [prose, code, prose, ...].
function codeSpans(text) {
  const parts = [];
  let prose = "", i = 0;
  while (i < text.length) {
    if (text[i] === "\\" && i + 1 < text.length) { prose += text.slice(i, i + 2); i += 2; continue; }
    if (text[i] !== "`") { prose += text[i++]; continue; }
    let n = 0;
    while (text[i + n] === "`") n++;
    let j = i + n, close = -1;
    // A span never crosses a line break: it then cannot reach into another block (safe; a rare multi-line span
    // shows its escapes as text).
    while (j < text.length && text[j] !== "\n") {
      if (text[j] !== "`") { j++; continue; }
      let m = 0;
      while (text[j + m] === "`") m++;
      if (m === n) { close = j; break; }
      j += m;
    }
    if (close < 0) { prose += text.slice(i, i + n); i += n; continue; }
    parts.push(prose, text.slice(i, close + n));
    prose = ""; i = close + n;
  }
  parts.push(prose);
  return parts;
}
// Escape Markdown-active characters in prose only; code spans stay literal (they cannot become a link or tag).
// keepEscapes (hints are Markdown already): a character with an odd run of backslashes before it is escaped already.
const oddBackslashes = (s, at) => { let n = 0; while (at - 1 - n >= 0 && s[at - 1 - n] === "\\") n++; return n % 2 === 1; };
const mdEscapeProse = (t, chars, keepEscapes = false) => codeSpans(String(t).replace(/\r\n?/g, "\n")).map((part, i) =>
  (i % 2 ? part : part.replace(chars, (c, at, whole) => (keepEscapes && oddBackslashes(whole, at) ? c : `\\${c}`)))).join("");
const mdText = (t) => mdEscapeProse(t, /[\\`*_\[\]<>]/g);
// The product page's own HTML (FAQ, sign-in text) → Markdown: our <a>, <code>, <b> become Markdown; any other tag is
// dropped; entity-escaped manifest text stays escaped (\<), never active HTML.
const mdFromHtml = (html, pageUrl) => String(html)
  .replace(/<a href="([^"]*)"[^>]*>(.*?)<\/a>/g, (_, href, text) => {
    const h = href.replace(/&amp;/g, "&");
    return `[${text}](${h.startsWith("#") ? pageUrl + h : h.startsWith("/") ? base + h : h})`;
  })
  .replace(/<code>(.*?)<\/code>/g, "`$1`").replace(/<(?:b|strong)>(.*?)<\/(?:b|strong)>/g, "**$1**")
  .replace(/<[^>]+>/g, "")
  .replace(/&lt;/g, "\\<").replace(/&gt;/g, "\\>").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
function serverLlms(s) {
  const pageUrl = `${base}${pagePath(s)}`;
  const plainDesc = (d) => String(d || "").replace(ROUTE_SENTENCE, "$1").replace(ROUTE_PAREN, "$1").trim();
  const what = s.description.replace(/^MCP server for [^—]+— */, "").replace(/^./, (c) => c.toUpperCase());
  const groups = [["read", "Read only"], ["write", "Changes data"], ["meta", "Your UsefulAPI plan"]];
  const tools = s.tools || [];
  const toolLines = (list) => list.map((t) => {
    const d = plainDesc(t.description).replace(/\s+/g, " ");
    return `- \`${t.name}\`: ${mdText(t.title)}${d && d !== t.title ? `. ${mdText(d)}` : ""}`;
  }).join("\n");
  const other = tools.filter((t) => !groups.some(([k]) => k === t.type));
  const links = `## Links\n\n- [${s.name} MCP server page](${pageUrl})\n- [All servers](${base}/llms.txt)\n- [Terms of Service](${base}/terms/)\n- [Privacy Policy](${base}/privacy/)\n- Support: support@usefulapi.io\n`;
  // A server that is not live gets no connection steps, the same as its product page.
  if (s.status !== "live") return `# ${s.name} MCP server\n\n> ${mdText(what)} A hosted remote MCP server by usefulapi.io, an independent service (not affiliated with or endorsed by ${s.name}).\n\n` +
    `This server is not live yet. Check back later: ${pageUrl}\n\n` + links;
  const pricing = planRows(s).map((p) => `- ${p.plan}: ${priceText(p)}${p.scope ? ` ${p.scope}` : ""}, ${limitText(p)}${connectionsText(p) ? `, ${connectionsText(p)}` : ""}`).join("\n");
  return `# ${s.name} MCP server\n\n` +
    `> ${mdText(what)} A hosted remote MCP server by usefulapi.io, an independent service (not affiliated with or endorsed by ${s.name}).\n\n` +
    `- Server URL: ${s.endpoint}\n- Transport: Streamable HTTP, OAuth sign-in\n- Status: ${s.status === "live" ? "live" : "launching soon"}\n- Page: ${pageUrl}\n\n` +
    `## Connect ${s.name} to Claude, ChatGPT and other clients\n\n` +
    `- Claude (claude.ai, Desktop): Customize → Connectors → Add custom connector, name ${connectorName(s)}, URL ${s.endpoint}. Prefilled dialog: ${claudeAddLink(s)}\n` +
    `- Claude Code: \`claude mcp add --transport http ${s.slug} ${s.endpoint}\`, then run \`/mcp\` to log in. ` +
    `As a plugin: \`claude plugin marketplace add ${base}/claude/marketplace.json\`, then \`claude plugin install ${s.slug}@usefulapi\`. ` +
    `As a claude.ai connector (Claude Code 2.1.335 or later, signed in with a claude.ai Pro, Max or Ultra plan): \`claude mcp add --web ${shellQuote(connectorName(s))} ${s.endpoint}\` opens claude.ai with the form filled in; add and connect it there.\n` +
    `- Codex: \`codex mcp add ${s.slug} --url ${s.endpoint}\`, then \`codex mcp login ${s.slug}\`.\n` +
    `- ChatGPT (chatgpt.com): Plugins → + → Add custom MCP server, name ${connectorName(s)}, URL ${s.endpoint}, authentication OAuth.\n` +
    `- Perplexity (Pro, Max, Enterprise): Plugins → Add custom → Add MCP connector → Remote, name ${connectorName(s)}, URL ${s.endpoint}, Advanced: OAuth, Streamable HTTP.\n` +
    `- Gemini (gemini.google.com; personal Google Account in the US, 18 or over, English, History on): Settings → Connected Apps (${GEMINI_APPS}) → Custom apps → paste the URL ${s.endpoint} (or Add a custom app) → Next, then sign in.\n` +
    `- Grok Build (formerly Cursor), VS Code and other MCP clients: add the URL as a remote MCP server.\n\n` +
    `${mdFromHtml(noHeaderText(s), pageUrl)}\n\n` +
    ([s.login?.appHint, s.keyHelp, s.login?.hint, s.login?.notice].some(Boolean) ? `## Before you connect\n\n${[s.login?.appHint, s.keyHelp, s.login?.hint, s.login?.notice].filter(Boolean).map((h) => mdEscapeProse(decodeHint(h).trim(), /[<>`]/g, true)).join("\n\n")}\n\n` : "") +
    ((s.examples || []).length ? `## Example requests\n\n${s.examples.map((e) => `- ${mdText(e)}`).join("\n")}\n\n` : "") +
    (pricing ? `## Pricing\n\n${pricing}\n\nEach paid plan covers this ${s.name} server only.\n\n` : "") +
    (tools.length ? `## Tools (${tools.length})\n\n` + [...groups.map(([k, label]) => [label, tools.filter((t) => t.type === k)]), ["Other tools", other]]
      .filter(([, list]) => list.length).map(([label, list]) => `### ${label} (${list.length})\n\n${toolLines(list)}`).join("\n\n") + "\n\n" : "") +
    `## FAQ\n\n${faqFor(s).map((f) => `### ${mdFromHtml(f.q, pageUrl)}\n\n${mdFromHtml(f.a, pageUrl)}`).join("\n\n")}\n\n` + links;
}
for (const s of manifest.servers) writeFileSync(`${outDir}${pagePath(s)}llms.txt`, serverLlms(s));
// claude/marketplace.json: a Claude Code plugin marketplace by URL (`/plugin marketplace add https://usefulapi.io/claude/marketplace.json`).
// One entry per live server. No entry has its own plugin.json, so the entry is the manifest and carries the server URL
// in mcpServers; every entry fetches the same tiny README-only zip (portal/claude/usefulapi-plugin.zip). Only data that is
// already public (manifest.json) goes in. Skills come from the server itself after sign-in, not from this file.
{
  mkdirSync(`${outDir}/claude`, { recursive: true });
  const zip = readFileSync(new URL("portal/claude/usefulapi-plugin.zip", import.meta.url));
  copyFileSync(new URL("portal/claude/usefulapi-plugin.zip", import.meta.url), `${outDir}/claude/usefulapi-plugin.zip`);
  const sha256 = createHash("sha256").update(zip).digest("hex");
  const plugins = manifest.servers.filter((s) => s.status === "live").map((s) => ({
    name: s.slug,
    displayName: s.name,
    description: `${s.name}: ${s.description}`,
    version: s.version,
    category: s.category,
    homepage: `${base}${pagePath(s)}`,
    author: { name: "UsefulAPI", url: base },
    source: { source: "archive", url: `${base}/claude/usefulapi-plugin.zip`, sha256 },
    mcpServers: { [s.slug]: { type: "http", url: s.endpoint } },
  }));
  writeFileSync(`${outDir}/claude/marketplace.json`, JSON.stringify({
    name: "usefulapi",
    description: "Hosted MCP servers for business apps by usefulapi.io. Each plugin adds one server; sign in with /mcp.",
    owner: { name: "UsefulAPI", url: base, email: "support@usefulapi.io" },
    plugins,
  }, null, 1) + "\n");
}
// <slug>/server-card and <slug>/ai-catalog.json: the static copies of the Worker's v1 server card and AI Catalog
// (portal/_cards, written by codegen.mjs). A zone redirect rule sends <slug>.usefulapi.io/mcp/server-card and
// /.well-known/ai-catalog.json here, so no Worker runs; _headers below sets their media types and CORS.
// /.well-known/ai-catalog.json: the site-wide AI Catalog = every server's own catalog entries, in manifest order
// (the same bytes the Workers serve, so a server is described once). _headers' /*/ai-catalog.json rule covers it.
const siteCatalog = { specVersion: "1.0", entries: [] };
for (const s of manifest.servers) {
  const { card, catalog } = JSON.parse(readFileSync(new URL(`portal/_cards/${s.slug}.json`, ROOT), "utf8"));
  writeFileSync(`${outDir}${pagePath(s)}server-card`, card);
  writeFileSync(`${outDir}${pagePath(s)}ai-catalog.json`, catalog);
  const own = JSON.parse(catalog);
  if (own.specVersion !== siteCatalog.specVersion) throw new Error(`${s.slug}: AI Catalog specVersion ${own.specVersion}, site catalog ${siteCatalog.specVersion}`);
  siteCatalog.entries.push(...own.entries);
}
mkdirSync(`${outDir}/.well-known`, { recursive: true });
writeFileSync(`${outDir}/.well-known/ai-catalog.json`, JSON.stringify(siteCatalog));

// robots.txt for the *worker* subdomains (<slug>.usefulapi.io). Those are machine MCP
// endpoints with nothing to index — the indexable surface is this portal's /<slug>/ page.
// A Cloudflare Single Redirect maps <slug>.usefulapi.io/robots.txt here, because the worker
// subdomains have no static-file surface of their own. Crawlers follow robots.txt redirects
// and apply the final body to the requesting host.
writeFileSync(`${outDir}/mcp-robots.txt`,
  `# Applies to the <slug>.usefulapi.io MCP server subdomains (via redirect).\n` +
  `# These hosts are JSON-RPC API endpoints; the human-readable pages live on ${base}.\n` +
  `User-agent: *\nDisallow: /\n\nSitemap: ${base}/sitemap.xml\n`);

// Visit source tag. Most visitors arrive from AI apps that send no Referer, and the Free zone plan
// does not log query strings, so a landing page asks for /_src/<source><path> once: the zone's request
// log then records utm_source (or the referring host, or "none") and the landing page.
// _redirects answers that path with a tiny static file.
const SOURCE_TAG = `<script>(function(){try{var r="";try{r=new URL(document.referrer).hostname}catch(e){}` +
  `if(/(^|\\.)usefulapi\\.io$/.test(r))return;var q=new URLSearchParams(location.search);` +
  `var s=(q.get("utm_source")||q.get("ref")||r||"none").toLowerCase().replace(/[^a-z0-9.-]/g,"").replace(/^\\.+/,"").slice(0,60)||"none";` +
  `fetch("/_src/"+s+location.pathname,{keepalive:true,credentials:"omit"}).catch(function(){})}catch(e){}})()</script>`;
const htmlFiles = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? htmlFiles(`${dir}/${e.name}`) : e.name.endsWith(".html") ? [`${dir}/${e.name}`] : []);
for (const f of htmlFiles(outDir)) {
  if (f === `${outDir}/404.html`) continue;
  const html = readFileSync(f, "utf8");
  if (!html.includes("</head>")) throw new Error(`${f}: no </head> for the source tag`);
  writeFileSync(f, html.replace("</head>", () => `${SOURCE_TAG}</head>`));
}
writeFileSync(`${outDir}/_src.txt`, "ok\n");
writeFileSync(`${outDir}/_redirects`, `/_src/* /_src.txt 200\n` +
  // Guessed docs paths (AI agents, people): the docs page.
  ["/api", "/help", "/documentation"].map((p) => `${p} ${DOCS_PATH} 301\n${p}/ ${DOCS_PATH} 301\n`).join("") +
  Object.entries(GROUP_RENAMES).map(([from, to]) => `${categoryPath(from)} ${categoryPath(to)} 301\n${categoryPath(from).slice(0, -1)} ${categoryPath(to)} 301\n`).join("") + POSTS.flatMap(p => p.aliases.flatMap(alias => [`${alias} ${postPath(p)} 301`, `${alias.slice(0, -1)} ${postPath(p)} 301`])).join("\n") + "\n");
// /_build.json: the commit this site was built from. indexnow.mjs --after-push waits for it before it tells search
// engines about changed pages, so they never fetch the old page. `time` = the commit's committer time (Unix seconds),
// so a waiter can tell that a later commit is live without git.
writeFileSync(`${outDir}/_build.json`, JSON.stringify({ commit: builtFrom, time: builtTime }) + "\n");
writeFileSync(`${outDir}/_headers`, readFileSync(`${outDir}/_headers`, "utf8") +
  `/_src/*\n  X-Robots-Tag: noindex\n  Cache-Control: no-store\n/_src.txt\n  X-Robots-Tag: noindex\n` +
  `/_build.json\n  X-Robots-Tag: noindex\n  Cache-Control: no-store\n`);

console.log(`built portal → ${outDir}/ (index.html, privacy/, terms/, ${POSTS.length} blog post(s), robots.txt, mcp-robots.txt, llms.txt (+ one per server), sitemap.xml [${urls.length} urls], ${manifest.servers.length} product page(s): ${manifest.servers.map((s) => s.slug).join(", ")})`);
