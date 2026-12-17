'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronRight, MapPin } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';
import CaseDetailModal from '@/components/CaseDetailModal';

/** 랜딩페이지의 관련 작업 사례 카드. 누르면 메인과 같은 사례 상세 창이 열린다. */
export default function LandingCases({ cases }: { cases: CaseStudy[] }) {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cases.slice(0, 6).map((c) => {
          const thumb = c.afterImageUrl || c.beforeImageUrl || c.processImages[0];
          return (
            <button
              key={c.id}
              onClick={() => setSelected(c)}
              className="text-left rounded-2xl border border-slate-200 overflow-hidden bg-white hover:border-brand hover:shadow-md transition"
            >
              {thumb && (
                <div className="relative aspect-[4/3] bg-slate-100">
                  <Image src={thumb} alt={`${c.title} 작업 사진`} fill className="object-cover" sizes="(max-width: 640px) 100vw, 360px" />
                </div>
              )}
              <div className="p-4">
                {c.region && (
                  <div className="text-[12px] text-muted flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {c.region}
                  </div>
                )}
                <h3 className="card-title mt-1 line-clamp-2">{c.title}</h3>
                {c.symptom && <p className="card-desc mt-1 line-clamp-2">{c.symptom}</p>}
                <div className="mt-2 text-[13px] text-brand font-bold flex items-center gap-0.5">
                  자세히 보기 <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
      {selected && <CaseDetailModal caseStudy={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
