# Redoyanul Haque — Portfolio (source reconstruite)

Source `React + Vite` reconstruite par rétro-ingénierie des bundles récupérés
(`wget`) du site déployé. Le JS d'origine était **minifié mais pas obfusqué**,
donc la structure JSX, la logique d'animation et les données sont fidèles.

## Lancer

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173.

## Stack

React 18 · Vite · React Router · Three.js · GSAP (+ScrollTrigger) · Lenis ·
react-fast-marquee · react-icons · chess.js · Vercel Analytics/Speed Insights.

## Niveau de fidélité

| Élément | Fidélité |
|---|---|
| `src/data/config.js`, `src/data/techStack.js`, `src/data/chessPieces.js` | **100 % — verbatim** |
| CSS (`src/styles/*`) | **100 % — copié tel quel depuis le build** |
| Arbre JSX, `className`, props, timelines GSAP | **100 % structurel** |
| Classe `SplitText`, `initialFX`, logique du personnage 3D | **100 % du code** |
| Pages `/myworks` et `/play` | **reconstruites depuis leurs chunks** (re-téléchargés du site live) |
| Noms de variables/fonctions internes, commentaires | ⚠️ reconstitués (perdus au build) |
| Découpage en fichiers/dossiers | ⚠️ déduit des chunks du build |

## Jeu d'échecs (`/play`)

Joue les Blancs contre le moteur **Stockfish** (servi comme `public/redoxchess.js`),
via `chess.js`. Vérifié : coups légaux, réponse du moteur, historique, pièces
capturées, échec/mat/nulle, New Game / Flip Board.

> L'original avait aussi un panneau de **chat IA** appelant un backend `/api/chat`
> (fonction serverless Vercel non récupérable) — **retiré** dans cette version.
> Pour le remettre : recréer `/api/chat` (proxy LLM) et le panneau `.chat-panel`.

## Personnage 3D

Il ne se charge **qu'en desktop** (largeur de fenêtre > 1024 px au chargement de
la page) — comportement d'origine. Les assets nécessaires sont **déjà en place** :

- `public/models/character.enc` — modèle 3D **chiffré AES-CBC** (clé `Character3D#@`,
  IV = 16 premiers octets, clé = SHA-256(password)[:32]), récupéré depuis le site live.
- `public/models/char_enviorment.hdr` — environnement HDR.
- `public/draco/` — décodeur DRACO (copié depuis `three`).

## Assets

Tous les assets ont été récupérés depuis le site live (`www.redoyanulhaque.me`) :
modèle 3D, HDR, DRACO, vidéo Tech Stack (`public/video/video.webm`), moteur
d'échecs, avatar, et toutes les images projet. **Rien ne manque** côté statique.

Seul non récupérable : le backend serverless `/api/chat` (code non présent dans
les bundles) — voir la section échecs ci-dessus.
