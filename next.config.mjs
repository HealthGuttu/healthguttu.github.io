const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",          // plain HTML/CSS/JS in ./out — exactly what GitHub Pages serves
  trailingSlash: true,       // /en/articles/ → out/en/articles/index.html (works on any static host)
  basePath: basePath || undefined,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
};
export default nextConfig;
