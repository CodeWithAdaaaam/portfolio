import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import config from "./src/data/config.js";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Injects a crawlable text snapshot (from the site data) into a <noscript>
// block, so search engines / AI crawlers that don't execute JS still get the
// full content. JS visitors never see it; the React app renders normally.
function seoContentPlugin() {
  return {
    name: "seo-noscript-content",
    transformIndexHtml(html) {
      // Case-study pages carry their own crawlable content.
      if (html.includes('data-page="case-study"')) return html;
      // Prerendered routes: static content in #root (React replaces it on load).
      if (html.includes('data-prerender="myworks"')) {
        const items = config.projects
          .map(
            (p) =>
              `<article><h2>${esc(p.title)}</h2><p>${esc(p.category)}</p><p>${esc(
                p.description
              )}</p><p>${esc(p.technologies)}</p>${
                p.link ? `<p><a href="${esc(p.link)}">${esc(p.link)}</a></p>` : ""
              }${
                p.caseStudy ? `<p><a href="${esc(p.caseStudy)}">Cas client</a></p>` : ""
              }</article>`
          )
          .join("");
        return html.replace(
          "<!--prerender-->",
          `<main><p><a href="/">← AE Agency</a></p><h1>All Works</h1><p>A collection of all our projects and creations</p>${items}</main>`
        );
      }
      if (html.includes('data-prerender="play"')) {
        return html.replace(
          "<!--prerender-->",
          `<main><p><a href="/">← AE Agency</a></p><h1>Play Chess</h1><p>Play a game of chess against a Stockfish engine.</p></main>`
        );
      }
      const skills = [
        ...config.skills.develop.tools,
        ...config.skills.design.tools,
      ]
        .map(esc)
        .join(", ");
      const projects = config.projects
        .map(
          (p) =>
            `<li><a href="${esc(p.link || "#")}"><strong>${esc(
              p.title
            )}</strong></a> — ${esc(p.category)}: ${esc(p.description)}</li>`
        )
        .join("");
      const process = config.process
        .map(
          (e) =>
            `<li><strong>${esc(e.step)}</strong> — ${esc(e.description)}</li>`
        )
        .join("");

      const block = `<noscript><div id="seo-content">
<h1>${esc(config.developer.fullName)} — ${esc(config.developer.title)}</h1>
<p>${esc(config.about.description)}</p>
<h2>Skills</h2>
<p>${skills}</p>
<h2>Projects</h2>
<ul>${projects}</ul>
<h2>How we work</h2>
<ul>${process}</ul>
<h2>Contact</h2>
<p>Email: ${esc(config.contact.email)} · Location: ${esc(config.social.location)}</p>
</div></noscript>`;

      return html.replace("</body>", `${block}\n</body>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), seoContentPlugin()],
  build: {
    sourcemap: true,
    rollupOptions: {
      // Each case study gets its own HTML entry so link previews (WhatsApp,
      // LinkedIn, Facebook) and crawlers see its own title, description and image.
      input: {
        main: resolve(__dirname, "index.html"),
        myworks: resolve(__dirname, "myworks/index.html"),
        play: resolve(__dirname, "play/index.html"),
        casePosture: resolve(__dirname, "cas-client/posture/index.html"),
        caseDeportivo: resolve(__dirname, "cas-client/deportivo/index.html"),
      },
      output: {
        manualChunks: {
          three: ["three"],
          gsap: ["gsap"],
          vendor: ["react", "react-dom", "react-router-dom", "react-fast-marquee"],
        },
      },
    },
  },
});
