import type { MetadataRoute } from 'next';
import { getSiteSettings } from '@/lib/repository';
import { resolveSiteUrl } from '@/lib/site-url';
import { LANDING_PAGES, landingPath } from '@/lib/landing-pages';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let siteUrl = resolveSiteUrl();
  try {
    const settings = await getSiteSettings();
    siteUrl = resolveSiteUrl(settings.siteUrl);
  } catch {
    // DB 가 잠깐 안 되더라도 사이트맵은 내려준다
  }

  // 메인 + 서비스별 랜딩페이지. (# 앵커는 검색엔진이 별도 페이지로 보지 않는다)
  // 수정일은 배포(빌드) 시각으로 고정한다. 요청할 때마다 바뀌면 검색엔진이 수정일을 믿지 않는다.
  const built = process.env.BUILD_TIME ? new Date(process.env.BUILD_TIME) : undefined;
  return [
    { url: `${siteUrl}/`, lastModified: built, changeFrequency: 'weekly', priority: 1 },
    ...LANDING_PAGES.map((p) => ({
      url: `${siteUrl}${landingPath(p.slug)}`,
      lastModified: built,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
