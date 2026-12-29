import type { Metadata } from 'next';
import './globals.css';
import { SiteSettingsProvider } from '@/components/SiteSettingsProvider';
import Analytics from '@/components/Analytics';
import ConversionTracker from '@/components/ConversionTracker';
import CustomScripts from '@/components/CustomScripts';
import { getSiteSettings, listPricing } from '@/lib/repository';
import { resolveSiteUrl } from '@/lib/site-url';
import { businessJsonLd, isOpenAllDay, serviceAreas } from '@/lib/structured-data';
import type { PricingItem, SiteSettings } from '@/lib/types';

export const dynamic = 'force-dynamic';

// 네이버 서치어드바이저 사이트 소유 확인 코드 (준픽스.com)
const DEFAULT_NAVER_SITE_VERIFICATION = '036f3680bb23be97c37a71fc0d66a5c966fd533f';

async function loadSettings(): Promise<SiteSettings> {
  return getSiteSettings();
}

export async function generateMetadata(): Promise<Metadata> {
  const s = await loadSettings();
  const siteUrl = resolveSiteUrl(s.siteUrl);
  // 관리자 '서비스 가능 지역 목록'의 앞 4곳을 제목·설명에 넣는다
  const leadAreas = serviceAreas(s).slice(0, 4).join('·');
  const areaText = leadAreas ? `${leadAreas} ` : '';
  const title = `${s.siteName} | ${areaText}하수구·싱크대·변기 막힘, 수전·변기 교체`;
  const description =
    `${areaText}하수구·싱크대·변기 막힘, 변기·세면대·수전 교체, 배관 고압세척, 배관 수리 전문 설비업체 ${s.siteName}. ` +
    `${isOpenAllDay(s) ? '24시간 상담, ' : ''}현장에 직접 출동합니다. 상담 ${s.phoneNumber}`;
  const ogImage = s.heroImageUrl || '/images/junfix_main_poster.jpg';

  // 검색엔진 소유 확인 코드. 관리자 > 기본 정보 값이 우선, 없으면 아래 기본값.
  const naverVerification = s.naverSiteVerification || DEFAULT_NAVER_SITE_VERIFICATION;
  const verification: Metadata['verification'] = {};
  if (s.googleSiteVerification) verification.google = s.googleSiteVerification;
  if (naverVerification) verification.other = { 'naver-site-verification': naverVerification };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
      '준픽스',
      '하수구막힘',
      '싱크대막힘',
      '변기막힘',
      '변기교체',
      '수전교체',
      '고압세척',
      '배관수리',
      '소변기막힘',
      '설비업체',
    ],
    openGraph: {
      title: `${s.siteName} - ${s.tagline}`,
      description,
      url: siteUrl,
      siteName: s.siteName,
      images: [{ url: ogImage, alt: `${s.siteName} 대표 이미지` }],
      locale: 'ko_KR',
      type: 'website',
    },
    verification,
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await loadSettings();
  const siteUrl = resolveSiteUrl(settings.siteUrl);
  // 가격표는 업체 정보(JSON-LD)의 서비스별 기본 가격에 쓴다. 못 읽어도 페이지는 그대로 내려준다.
  let pricing: PricingItem[] = [];
  try {
    pricing = await listPricing({ activeOnly: true });
  } catch {
    // 가격 없이 업체 정보만 넣는다
  }

  // 주소, 출동 지역, 24시간 운영, 서비스별 기본 가격을 검색엔진·AI 검색이 읽을 수 있게 넣는다
  const jsonLd = businessJsonLd(settings, siteUrl, pricing);

  return (
    <html lang="ko">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Pretendard: 한글 가독성용 웹폰트 (동적 서브셋이라 필요한 글자만 내려받는다) */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-ink font-sans">
        <SiteSettingsProvider settings={settings}>
          <Analytics settings={settings} />
          <ConversionTracker />
          <CustomScripts />
          {children}
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
