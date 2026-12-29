// /llms.txt : AI 검색(ChatGPT, Gemini, Perplexity 등)이 읽는 사이트 요약.
// 업체 정보·출동 지역·가격은 관리자 데이터에서 읽어 오므로 관리자에서 고치면 함께 바뀐다.

import { getSiteSettings, listPricing } from '@/lib/repository';
import { resolveSiteUrl } from '@/lib/site-url';
import { LANDING_PAGES, landingPath } from '@/lib/landing-pages';
import { businessSummary, isOpenAllDay, serviceAreas } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [s, pricing] = await Promise.all([getSiteSettings(), listPricing({ activeOnly: true })]);
  const siteUrl = resolveSiteUrl(s.siteUrl);
  const areas = serviceAreas(s);

  const lines: string[] = [
    `# ${s.siteName}`,
    '',
    `> ${businessSummary(s)} 원인을 먼저 확인하고 비용을 안내한 뒤 작업합니다.`,
    '',
    '## 업체 정보',
    '',
    `- 상호: ${s.siteName}`,
    ...(s.representativeName ? [`- 대표자: ${s.representativeName}`] : []),
    ...(s.businessNumber ? [`- 사업자등록번호: ${s.businessNumber.replace(/\s+/g, '')}`] : []),
    ...(s.address ? [`- 주소: ${s.address}`] : []),
    `- 전화: ${s.phoneNumber}`,
    `- 운영 시간: ${isOpenAllDay(s) ? '연중무휴 24시간 상담' : s.businessHours}`,
    ...(areas.length ? [`- 출동 지역: ${areas.join(', ')}`] : []),
    `- 홈페이지: ${siteUrl}/`,
    ...(s.kakaoTalkUrl ? [`- 카카오톡 상담: ${s.kakaoTalkUrl}`] : []),
    ...(s.naverBlogUrl ? [`- 네이버 블로그: ${s.naverBlogUrl}`] : []),
    '',
    '## 서비스',
    '',
    ...LANDING_PAGES.map((p) => `- [${p.title}](${siteUrl}${landingPath(p.slug)}): ${p.subServices.join(', ')}. ${p.headline}`),
    '',
  ];

  if (pricing.length) {
    lines.push(
      '## 기본 작업 비용',
      '',
      '일반적인 작업 기준의 시작 가격이며(VAT 별도), 현장 상황에 따라 달라질 수 있습니다.',
      '',
      ...pricing.map((p) => `- ${p.serviceName}: ${p.priceDisplay || '현장 견적'}${p.description ? ` (${p.description})` : ''}`),
      ''
    );
  }

  lines.push(
    '## 진행하는 작업 범위',
    '',
    '- 하수구·싱크대·변기·소변기 막힘 해결, 배관 고압세척',
    '- 변기·세면대·수전 및 부속품 교체, 설치',
    '- 변기·수전·싱크대 하부처럼 새는 위치가 보이는 배관의 수리와 교체',
    '- 겨울철 수도관 해빙, 동파된 계량기·배관 수리',
    '- 벽·바닥 속 누수 위치를 찾는 누수탐지와 에어컨 작업은 진행하지 않습니다.',
    '',
    '## 자주 묻는 질문',
    '',
    ...LANDING_PAGES.flatMap((p) => p.faqs.slice(0, 3).map((f) => `- (${p.title}) ${f.q} ${f.a}`)),
    '',
    '## 문의 방법',
    '',
    `- 전화 ${s.phoneNumber} (급한 경우 가장 빠릅니다)`,
    `- 홈페이지 상담 신청: ${siteUrl}/#contact`,
    ''
  );

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
