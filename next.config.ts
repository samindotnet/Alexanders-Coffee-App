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
  experimental: {
    allowedDevOrigins: [
        "https://6000-firebase-studio-1755995919731.cluster-wfwbjypkvnfkaqiqzlu3ikwjhe.cloudworkstations.dev"
    ]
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
      },
       {
        protocol:'https',
        hostname:'sdmntprwestus.oaiusercontent.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'img.buzzfeed.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'cdn.apartmenttherapy.info',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'sallysbakingaddiction.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'www.tastesoflizzyt.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'livingthegourmet.com',
        port:'',
        pathname:'/**'
      },
      {
        protocol:'https',
        hostname:'www.brighteyedbaker.com',
        port:'',
        pathname:'/**'
      }
    ],
  },
};

export default nextConfig;
