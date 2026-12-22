import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // as categorias viraram cômodos: links antigos continuam funcionando
  async redirects() {
    return [
      { source: "/categoria/organizacao", destination: "/#pecas", permanent: false },
      { source: "/categoria/decoracao-sazonal", destination: "/categoria/natal", permanent: false },
    ];
  },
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
