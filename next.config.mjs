/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/cs-fundamentals",
        destination: "/courses/cs-fundamentals",
        permanent: true,
      },
      {
        source: "/cs-fundamentals/:unitSlug",
        destination: "/courses/cs-fundamentals/:unitSlug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
