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
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...LANDING_PAGES.map((p) => ({
      url: `${siteUrl}${landingPath(p.slug)}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
