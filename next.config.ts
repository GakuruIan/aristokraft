import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Apply the same Tailwind transform when building a Webpack preview.
  webpack(config) {
    config.module.rules.unshift({
      test: /globals[.]css$/,
      enforce: "pre",
      use: ["@tailwindcss/turbopack"],
    });
    return config;
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
