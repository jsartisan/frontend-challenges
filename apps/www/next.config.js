// https://nextjs.org/docs/api-reference/next.config.js/introduction
module.exports = {
  reactStrictMode: false,
  output: "export",
  images: {
    unoptimized: true,
  },
  // Lint runs on its own (pnpm lint); Next's built-in runner does not support the flat config.
  eslint: {
    ignoreDuringBuilds: true,
  },
};
