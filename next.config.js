/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Disable strict mode to prevent double OTP sends
  images: {
    domains: ['readdy.ai'], // Add this line
  },
};

module.exports = nextConfig;
