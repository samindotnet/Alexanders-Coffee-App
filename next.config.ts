import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'spicedblog.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol:'https',
        hostname:'littlefamilyadventure.com',
        port:'',
        pathname:'/**',
      },
      {
        protocol:'https',
        hostname:'www.wyseguide.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'www.eatingbirdfood.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'www.brakebush.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'www.oliviascuisine.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'i1.wp.com',
        port:'',
        pathname:'/**'
      }
    ],
  },
};

export default nextConfig;
