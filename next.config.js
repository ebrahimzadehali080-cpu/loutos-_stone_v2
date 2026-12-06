/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.watchOptions = {
      ignored: ['**/node_modules/**', '**/.git/**', '**/data/**', '**/data/data/**'],
      poll: 1000,
    };
    return config;
  },
};

module.exports = nextConfig;
