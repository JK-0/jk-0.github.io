# jk-0.github.io

Portfolio of **Jignesh Kotadiya**, live at **https://jk-0.github.io**.

## Layout

| Path | What it is |
|---|---|
| `source/` | React source code for the portfolio (Create React App). **Edit here.** |
| repo root (`index.html`, `static/`, `favicon.png`, …) | The built site that GitHub Pages serves. Generated; don't edit by hand. |
| `.github/workflows/pages.yml` | Publishes the built site to GitHub Pages on every push to `main`. `source/` is not published. |

## Updating the site

```bash
cd source
npm ci              # first time only
npm start           # preview at http://localhost:3000
npm run deploy      # build, then copy the build to the repo root
cd ..
git add -A && git commit -m "Update portfolio" && git push
```

GitHub Actions deploys the new build a minute or two after the push.

**To update the CV,** replace `source/src/Assets/JK_Resume_2026.pdf`, then run `npm run deploy`.

**To add a project,** add an image to `source/src/Assets/Projects/` and a `ProjectCard` in `source/src/components/Projects/Projects.js`.
