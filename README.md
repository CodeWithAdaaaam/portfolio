# AE Agency — Site web

Site vitrine de **AE Agency**, agence de développement web basée à Rabat (Maroc).

## Lancer

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173.

## Stack

React 18 · Vite · React Router · Three.js · GSAP (+ScrollTrigger) · Lenis ·
react-fast-marquee · react-icons · chess.js · Vercel Analytics/Speed Insights.

## Contenu

Tout le contenu (agence, projets, processus, contact) est dans `src/data/config.js`.
Les métadonnées SEO sont dans `index.html`, `src/components/SEO.jsx` et `public/`
(`llms.txt`, `robots.txt`, `sitemap.xml`, `site.webmanifest`).

## Pages

- `/` : accueil (présentation, services, méthode, projets, stack, contact)
- `/myworks` : tous les projets
- `/play` : partie d'échecs contre le moteur **Stockfish** (`public/stockfish.js`)

## Personnage 3D

Il ne se charge qu'en desktop (largeur de fenêtre > 1024 px au chargement).
Assets : `public/models/` (modèle + HDR) et `public/draco/` (décodeur DRACO).
