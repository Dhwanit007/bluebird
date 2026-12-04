/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: `npm run build` writes plain HTML/CSS to ./out
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
