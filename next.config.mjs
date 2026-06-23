/** @type {import('next').NextConfig} */

// When deploying to GitHub Pages (project site), the app is served from
// https://<user>.github.io/<repo>/, so it needs a basePath. Local dev and
// other hosts (e.g. Vercel) run from the root and leave these unset.
const repo = "aya-verse";
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  ...(isGithubPages
    ? { basePath: `/${repo}`, assetPrefix: `/${repo}/` }
    : {}),
};

export default nextConfig;
