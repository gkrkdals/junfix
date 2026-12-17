import { NextResponse, type NextRequest } from 'next/server';

// www 로 들어온 요청은 www 없는 대표 주소로 넘긴다.
// 같은 페이지가 두 주소(www / 비 www)로 검색엔진에 잡히는 것을 막기 위함이다.
export function middleware(request: NextRequest) {
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
  if (!host.startsWith('www.')) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  return NextResponse.redirect(`https://${host.slice(4)}${pathname}${search}`, 308);
}

export const config = {
  // 정적 파일과 헬스체크성 경로는 건드리지 않는다
  matcher: ['/((?!_next/|api/|uploads/|images/).*)'],
};
