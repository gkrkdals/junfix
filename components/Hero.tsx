'use client';

import React from 'react';
import Image from 'next/image';
import { Phone, MessageCircle, Clock } from 'lucide-react';
import { useSiteSettings } from '@/components/SiteSettingsProvider';
import { telHref } from '@/lib/contact';

const HIGHLIGHTS = ['하수구 막힘', '싱크대 막힘', '변기 막힘', '수전 · 변기 교체', '배관 수리'];
const DEFAULT_CHARACTER = '/images/junfix_character.png';
// 배너 로고 가운데 줄. 실제로 하는 작업만 적는다.
const LOGO_SERVICES = '하수구 · 싱크대 · 변기 · 교체 · 종합설비';

/** 파란 원 + 흰 체크. 테두리 없음 */
function CheckIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#2F6BFF" />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 메인 배너. 배경 #E1EAF0, 캐릭터 이미지(관리자 업로드 > 기본 캐릭터).
 * - PC: 오른쪽에 캐릭터가 하단 정보 띠 위에 서 있는 구도
 * - 모바일: 문구·버튼 아래에 캐릭터를 두어 첫 화면에는 버튼까지 보이고, 스크롤하면 캐릭터가 띠 위에 서 있다
 */
export default function Hero() {
  const s = useSiteSettings();
  const image = s.heroImageUrl || DEFAULT_CHARACTER;

  return (
    <section className="relative overflow-hidden bg-[#E1EAF0]">
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/60 blur-3xl" />

      <div className="container-x relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* 문구 */}
          <div className="lg:col-span-7 pt-6 sm:pt-12 lg:py-16 space-y-3.5 sm:space-y-6">
            {/* 배너 전용 로고(워드마크 + 업종 + 준픽스). 관리자 로고를 올리면 그 이미지로 대체 */}
            {/* 모바일에서는 로고와 슬로건을 가운데, PC 에서는 왼쪽 정렬 */}
            {/* 기본 로고의 가운데 줄(취급 서비스)은 이미지가 아니라 글자로 얹는다. 서비스가 바뀌면 문구만 고치면 된다. */}
            <div className={`relative mx-auto lg:mx-0 w-[220px] sm:w-[300px] lg:w-[340px] ${s.logoImageUrl ? 'aspect-[919/162]' : 'aspect-[1393/720]'}`}>
              <Image src={s.logoImageUrl || '/images/junfix_logo_banner.png'} alt={s.siteName} fill className="object-contain object-center lg:object-left" priority sizes="340px" />
              {!s.logoImageUrl && (
                <p className="absolute inset-x-0 top-[50%] -translate-y-1/2 flex items-center justify-center gap-1.5 whitespace-nowrap text-[10.5px] sm:text-[14.5px] lg:text-[16.5px] font-black tracking-tight text-navy">
                  <span aria-hidden="true" className="h-[1.5px] w-2.5 sm:w-4 bg-navy" />
                  {LOGO_SERVICES}
                  <span aria-hidden="true" className="h-[1.5px] w-2.5 sm:w-4 bg-navy" />
                </p>
              )}
            </div>

            <div className="text-center lg:text-left">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-navy text-white text-xs sm:text-sm font-bold">
                젊은 기술, 정직한 <span className="text-brand-light">서비스</span>
              </span>
            </div>

            {/* h1 은 서비스명 한 줄만. (검색엔진이 페이지 주제를 h1 로 판단하므로 슬로건과 섞지 않는다) */}
            <div>
              <h1 className="text-[14px] sm:text-[17px] font-bold text-brand mb-1.5 sm:mb-2">하수구·싱크대·변기 막힘, 수전·변기 교체, 배관 설비</h1>
              <p className="text-[25px] sm:text-[40px] lg:text-[44px] font-black leading-[1.2] text-navy">
                {s.tagline}
                <br /> <span className="text-brand">준픽스 종합설비</span>
              </p>
            </div>

            <p className="text-[17px] sm:text-xl text-ink font-semibold">
              작은 문제도 <span className="text-brand font-bold">끝까지 책임집니다!</span>
            </p>

            {/* 체크 목록: 배경 없이 글자와 체크 아이콘만 */}
            <ul className="flex flex-wrap gap-x-5 gap-y-2 max-w-lg">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 text-[16px] sm:text-lg font-semibold text-navy">
                  <CheckIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
              <a href={telHref(s.phoneNumber)} data-track="call_click" className="btn-primary px-6 py-3 sm:py-3.5 text-base sm:text-lg">
                <Phone className="w-5 h-5" />
                {s.phoneNumber}
              </a>
              {s.kakaoTalkUrl && (
                <a href={s.kakaoTalkUrl} target="_blank" rel="noopener noreferrer" data-track="kakao_click" className="btn-kakao px-6 py-3 sm:py-3.5 text-base">
                  <MessageCircle className="w-5 h-5" />
                  카카오톡 상담
                </a>
              )}
            </div>
          </div>

          {/* 캐릭터: 하단 정보 띠 위에 서 있도록 아래 여백 없이 붙인다 */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 sm:mt-6 lg:mt-0">
            <div className="relative w-[210px] h-[220px] sm:w-[300px] sm:h-[320px] lg:w-[400px] lg:h-[440px]">
              <Image src={image} alt={`${s.siteName} 기술자`} fill className="object-contain object-bottom" priority sizes="(max-width: 640px) 210px, (max-width: 1024px) 300px, 400px" />
            </div>
          </div>
        </div>
      </div>

      {/* 하단 정보 띠 */}
      <div className="relative bg-navy text-white">
        <div className="container-x py-2.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-8 text-sm">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-light" />
            {s.businessHours}
          </span>
          <a href={telHref(s.phoneNumber)} data-track="call_click" className="flex items-center gap-2 font-bold">
            <Phone className="w-4 h-4 text-brand-light" />
            {s.phoneNumber}
          </a>
          {s.kakaoTalkUrl && (
            <a href={s.kakaoTalkUrl} target="_blank" rel="noopener noreferrer" data-track="kakao_click" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#FEE500]" />
              카카오톡 상담문의
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
