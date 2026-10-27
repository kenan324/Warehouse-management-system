import type { NextConfig } from "next";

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
