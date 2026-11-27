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
- **`main`** = the live site. Every push to `main` deploys to https://kavyaparmar9.github.io
- **`dev`** = work in progress. Pushes run a build check only; nothing goes live.

Workflow:
```bash
git switch dev            # do your work here
git add . && git commit -m "Describe the change"
git push                  # build check runs on GitHub
# happy with it? publish:
git switch main && git merge dev && git push && git switch dev
```
(Or open a Pull Request dev → main on GitHub; the build check runs on it before you merge.)

## Deploy (GitHub Pages, free)
1. On GitHub create a **public** repo named exactly `KavyaParmar9.github.io`.
2. Push this folder:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/KavyaParmar9/KavyaParmar9.github.io.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.
   Site: **https://kavyaparmar9.github.io**

Using a different repo name (e.g. `portfolio`)? Set `base: '/portfolio/'` in `vite.config.ts`
and change the absolute paths in `src/data.ts` (e.g. `/kavya.jpg`) — or just use the repo name above.

Alternative: import the repo on vercel.com — it auto-detects Vite, no config needed.
