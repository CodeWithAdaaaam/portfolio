import { useEffect } from "react";

const SITE_URL = "https://ae-agency.vercel.app";

// Reliable per-route <head> updates (title / description / canonical / OG /
// Twitter). Imperative on purpose — avoids react-helmet's StrictMode issues.
// The static tags in index.html remain the site-wide default (and cover non-JS
// social scrapers); these override them per route once the app runs.
function upsert(selector, attr, value, create) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export default function SEO({ title, description, path = "/", noindex = false }) {
  useEffect(() => {
    const url = SITE_URL + path;
    document.title = title;
    upsert('meta[name="robots"]', "content", noindex ? "noindex, follow" : "index, follow", {
      tag: "meta",
      attrs: { name: "robots" },
    });
    upsert('meta[name="description"]', "content", description, {
      tag: "meta",
      attrs: { name: "description" },
    });
    upsert('link[rel="canonical"]', "href", url, {
      tag: "link",
      attrs: { rel: "canonical" },
    });
    upsert('meta[property="og:title"]', "content", title, {
      tag: "meta",
      attrs: { property: "og:title" },
    });
    upsert('meta[property="og:description"]', "content", description, {
      tag: "meta",
      attrs: { property: "og:description" },
    });
    upsert('meta[property="og:url"]', "content", url, {
      tag: "meta",
      attrs: { property: "og:url" },
    });
    upsert('meta[name="twitter:title"]', "content", title, {
      tag: "meta",
      attrs: { name: "twitter:title" },
    });
    upsert('meta[name="twitter:description"]', "content", description, {
      tag: "meta",
      attrs: { name: "twitter:description" },
    });
  }, [title, description, path]);

  return null;
}
