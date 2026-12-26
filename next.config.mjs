import routeData from "./content/routes.json" with { type: "json" };
const nextConfig = {
  poweredByHeader: false,
  output: "standalone",
  async redirects() {
    return Object.entries(routeData.legacy).map(([source, destination]) => ({
      source: "/" + source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default nextConfig;
