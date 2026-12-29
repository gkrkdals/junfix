// 검색엔진·AI 검색이 읽는 업체 정보(JSON-LD, llms.txt)를 만드는 공용 함수.
// 주소·출동 지역·가격은 모두 관리자 데이터에서 읽으므로, 관리자에서 고치면 함께 바뀐다.

import type { PricingItem, SiteSettings } from '@/lib/types';
import { splitLines } from '@/lib/contact';

/** 관리자 '서비스 가능 지역 목록' (중복 제거) */
export function serviceAreas(settings: Pick<SiteSettings, 'serviceAreaList'>): string[] {
  return [...new Set(splitLines(settings.serviceAreaList))];
}

/** 영업시간 문구에 24시간이 들어 있는지 */
export function isOpenAllDay(settings: Pick<SiteSettings, 'businessHours'>): boolean {
  return /24\s*시/.test(settings.businessHours || '');
}

/** "경기도 수원시 팔달구 …" -> 시·도 / 시·군 / 나머지로 나눈 PostalAddress */
export function postalAddress(address: string) {
  const base = { '@type': 'PostalAddress', addressCountry: 'KR' };
  const text = (address || '').trim().replace(/\s+/g, ' ');
  if (!text) return base;
  const m = text.match(/^(\S+(?:특별자치도|특별자치시|특별시|광역시|도))\s+(\S+[시군구])\s+(.+)$/);
  if (!m) return { ...base, streetAddress: text };
  return { ...base, addressRegion: m[1], addressLocality: m[2], streetAddress: m[3] };
}

/** "50,000원~" -> 50000, "5만원~" -> 50000, 숫자가 없으면 null */
export function startingPrice(item: Pick<PricingItem, 'category' | 'priceDisplay'>): number | null {
  if (item.category === 'quote') return null;
  const text = (item.priceDisplay || '').replace(/,/g, '');
  const man = text.match(/(\d+(?:\.\d+)?)\s*만/);
  if (man) return Math.round(parseFloat(man[1]) * 10000);
  const won = text.match(/\d+/);
  return won ? parseInt(won[0], 10) : null;
}

/** 가격 항목 하나 -> schema.org Offer. 금액이 있으면 '~부터' 가격(minPrice)으로 넣는다. */
export function priceOffer(item: PricingItem, businessId: string) {
  const price = startingPrice(item);
  return {
    '@type': 'Offer',
    name: item.serviceName,
    itemOffered: {
      '@type': 'Service',
      name: item.serviceName,
      ...(item.description ? { description: item.description } : {}),
    },
    seller: { '@id': businessId },
    ...(price
      ? {
          priceCurrency: 'KRW',
          price,
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'KRW',
            minPrice: price,
            valueAddedTaxIncluded: false,
          },
          description: `${item.priceDisplay} (기본 작업 기준 시작 가격, 현장 상황에 따라 달라질 수 있음)`,
        }
      : { description: '현장 확인 후 견적 안내' }),
  };
}

export function businessId(siteUrl: string): string {
  return `${siteUrl}/#business`;
}

/** 서비스 페이지의 provider 처럼 업체를 짧게 가리킬 때 */
export function businessRef(settings: SiteSettings, siteUrl: string) {
  return {
    '@type': 'PlumbingService',
    '@id': businessId(siteUrl),
    name: settings.siteName,
    telephone: settings.phoneNumber,
    url: siteUrl,
    address: postalAddress(settings.address),
  };
}

/** 업체 소개 한 문장. 메타 설명·JSON-LD·llms.txt 가 같은 문장을 쓴다. */
export function businessSummary(settings: SiteSettings): string {
  const areas = serviceAreas(settings);
  const areaText = areas.length ? `${areas.join('·')} 지역 ` : '';
  const hours = isOpenAllDay(settings) ? ' 24시간 상담·출동합니다.' : '';
  return `${areaText}하수구·싱크대·변기·소변기 막힘, 변기·세면대·수전 교체, 배관 고압세척, 배관 수리 전문 설비업체입니다.${hours}`;
}

/** 메인에 넣는 업체 전체 정보 (주소, 출동 지역, 운영 시간, 가격표) */
export function businessJsonLd(settings: SiteSettings, siteUrl: string, pricing: PricingItem[]) {
  const id = businessId(siteUrl);
  const areas = serviceAreas(settings);
  const prices = pricing.map(startingPrice).filter((p): p is number => p !== null);
  const absolute = (path: string) => (/^https?:\/\//.test(path) ? path : `${siteUrl}${path}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'PlumbingService',
    '@id': id,
    name: settings.siteName,
    url: siteUrl,
    image: absolute(settings.heroImageUrl || '/images/junfix_main_poster.jpg'),
    logo: absolute(settings.logoImageUrl || '/images/junfix_logo.png'),
    telephone: settings.phoneNumber,
    ...(settings.email ? { email: settings.email } : {}),
    slogan: settings.tagline,
    description: businessSummary(settings),
    address: postalAddress(settings.address),
    ...(areas.length ? { areaServed: areas.map((name) => ({ '@type': 'City', name })) } : {}),
    ...(isOpenAllDay(settings)
      ? {
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
        }
      : {}),
    ...(prices.length ? { priceRange: `${Math.min(...prices).toLocaleString('ko-KR')}원~` } : {}),
    ...(settings.naverBlogUrl ? { sameAs: [settings.naverBlogUrl] } : {}),
    ...(pricing.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: '기본 작업 비용',
            itemListElement: pricing.map((item) => priceOffer(item, id)),
          },
        }
      : {}),
  };
}
