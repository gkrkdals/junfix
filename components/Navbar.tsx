'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Menu, X } from 'lucide-react';
import { useSiteSettings } from '@/components/SiteSettingsProvider';
import { usePathname } from 'next/navigation';
import { telHref } from '@/lib/contact';
import { LANDING_PAGES, landingPath } from '@/lib/landing-pages';

// 상단 메뉴는 모든 페이지에서 서비스별 페이지 목록으로 고정한다.
export const MENU = LANDING_PAGES.map((p) => ({ href: landingPath(p.slug), label: p.navLabel ?? p.title }));

/** JUNFIX 로고. 관리자가 올린 로고 > 기본 로고 이미지 순. */
export function BrandLogo({ variant = 'navy', className = 'h-7 sm:h-8' }: { variant?: 'navy' | 'white'; className?: string }) {
  const s = useSiteSettings();
  const src = s.logoImageUrl || (variant === 'white' ? '/images/junfix_logo_white.png' : '/images/junfix_logo.png');
  return (
    <span className={`relative block ${className} aspect-[919/162]`}>
      <Image src={src} alt={s.siteName} fill className="object-contain object-left" priority sizes="200px" />
    </span>
  );
}

export default function Navbar() {
  const s = useSiteSettings();
  const pathname = usePathname();
  const menu = MENU;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="container-x">
        <div className="flex justify-between items-center h-14 sm:h-[68px]">
          <Link href="/" aria-label={`${s.siteName} 홈`} className="flex items-center">
            <BrandLogo />
          </Link>

          <nav aria-label="서비스 메뉴" className="hidden lg:flex items-center gap-4 xl:gap-6 text-[14px] xl:text-[15px] font-semibold text-navy whitespace-nowrap">
            {menu.map((item) => (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} className={`hover:text-brand transition ${pathname === item.href ? 'text-brand' : ''}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={telHref(s.phoneNumber)} data-track="call_click" className="hidden sm:inline-flex btn-primary px-4 py-2.5 text-sm">
              <Phone className="w-4 h-4" />
              {s.phoneNumber}
            </a>
            <a href={telHref(s.phoneNumber)} data-track="call_click" className="sm:hidden p-2.5 rounded-full bg-navy text-white" aria-label="전화하기">
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-lg text-navy hover:bg-slate-100"
              aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 모바일 메뉴: 높이(grid 행)와 투명도를 함께 바꿔 부드럽게 열고 닫는다. 닫힌 동안은 invisible 로 포커스·클릭을 막는다. */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`lg:hidden grid bg-white shadow-lg transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100 visible border-t border-slate-200' : 'grid-rows-[0fr] opacity-0 invisible'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 py-2">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-3 text-[15px] font-semibold border-b border-slate-100 last:border-0 ${pathname === item.href ? 'text-brand' : 'text-navy'}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
