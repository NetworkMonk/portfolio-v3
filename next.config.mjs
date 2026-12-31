/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/design-system", destination: "/", permanent: true }];
  },
};

export default nextConfig;
