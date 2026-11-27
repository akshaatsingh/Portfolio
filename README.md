# Akshat Singh — Portfolio

Apple Pro-inspired, 3D-accelerated personal portfolio built with React, TypeScript, Tailwind CSS v4, React Three Fiber, GSAP ScrollTrigger, and Lenis.

## One-Click Live Hosting (GitHub Pages)

This repository includes an automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`) and uses relative asset paths (`base: './'`) so it deploys cleanly whether hosted at `https://<username>.github.io/` or `https://<username>.github.io/<repo-name>/`.

### Publish in 3 steps

1. **Push this project to your GitHub repository:**
   ```bash
   git add .
   git commit -m "feat: launch personal portfolio"
   git branch -M main
   git remote add origin https://github.com/akshaatsingh/<your-repo-name>.git
   git push -u origin main
   ```
2. **Enable GitHub Pages:**
   Open your repository on GitHub → **Settings** → **Pages** → under **Build and deployment**, set **Source** to **GitHub Actions**.
3. **View your live site:**
   Wait ~60 seconds for the `Deploy Portfolio to GitHub Pages` workflow to finish, then open the published URL shown in **Actions** or **Settings → Pages**.

*(Alternatively, import the repo into Vercel or Netlify — zero extra configuration required.)*

## Local Development

```bash
npm install
npm run dev
```

## Updating Content

All resume details, projects, metrics, timeline entries, and links live in `src/data/portfolioData.ts`.
- To link a custom static PDF resume instead of the built-in printable Resume Sheet, place your PDF in `public/` (e.g. `public/Akshat_Singh_Resume.pdf`) and set `profile.resumePdfUrl: './Akshat_Singh_Resume.pdf'`.
- Add project-specific `githubUrl` and `liveDemoUrl` values inside `projects` whenever ready.
