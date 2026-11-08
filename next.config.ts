import type { NextConfig } from "next";
import test from "node:test";

const hostname = process.env.S3_HOSTNAME

const nextConfig: NextConfig = { 
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: hostname!,
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
    ],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use:["@svgr/webpack"],
    })
    return config;
  },
  turbopack: {
    rules: {
      '*.svg': {
        loaders: [
        {
          loader: "@svgr/webpack",
          options: {
            svgo: true,
            svgoConfig: {
              plugins: [
                {
                  name: "preset-default",
                  params: {
                    overrides: {
                      removeViewBox: false,
                    },
                  },
                },
                "removeAttrs",
              ],
            },
            svgProps: {
              fill: "currentColor",
            },
          },
        },
        ],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
