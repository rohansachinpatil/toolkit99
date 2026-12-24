import { siteOrigin } from "./origin.mjs";
import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { build } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { pages, categoryPages, notFound } from "./pages.js";
const origin = new URL(
  siteOrigin,
).origin;
if (!origin.startsWith("https://"))
  throw Error("Use an HTTPS canonical origin");
const publisher = process.env.ADSENSE_PUBLISHER_ID || "",
  verification = process.env.SEARCH_CONSOLE_VERIFICATION || "";
if (publisher && !/^ca-pub-\d{16}$/.test(publisher))
  throw Error("Invalid AdSense publisher ID");
if (verification && !/^[a-zA-Z0-9_-]+$/.test(verification))
  throw Error("Invalid verification value");
// Keep the www URL-prefix verification tag published for Google's ongoing checks.
// Preserve any additional verification supplied by the hosting environment.
const homepageVerifications = new Set();
if (origin === "https://www.toolkit99.online")
  homepageVerifications.add("8BDvsmnCSzshOMwC425bnmzAAQHueE0ou_tjtMwVKxM");
if (verification) homepageVerifications.add(verification);
await build({
  logLevel: "error",
  build: {
    ssr: "main.jsx",
    rollupOptions: {
      output: {
        entryFileNames: "[name].mjs",
        chunkFileNames: "chunks/[name]-[hash].mjs",
      },
    },
    outDir: "node_modules/.cache/toolkit-render",
    minify: false,
  },
});
const { App } = await import("./node_modules/.cache/toolkit-render/main.mjs");
const shell = read("dist/client/index.html", "utf8")
  .replace(/<title>[\s\S]*?<\/title>/, "")
  .replace(/<meta\s+name="description"[^>]*>/, "");
const escape = (str) =>
  str
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const routes = {};
for (const page of [...pages, notFound]) {
  const url = origin + page.path;
  const schema = [
    {
      "@type":
        page.id === "how-to-reduce-pdf-size" || page.id.startsWith("blog/")
          ? "Article"
          : page.t
            ? "WebApplication"
            : page.g != null
              ? "CollectionPage"
              : page.id
                ? "WebPage"
                : "WebSite",
      name: page.t ? page.heading : page.id ? page.heading : "toolkit99",
      url,
      description: page.description,
      inLanguage: "en",
      ...(page.id === "how-to-reduce-pdf-size" || page.id?.startsWith("blog/")
        ? {
            headline: page.heading,
            author: { "@type": "Organization", name: "toolkit99" },
            publisher: { "@type": "Organization", name: "toolkit99" },
          }
        : {}),
      ...(page.t
        ? {
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          }
        : {}),
    },
  ];
  if (page.t) {
    const cat = categoryPages[page.t.g];
    schema.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        ["toolkit99", "/"],
        [cat.heading, cat.path],
        [page.heading, page.path],
      ].map(([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: origin + path,
      })),
    });
  }
  const title = escape(page.title),
    description = escape(page.description);
  let head =
    "<title>" +
    title +
    '</title><meta name="description" content="' +
    description +
    '"><link rel="icon" type="image/svg+xml" href="/icon.svg">';
  if (page === notFound) head += '<meta name="robots" content="noindex">';
  else
    head +=
      '<link rel="canonical" href="' +
      url +
      '"><meta property="og:site_name" content="toolkit99"><meta property="og:type" content="website"><meta property="og:url" content="' +
      url +
      '"><meta property="og:title" content="' +
      title +
      '"><meta property="og:description" content="' +
      description +
      '"><meta property="og:image" content="' +
      origin +
      '/og.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">' +
      '<meta property="og:image:alt" content="toolkit99 — 99+ free PDF, image and everyday tools"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' +
      origin +
      '/og.png"><meta name="twitter:image:alt" content="toolkit99 — 99+ free PDF, image and everyday tools"><meta name="twitter:title" content="' +
      title +
      '"><meta name="twitter:description" content="' +
      description +
      '"><script type="application/ld+json">' +
      JSON.stringify({
        "@context": "https://schema.org",
        "@graph": schema,
      }).replaceAll("<", "\\u003c") +
      "</script>";
  if (publisher && page !== notFound)
    head +=
      '<meta name="google-adsense-account" content="' +
      publisher +
      '"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' +
      publisher +
      '" crossorigin="anonymous"></script>';
  if (page.path === "/") {
    for (const token of homepageVerifications)
      head += '<meta name="google-site-verification" content="' + token + '" />';
  }
  const markup = renderToString(createElement(App, { path: page.path }));
  const html = shell
    .replace("</head>", () => head + "</head>")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + markup + "</div>",
    );
  if (!html.includes("<h1")) throw Error("Missing heading " + page.path);
  if (page === notFound) {
    write("dist/client/404.html", html);
    routes["/404.html"] = html;
    continue;
  }
  mkdirSync("dist/client" + page.path, { recursive: true });
  write("dist/client" + page.path + "index.html", html);
  routes[page.path] = html;
}
routes["/robots.txt"] =
  "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: " +
  origin +
  "/sitemap.xml\n";
routes["/sitemap.xml"] =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  pages
    .map(
      (p) =>
        "<url><loc>" +
        origin +
        p.path +
        "</loc></url>",
    )
    .join("\n") +
  "</urlset>";
if (publisher)
  routes["/ads.txt"] =
    "google.com, " + publisher.slice(3) + ", DIRECT, f08c47fec0942fa0\n";
for (let path of ["/robots.txt", "/sitemap.xml", "/ads.txt"])
  if (routes[path]) write("dist/client" + path, routes[path]);
mkdirSync("dist/server", { recursive: true });
const worker = read("worker.js", "utf8").replace("/* ROUTE_TABLE */ {}", () =>
  JSON.stringify(routes),
);
if (!worker.includes("application/ld+json")) throw Error("Page table missing");
write("dist/server/index.js", worker);
console.log("Rendered " + pages.length + " canonical pages for " + origin);
