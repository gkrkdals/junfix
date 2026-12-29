import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AlertCircle, CheckCircle2, ChevronRight, HelpCircle, MapPin, MessageCircle, MessageSquare, Phone, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import InquirySection from '@/components/InquirySection';
import Footer from '@/components/Footer';
import FloatingActionBar from '@/components/FloatingActionBar';
import SectionHeader from '@/components/SectionHeader';
import LandingCases from '@/components/landing/LandingCases';
import { getSiteSettings, listCaseStudies, listPricing, listReviews, listServices } from '@/lib/repository';
import { resolveSiteUrl } from '@/lib/site-url';
import { smsHref, telHref } from '@/lib/contact';
import { LANDING_PAGES, casesForLanding, findLandingPage, landingPath, pricingForLanding, servicesForLanding } from '@/lib/landing-pages';
import { businessId, businessRef, isOpenAllDay, priceOffer, serviceAreas, startingPrice } from '@/lib/structured-data';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ slug: string }> };


export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = findLandingPage(decodeURIComponent(slug));
  if (!page) return {};

  const [s, allPricing] = await Promise.all([getSiteSettings(), listPricing({ activeOnly: true })]);
  // 검색 결과에 보일 대표 지역 4곳
  const areas = serviceAreas(s).slice(0, 4);
  const areaText = areas.length ? `${areas.join('·')} ` : '';
  const title = `${page.title} | ${areaText}${s.siteName}`;
  // 설명문: 지역 + 서비스 + 본문 + 24시간 상담 + 기본 비용 + 전화번호 (110~130자 안팎)
  const fromPrice = pricingForLanding(page, allPricing).find((item) => startingPrice(item) !== null);
  const costText = fromPrice ? `기본 비용 ${fromPrice.priceDisplay}` : '비용은 현장 확인 후 안내';
  const hoursText = isOpenAllDay(s) ? '24시간 상담, ' : '';
  const description = `${areaText}${page.title}. ${page.metaDescription} ${hoursText}${costText}. ${s.phoneNumber}`;
  const url = landingPath(page.slug);

  return {
    title,
    description,
    keywords: [...page.keywords, ...areas.map((a) => `${a} ${page.title}`), s.siteName],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: s.siteName,
      images: [{ url: s.heroImageUrl || '/images/junfix_main_poster.jpg', alt: `${s.siteName} ${page.title}` }],
      locale: 'ko_KR',
      type: 'website',
    },
  };
}

function BulletList({ items, tone }: { items: string[]; tone: 'red' | 'amber' }) {
  const box = tone === 'red' ? 'bg-red-50/60 border-red-100' : 'bg-amber-50/60 border-amber-100';
  const dot = tone === 'red' ? 'bg-red-400' : 'bg-amber-400';
  return (
    <ul className="grid grid-cols-1 gap-2">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-[15px] text-ink ${box}`}>
          <span className={`w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${dot}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ServiceLandingPage({ params }: Params) {
  const { slug } = await params;
  const page = findLandingPage(decodeURIComponent(slug));
  if (!page) notFound();

  const [s, services, allCases, allPricing, allReviews] = await Promise.all([
    getSiteSettings(),
    listServices({ activeOnly: true }),
    listCaseStudies(),
    listPricing({ activeOnly: true }),
    listReviews({ activeOnly: true }),
  ]);

  const siteUrl = resolveSiteUrl(s.siteUrl);
  const areas = serviceAreas(s);
  const linkedServices = servicesForLanding(page, services);
  const cases = casesForLanding(page, services, allCases);
  const pricing = pricingForLanding(page, allPricing);
  const heroImage = linkedServices.find((sv) => sv.imageUrl)?.imageUrl || '';
  // 후기는 서비스 종류가 이 페이지와 맞는 것만. (없으면 섹션을 숨긴다)
  const titleKey = page.title.replace(/\s/g, '');
  const reviews = allReviews
    .filter((r) => {
      const type = r.serviceType.replace(/\s/g, '');
      if (!type) return false;
      return titleKey.includes(type) || type.includes(titleKey) || page.subServices.some((sub) => type.includes(sub.replace(/\s/g, '')));
    })
    .slice(0, 3);
  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug);
  const smsBody = `안녕하세요, ${s.siteName} ${page.title} 상담 문의드립니다. (지역/증상: )`;
  const pageUrl = `${siteUrl}${landingPath(page.slug)}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.title,
      serviceType: page.title,
      description: page.intro,
      url: pageUrl,
      provider: businessRef(s, siteUrl),
      ...(areas.length ? { areaServed: areas.map((name) => ({ '@type': 'City', name })) } : {}),
      ...(isOpenAllDay(s) ? { hoursAvailable: { '@type': 'OpeningHoursSpecification', opens: '00:00', closes: '23:59' } } : {}),
      // 이 페이지에 보여주는 작업비용을 그대로 가격 정보로 넣는다
      ...(pricing.length ? { offers: pricing.map((item) => priceOffer(item, businessId(siteUrl))) } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: s.siteName, item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: page.title, item: pageUrl },
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />

      {/* data-landing: 이 페이지에서 일어난 전화·문자·카톡 클릭에 페이지 이름을 붙여 보낸다 (ConversionTracker) */}
      <main className="flex-grow" data-landing={page.title}>
        {/* 첫 화면: 서비스명, 세부 서비스, 바로 연락 */}
        <section className="bg-[#E1EAF0]">
          <div className="container-x py-8 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 lg:items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <nav aria-label="현재 위치" className="text-[13px] text-muted flex items-center gap-1">
                <Link href="/" className="hover:text-brand">
                  {s.siteName}
                </Link>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-navy font-semibold">{page.title}</span>
              </nav>

              <h1 className="text-[30px] sm:text-[44px] font-black leading-[1.2] text-navy">{page.title}</h1>
              <p className="text-[17px] sm:text-xl font-semibold text-ink">{page.headline}</p>

              <ul className="flex flex-wrap gap-2">
                {page.subServices.map((item) => (
                  <li key={item} className="chip">
                    <CheckCircle2 className="w-4 h-4 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-[15px] sm:text-base text-ink/80 leading-relaxed max-w-xl">{page.intro}</p>

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <a href={telHref(s.phoneNumber)} data-track="call_click" className="btn-primary px-6 py-3.5 text-lg">
                  <Phone className="w-5 h-5" />
                  {s.phoneNumber}
                </a>
                <a href={smsHref(s.phoneNumber, smsBody)} data-track="sms_click" className="btn-ghost px-5 py-3.5 text-base">
                  <MessageSquare className="w-5 h-5" />
                  문자 문의
                </a>
                {s.kakaoTalkUrl && (
                  <a href={s.kakaoTalkUrl} target="_blank" rel="noopener noreferrer" data-track="kakao_click" className="btn-kakao px-5 py-3.5 text-base">
                    <MessageCircle className="w-5 h-5" />
                    카카오톡 상담
                  </a>
                )}
              </div>
              <p className="text-[13px] text-muted">{s.businessHours}</p>
            </div>

            {heroImage && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
                  <Image src={heroImage} alt={`${page.title} 작업 현장`} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 460px" />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 증상과 원인 */}
        <section id="symptoms" className="section bg-white scroll-mt-16">
          <div className="container-x">
            <SectionHeader label="증상과 원인" title={`이런 증상이면 ${page.title} 점검이 필요합니다`} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <div>
                <h3 className="card-title flex items-center gap-2 mb-3">
                  <AlertCircle className="w-5 h-5 text-red-500" /> 이런 증상이 있으신가요?
                </h3>
                <BulletList items={page.symptoms} tone="red" />
              </div>
              <div>
                <h3 className="card-title flex items-center gap-2 mb-3">
                  <HelpCircle className="w-5 h-5 text-amber-500" /> 발생 가능한 원인
                </h3>
                <BulletList items={page.causes} tone="amber" />
              </div>
            </div>
          </div>
        </section>

        {/* 상황별 안내: 문의가 많은 검색 표현을 소제목으로 */}
        {page.topics && page.topics.length > 0 && (
          <section id="guide" className="section bg-white border-t border-slate-200 scroll-mt-16">
            <div className="container-x">
              <SectionHeader label="상황별 안내" title={`${page.title}, 상황별로 안내해 드립니다`} />
              <div className={`grid grid-cols-1 gap-3 sm:gap-4 ${page.topics.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
                {page.topics.map((topic) => (
                  <article key={topic.title} className="card">
                    <h3 className="card-title">{topic.title}</h3>
                    <p className="mt-2 text-[15px] text-ink/80 leading-relaxed">{topic.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 점검과 작업 과정 */}
        <section id="process" className="section bg-sky-50 border-y border-slate-200 scroll-mt-16">
          <div className="container-x">
            <SectionHeader label="작업 과정" title="원인을 확인하고, 비용을 먼저 안내합니다" desc={page.inspection} />
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {page.process.map((step, i) => (
                <li key={step} className="card flex lg:flex-col items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-sm font-black shrink-0">{i + 1}</span>
                  <span className="text-[15px] font-semibold text-navy leading-snug">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6">
              <h3 className="text-[13px] font-bold text-muted mb-2">사용 장비</h3>
              <div className="flex flex-wrap gap-2">
                {page.equipment.map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-lg bg-white text-brand text-sm font-semibold border border-brand/30">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 작업비용 */}
        <section id="pricing" className="section bg-white scroll-mt-16">
          <div className="container-x">
            <SectionHeader label="작업비용" title={`${page.title} 비용 안내`} desc="일반적인 작업 기준이며, 현장 상황에 따라 달라질 수 있습니다. 원인을 확인한 뒤 비용을 먼저 안내합니다." />
            {pricing.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pricing.map((item) => (
                  <li key={item.id} className="card flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="card-title">{item.serviceName}</div>
                      {item.description && <div className="card-desc mt-0.5">{item.description}</div>}
                    </div>
                    {item.category === 'quote' || !/\d/.test(item.priceDisplay) ? (
                      <span className="price-quote">{item.priceDisplay || '현장 견적'}</span>
                    ) : (
                      <span className="price">{item.priceDisplay}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="card flex items-center justify-between gap-4 bg-slate-50">
                <div>
                  <div className="card-title">{page.title}</div>
                  <div className="card-desc mt-0.5">현장 확인 후 작업 범위와 비용을 안내합니다.</div>
                </div>
                <span className="price-quote">현장 견적</span>
              </div>
            )}
            <div className="mt-5">
              <a href={telHref(s.phoneNumber)} data-track="call_click" className="btn-primary px-6 py-3.5 text-base w-full sm:w-auto">
                <Phone className="w-5 h-5" /> 전화로 비용 문의 {s.phoneNumber}
              </a>
            </div>
          </div>
        </section>

        {/* 작업 사례: 관리자에 올린 사례 중 이 서비스에 해당하는 것 */}
        {cases.length > 0 && (
          <section id="cases" className="section bg-sky-50 border-y border-slate-200 scroll-mt-16">
            <div className="container-x">
              <SectionHeader label="작업 사례" title={`${page.title} 실제 작업 사례`} desc="현장에서 직접 찍은 사진과 작업 내용입니다." />
              <LandingCases cases={cases} />
            </div>
          </section>
        )}

        {reviews.length > 0 && (
          <section className="section bg-white">
            <div className="container-x">
              <SectionHeader label="고객후기" title="작업을 받으신 고객님의 후기" />
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reviews.map((r) => (
                  <li key={r.id} className="card">
                    <div className="flex gap-0.5 mb-2" aria-label={`별점 ${r.rating}점`}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < r.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    <p className="text-[15px] text-ink leading-relaxed">{r.comment}</p>
                    <div className="mt-3 text-[13px] text-muted">{[r.customerName, r.region, r.serviceType].filter(Boolean).join(' · ')}</div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* 자주 묻는 질문 */}
        <section id="faq" className="section bg-white scroll-mt-16">
          <div className="container-x">
            <SectionHeader label="자주 묻는 질문" title={`${page.title}, 이런 점이 궁금하시죠`} />
            <div className="space-y-2.5 max-w-3xl">
              {page.faqs.map((f) => (
                <details key={f.q} className="card group open:border-brand/40">
                  <summary className="card-title cursor-pointer list-none flex items-center justify-between gap-3">
                    {f.q}
                    <ChevronRight className="w-5 h-5 text-muted shrink-0 transition group-open:rotate-90" />
                  </summary>
                  <p className="mt-2.5 text-[15px] text-ink/80 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 출동 지역 */}
        {areas.length > 0 && (
          <section className="section bg-sky-50 border-t border-slate-200">
            <div className="container-x">
              <SectionHeader label="출동 지역" title={`${page.title} 출동 지역`} desc="아래 지역으로 직접 출동합니다." />
              <ul className="flex flex-wrap gap-2">
                {areas.map((area) => (
                  <li key={area} className="chip">
                    <MapPin className="w-4 h-4 text-brand" />
                    {area} {page.title}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <InquirySection services={services} defaultService={page.title} />

        {/* 다른 서비스로 이동 */}
        <section className="section bg-white">
          <div className="container-x">
            <SectionHeader label="다른 서비스" title="다른 문제도 함께 상담하세요" />
            <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={landingPath(p.slug)} className="card h-full flex items-center justify-between gap-2 hover:border-brand hover:shadow-md transition">
                    <span className="card-title">{p.title}</span>
                    <ChevronRight className="w-4 h-4 text-brand shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingActionBar />
    </div>
  );
}
