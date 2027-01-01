import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers.mjs";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/projects/branch-desktop",
        destination: "/projects/courier-desktop",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Config headers win over route headers, so keep signed links private here.
      {
        source: "/resume-file/:path*",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ];
  },
};
export default nextConfig;
