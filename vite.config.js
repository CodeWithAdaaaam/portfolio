import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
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
      const experience = config.experiences
        .map(
          (e) =>
            `<li><strong>${esc(e.position)}</strong>, ${esc(e.company)} (${esc(
              e.period
            )}) — ${esc(e.description)}</li>`
        )
        .join("");

      const block = `<noscript><div id="seo-content">
<h1>${esc(config.developer.fullName)} — ${esc(config.developer.title)}</h1>
<p>${esc(config.about.description)}</p>
<h2>Skills</h2>
<p>${skills}</p>
<h2>Projects</h2>
<ul>${projects}</ul>
<h2>Career &amp; experience</h2>
<ul>${experience}</ul>
<h2>Contact</h2>
<p>Email: ${esc(config.contact.email)} · Location: ${esc(
        config.social.location
      )} · GitHub: ${esc(config.contact.github)} · LinkedIn: ${esc(
        config.contact.linkedin
      )}</p>
</div></noscript>`;

      return html.replace("</body>", `${block}\n</body>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), seoContentPlugin()],
  build: {
    rollupOptions: {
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
