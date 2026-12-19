const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const pages = process.env.GITHUB_PAGES === "true";
const userSite = repo.endsWith(".github.io");
const basePath = pages && repo && !userSite ? `/${repo}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
