# tattvashaktiyoga-site

Website for **Tattva Shakti Yoga** (tattvashaktiyoga.com). Astro static site, deployed by GitHub Actions to GitHub Pages.

- Started 3 Dec 2026 as a copy of the ashishanant.com site (`ashishanant108/Website_Astro`); forms, `?src` tracking, YS Events feed and link hub carry over.
- **Preview phase:** builds for https://tattvashaktiyoga.github.io/tattvashaktiyoga-site/ (noindex, robots blocked, GA off). Please don't submit test forms on the preview: they reach the live funnel.
- Go-live: connect tattvashaktiyoga.com in Settings → Pages, then remove the PREVIEW env + "Preview fixes" step from `.github/workflows/deploy.yml`.
- Publish: GitHub Desktop → Commit to main → Push origin (auto-deploys in 1–2 min).
- Plan and decisions: "Website development" tab of the Offerings Framework doc.
