import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/Portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGithubPages ? "/Portfolio" : undefined,
  assetPrefix: isGithubPages ? "/Portfolio/" : undefined,
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_EMAILJS_SERVICE_ID:
      process.env.VITE_EMAILJS_SERVICE_ID ??
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ??
      "",
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID:
      process.env.VITE_EMAILJS_TEMPLATE_ID ??
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ??
      "",
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY:
      process.env.VITE_EMAILJS_PUBLIC_KEY ??
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ??
      "",
  },
};

export default nextConfig;
