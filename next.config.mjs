/** @type {import('next').NextConfig} */
const nextConfig = {
  // Docker 배포용: 런타임에 필요한 파일만 .next/standalone 으로 추려서 출력
  output: 'standalone',
  // 빌드 시각. sitemap.xml 의 수정일(lastmod)을 배포 시각으로 고정하는 데 쓴다.
  env: {
    BUILD_TIME: new Date().toISOString(),
  },
  async redirects() {
    return [
      // '누수탐지 및 배관 공사' 페이지를 '배관 수리 및 교체' 로 바꾸면서 옮긴 주소
      { source: '/services/leak-detection-pipe', destination: '/services/pipe-repair', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
