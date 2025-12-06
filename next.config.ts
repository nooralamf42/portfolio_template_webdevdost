import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/instagram",
        destination: "https://www.instagram.com/yourakshaw/",
        permanent: false, // set false if you want temporary redirect
      },
      {
        source: "/linkedin",
        destination: "https://www.linkedin.com/in/yourakshaw/",
        permanent: false, // set false if you want temporary redirect
      },
    ];
  },
};

export default nextConfig;
