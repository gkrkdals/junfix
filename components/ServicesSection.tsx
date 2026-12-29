import React from 'react';
import Link from 'next/link';
import { Droplets, Wrench, Search, Gauge, Wind, ChevronRight, Bath, Snowflake } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { LANDING_PAGES, landingPath } from '@/lib/landing-pages';

export function ServiceIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'Drain':
      return <Droplets className={className} />;
    case 'Sink':
      return <Bath className={className} />;
    case 'Gauge':
      return <Gauge className={className} />;
    case 'Search':
      return <Search className={className} />;
    case 'Wind':
      return <Wind className={className} />;
    case 'Snowflake':
      return <Snowflake className={className} />;
    default:
      return <Wrench className={className} />;
  }
}

/** 서비스 카드: 아이콘 → 제목 → 세부 서비스. 누르면 서비스별 페이지(/services/...)로 이동한다. */
export default function ServicesSection() {
  return (
    <section id="services" className="section bg-white">
      <div className="container-x">
        <SectionHeader label="서비스 안내" title="어떤 문제든 원인부터 확인합니다" desc="해당하는 서비스를 누르면 증상, 작업 과정, 비용과 실제 사례를 볼 수 있습니다." />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {LANDING_PAGES.map((page) => (
            <Link key={page.slug} href={landingPath(page.slug)} className="card h-full flex flex-col hover:border-brand hover:shadow-md transition group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-sky-100 text-brand flex items-center justify-center mb-3">
                <ServiceIcon name={page.iconName} />
              </div>
              <h3 className="card-title line-clamp-2 group-hover:text-brand transition">{page.title}</h3>
              <p className="card-desc mt-1 line-clamp-2">{page.subServices.join(' · ')}</p>
              <span className="mt-auto pt-2.5 text-[13px] font-bold text-brand inline-flex items-center gap-0.5">
                자세히 보기 <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
