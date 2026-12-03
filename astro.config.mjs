import { defineConfig } from 'astro/config';

// Tattva Shakti Yoga site (tattvashaktiyoga.com).
// PREVIEW builds (GitHub Actions while the domain is not connected) set SITE_URL;
// scripts/preview-postbuild.mjs then fixes links for the /tattvashaktiyoga-site/ sub-path,
// adds noindex and blocks crawlers. Remove PREVIEW from the workflow when the domain goes live.
export default defineConfig({
  site: process.env.SITE_URL || 'https://tattvashaktiyoga.com',
});
