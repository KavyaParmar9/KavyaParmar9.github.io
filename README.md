# Kavya Parmar — Portfolio

React + Vite + TypeScript + Tailwind CSS + Framer Motion.

## Edit content
Everything (text, projects, links, skills, photo captions) is in **`src/data.ts`**.
- New project → add an entry to `projects`. Optional screenshot: put it in `public/projects/` and set `image`.
- New photo → put `photo-N.jpg` (large) and `photo-N-sm.jpg` (~700px) in `public/gallery/` and add to `gallery`.
- New resume → replace `public/Kavya_Parmar_Resume.pdf`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Branches
- **`main`** = source code (the version you publish from).
- **`dev`** = work in progress. Pushes run a build check on GitHub.
- **`gh-pages`** = the built website. Created and updated automatically by `npm run deploy` — never edit it by hand. GitHub Pages serves this branch.

## Publish the site
```bash
git switch main
git merge dev            # bring in finished work
git push                 # save source code on GitHub
npm run deploy           # build + push dist/ to the gh-pages branch -> site updates in ~1 min
git switch dev
```

One-time GitHub setting: **Settings → Pages → Source: Deploy from a branch → Branch: `gh-pages` / `(root)`**.
