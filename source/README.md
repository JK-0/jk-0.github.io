# Portfolio source

React source for [jk-0.github.io](https://jk-0.github.io), the portfolio of Jignesh Kotadiya. Built with Create React App, React Bootstrap and tsParticles.

| Command | What it does |
|---|---|
| `npm ci` | Install dependencies |
| `npm start` | Dev server at http://localhost:3000 |
| `npm run build` | Production build in `build/` |
| `npm run deploy` | Build, then copy `build/` to the repo root, which GitHub Pages serves |
| `npm run og` | Regenerate `public/og-image.png` from `public/og-image.svg` (needs `npm i -D @resvg/resvg-js`) |

Main places to edit:

- Projects: `src/components/Projects/Projects.js`, with images in `src/Assets/Projects/`
- CV: `src/Assets/JK_Resume_2026.pdf`, shown by `src/components/Resume/ResumeNew.js`
- About and home text: `src/components/About/`, `src/components/Home/`
- SEO tags: `public/index.html`, `public/sitemap.xml`

Based on the open-source portfolio template by Soumyajit Behera.
