/** @type {import('next').NextConfig} */

import withBundleAnalyzer from '@next/bundle-analyzer';
// import WebpackObfuscator from 'webpack-obfuscator';

const nextConfig = {
  reactStrictMode: false,
  webpack: (config, { isServer }) => {
    // 임시로 주석 처리
    // if (process.env.NODE_ENV === 'production') {
    //   config.plugins.push(
    //     new WebpackObfuscator(
    //       {
    //         rotateStringArray: true,
    //         stringArray: true,
    //         stringArrayThreshold: 0.75,
    //       },
    //       [
    //         'node_modules/**',
    //         '.next/**',
    //         '**/chunks/**',
    //         '**/server/**',
    //       ]
    //     ),
    //   );
    // }
    config.optimization = {
      ...config.optimization,
      sideEffects: true,
    };
    return config;
  },
  experimental: {
    scrollRestoration: true,
    missingSuspenseWithCSRBailout: false,
  },
  output: "standalone",
};

export default nextConfig;