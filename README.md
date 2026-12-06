# My Portfolio
This is my first try to make a portfolio for my work and things ive done still a work in progress but i do want to show off my 3D CAD skills as well as my experience in Computer Science

SvelteKit, prerendered to plain files, hosted free on GitHub Pages. Nothing runs on your own machines.

## Develop
Needs Node.js 22.17 or newer (`node -v` to check; get it from nodejs.org).

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # writes ./build

Edit `src/lib/projects.ts` to change the projects and the 3D model list.
Replace `static/resume.pdf` when your resume changes (keep a version without your phone number or address).

## 3D models
Put `.glb` files in `static/models/` and list them in `src/lib/projects.ts`.
Compress first: `npx @gltf-transform/cli optimize in.glb out.glb --compress draco --texture-compress webp --texture-size 1024 --simplify false`
Keep each file under about 5 MB.

## Put it online
1. Create a GitHub repo named `<username>.github.io` (for you, `SxMxG.github.io`). The site will live at `https://<username>.github.io` with no extra settings.
   For any other repo name, add a repository variable `PAGES_BASE_PATH` = `/<repo-name>` (Settings > Secrets and variables > Actions > Variables).
2. Push this project to the `main` branch.
3. Settings > Pages > Source: **GitHub Actions**.
4. Every push to `main` rebuilds and redeploys, which takes about a minute.

## Custom domain (optional, about $10 to $15 a year)
Buy a domain, then Settings > Pages > Custom domain, and follow GitHub's DNS instructions.
Leave `PAGES_BASE_PATH` empty when you use one.

## Limits to know
GitHub Pages sites should stay under about 1 GB, and single files under 100 MB. Compressed models fit easily.
Never commit passwords, Wi-Fi credentials or API keys.
