// 서비스별 랜딩페이지 정의 (/services/<slug>).
// 광고 그룹·검색어와 1:1 로 맞추기 위한 페이지라 구성은 코드에서 고정한다.
// 전화번호·출동 지역·가격·작업 사례·후기는 관리자 데이터에서 읽어 와 자동으로 반영된다.
// 클라이언트 컴포넌트도 import 하므로 서버 전용 모듈을 넣지 않는다.

import type { CaseStudy, PricingItem, ServiceItem } from '@/lib/types';
import { casesForService } from '@/lib/cases';

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingPage {
  slug: string;
  /** 페이지 제목(h1)이자 광고 그룹 이름 */
  title: string;
  /** 상단 메뉴에 쓰는 짧은 이름. 없으면 title */
  navLabel?: string;
  /** 메인 서비스 카드 아이콘 (ServiceIcon 이름) */
  iconName: string;
  /** 제목 아래 한 줄 */
  headline: string;
  /** 세부 서비스 (사장님 확정 목록) */
  subServices: string[];
  intro: string;
  symptoms: string[];
  causes: string[];
  inspection: string;
  process: string[];
  equipment: string[];
  faqs: LandingFaq[];
  /** 검색 결과 설명문. 뒤에 지역·전화번호가 붙는다. */
  metaDescription: string;
  keywords: string[];
  /** 관리자 '서비스' 중 이 페이지와 연결되는 항목의 slug */
  serviceSlugs: string[];
  /** 작업 사례 제목·증상에 이 단어가 있으면 이 페이지 사례로 본다. 비어 있으면 연결된 서비스의 사례 전부. */
  caseKeywords: string[];
  /** 작업비용 항목명에 이 단어가 있으면 이 페이지에 보여준다 */
  pricingKeywords: string[];
  pricingExclude?: string[];
}

const COST_FAQ: LandingFaq = {
  q: '비용은 언제 알 수 있나요?',
  a: '전화나 문자로 증상을 알려주시면 예상 비용을 먼저 안내해 드립니다. 현장에서는 원인을 확인한 뒤 작업 내용과 비용을 설명드리고 작업을 시작합니다.',
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: 'drain-clog',
    iconName: 'Drain',
    title: '하수구 막힘',
    headline: '역류, 악취, 물 빠짐 불량까지 원인을 확인하고 해결합니다',
    subServices: ['하수구 역류', '배수구 막힘', '악취', '배수 불량'],
    intro:
      '욕실·베란다·다용도실 하수구가 막히면 물이 고이고 냄새가 올라옵니다. 막힌 위치와 원인을 먼저 확인한 뒤, 원인에 맞는 장비로 배관 안쪽 이물질을 제거합니다.',
    symptoms: [
      '물이 천천히 빠지거나 아예 내려가지 않음',
      '배수구에서 물이 역류하거나 거품이 올라옴',
      '하수구에서 냄새가 계속 올라옴',
      '세탁기 배수 때 베란다 바닥으로 물이 넘침',
    ],
    causes: [
      '머리카락, 비누 찌꺼기, 물때가 배관 안쪽에 쌓임',
      '이물질이 트랩이나 배관 굴곡부에 걸림',
      '세탁 찌꺼기와 먼지가 배수관에 뭉침',
      '배관 노후 또는 이음부 이상',
    ],
    inspection:
      '배수 상태와 냄새가 올라오는 위치를 확인하고, 필요하면 배관 내시경으로 막힌 위치와 원인을 확인합니다. 원인과 예상 비용을 먼저 안내한 뒤 작업합니다.',
    process: [
      '현장 방문 및 증상 확인',
      '내시경 또는 배수 테스트로 막힌 위치 확인',
      '원인에 맞는 장비로 이물질 제거',
      '물을 흘려보내 배수 상태 확인',
      '작업 부위 정리 및 관리 방법 안내',
    ],
    equipment: ['배관 내시경', '플렉스샤프트', '전동 스프링 관통기', '습식 석션기'],
    faqs: [
      COST_FAQ,
      {
        q: '하수구 냄새만 나는데도 점검이 되나요?',
        a: '네. 냄새는 배관 안쪽에 쌓인 찌꺼기나 트랩 이상에서 올라오는 경우가 많습니다. 냄새가 나는 위치와 배수 상태를 함께 확인해 원인을 안내해 드립니다.',
      },
      {
        q: '뚫어도 자꾸 다시 막히는데 왜 그런가요?',
        a: '막힌 부분만 뚫리고 배관 벽면에 찌꺼기가 남아 있으면 다시 막히기 쉽습니다. 내시경으로 배관 상태를 확인하고, 필요하면 고압세척을 함께 안내해 드립니다.',
      },
    ],
    metaDescription: '하수구 역류, 배수구 막힘, 악취, 배수 불량을 배관 내시경으로 원인부터 확인하고 해결합니다.',
    keywords: ['하수구막힘', '하수구역류', '배수구막힘', '하수구냄새', '하수구뚫는곳'],
    serviceSlugs: ['drain-sink'],
    caseKeywords: ['하수구', '배수구', '화장실', '욕실', '베란다', '역류'],
    pricingKeywords: ['하수구', '욕실'],
  },
  {
    slug: 'sink-clog',
    iconName: 'Sink',
    title: '싱크대 막힘',
    headline: '기름때와 음식물로 막힌 주방 배수관을 뚫어 드립니다',
    subServices: ['주방 배수관 막힘', '기름때', '싱크대 역류'],
    intro:
      '싱크대는 기름과 음식물 찌꺼기가 배관 안에서 굳으면서 서서히 막힙니다. 하부 배수관부터 벽 속 배관까지 막힌 위치를 확인하고 굳은 기름때를 제거합니다.',
    symptoms: [
      '싱크대 물이 천천히 내려가거나 고임',
      '물을 내리면 다른 배수구나 바닥으로 역류함',
      '싱크대에서 음식물 썩는 냄새가 올라옴',
      '싱크대 하부에서 물이 새거나 꾸르륵 소리가 남',
    ],
    causes: [
      '기름과 음식물 찌꺼기가 굳어 관이 좁아짐',
      '배관 굴곡부에 찌꺼기가 쌓임',
      '하부 주름관이 처지거나 손상됨',
      '오래된 배관 안쪽에 기름때가 두껍게 붙음',
    ],
    inspection:
      '싱크대 하부 배수관과 주름관 상태를 확인하고, 필요하면 배관 내시경으로 막힌 위치를 확인합니다. 원인과 예상 비용을 먼저 안내한 뒤 작업합니다.',
    process: [
      '현장 방문 및 증상 확인',
      '하부 배수관 분리 후 막힌 위치 확인',
      '원인에 맞는 장비로 기름때·이물질 제거',
      '통수 확인, 필요 시 주름관 교체',
      '작업 부위 정리 및 관리 방법 안내',
    ],
    equipment: ['배관 내시경', '플렉스샤프트', '전동 스프링 관통기', '습식 석션기'],
    faqs: [
      COST_FAQ,
      {
        q: '식당이나 상가 주방도 작업하나요?',
        a: '네. 가정집뿐 아니라 식당·상가 주방 배수관도 작업합니다. 사용량이 많은 주방은 배관 고압세척을 함께 안내해 드릴 수 있습니다.',
      },
      {
        q: '싱크대가 다시 막히지 않게 하려면 어떻게 해야 하나요?',
        a: '기름은 배수구에 붓지 말고 닦아서 버리시고, 거름망으로 음식물 찌꺼기를 걸러 주시면 좋습니다. 작업 후 현장 상태에 맞는 관리 방법을 안내해 드립니다.',
      },
    ],
    metaDescription: '싱크대 막힘, 주방 배수관 기름때, 싱크대 역류를 원인부터 확인하고 해결합니다.',
    keywords: ['싱크대막힘', '싱크대역류', '주방배수관막힘', '싱크대뚫는곳', '싱크대기름때'],
    serviceSlugs: ['drain-sink'],
    caseKeywords: ['싱크대', '주방', '기름'],
    pricingKeywords: ['싱크대 막힘', '싱크대막힘'],
  },
  {
    slug: 'toilet-clog',
    iconName: 'Toilet',
    title: '변기 막힘',
    headline: '휴지 막힘부터 이물질 제거, 변기 탈거 작업까지',
    subServices: ['이물질 제거', '석션', '변기 탈거'],
    intro:
      '변기는 막힌 원인에 따라 작업 방법이 달라집니다. 휴지로 막힌 단순 막힘인지, 이물질이 걸린 것인지 확인하고 관통기·석션 장비로 해결합니다. 필요한 경우 변기를 탈거해 이물질을 꺼냅니다.',
    symptoms: [
      '물을 내려도 내려가지 않고 차오름',
      '물티슈, 칫솔, 장난감 등 이물질을 빠뜨림',
      '물이 내려가긴 하지만 평소보다 느림',
      '뚫어뻥으로 해도 해결되지 않음',
    ],
    causes: [
      '휴지나 물티슈가 뭉쳐서 트랩에 걸림',
      '단단한 이물질이 변기 안쪽이나 하부 배관에 걸림',
      '변기 아래 배관에 오물이 쌓임',
      '배관 구배나 노후로 인한 흐름 불량',
    ],
    inspection:
      '단순 막힘인지 이물질이 걸린 것인지 먼저 확인합니다. 변기 탈거가 필요한 경우에는 작업 내용과 비용을 먼저 안내한 뒤 진행합니다.',
    process: [
      '막힘 정도와 변기 상태 확인',
      '관통기·석션 장비로 막힘 해소',
      '필요 시 변기 탈거 후 이물질 제거',
      '변기 재설치 후 누수·수평 확인',
      '물 내림 확인 및 정리',
    ],
    equipment: ['변기 관통기', '변기 석션기', '배관 내시경', '수평계'],
    faqs: [
      COST_FAQ,
      {
        q: '이물질을 빠뜨렸는데 변기를 꼭 뜯어야 하나요?',
        a: '석션 장비로 꺼낼 수 있는 경우가 많습니다. 이물질이 깊이 걸려 꺼내기 어려울 때만 변기를 탈거하며, 탈거가 필요하면 비용을 먼저 안내해 드립니다.',
      },
      {
        q: '막혔을 때 물을 계속 내려도 되나요?',
        a: '물이 차오른 상태에서 계속 내리면 넘칠 수 있습니다. 물 내림을 멈추고 연락 주시면 증상에 맞게 안내해 드립니다.',
      },
    ],
    metaDescription: '변기 막힘, 이물질 제거, 석션, 변기 탈거 작업. 막힌 원인을 확인하고 비용을 먼저 안내합니다.',
    keywords: ['변기막힘', '변기뚫는곳', '변기이물질', '변기석션', '변기탈거'],
    serviceSlugs: ['toilet'],
    caseKeywords: ['막힘', '이물질', '석션', '탈거'],
    pricingKeywords: ['변기 막힘', '변기막힘'],
  },
  {
    slug: 'urinal-clog',
    iconName: 'Toilet',
    title: '소변기 막힘',
    headline: '소변기 배수 불량과 요석으로 좁아진 배관을 해결합니다',
    subServices: ['소변기 배수 불량', '요석 제거'],
    intro:
      '소변기는 배관 안쪽에 요석이 굳으면서 물 빠짐이 느려지고 냄새가 심해집니다. 상가·사무실·식당 화장실 소변기의 막힌 위치를 확인하고 요석과 이물질을 제거합니다.',
    symptoms: [
      '소변기 물이 천천히 빠지거나 고여 있음',
      '물을 내리면 넘치거나 바닥으로 샘',
      '화장실에서 지린내가 계속 남',
      '여러 대의 소변기가 함께 느리게 빠짐',
    ],
    causes: [
      '배관 안쪽에 요석이 굳어 관이 좁아짐',
      '담배꽁초, 휴지 등 이물질이 트랩에 걸림',
      '소변기 하부 배관에 찌꺼기가 쌓임',
      '오래된 배관의 흐름 불량',
    ],
    inspection:
      '소변기 한 대의 문제인지 연결된 배관 전체의 문제인지 먼저 확인합니다. 필요하면 배관 내시경으로 요석이 쌓인 구간을 확인하고, 작업 범위와 비용을 안내합니다.',
    process: [
      '배수 상태와 막힌 위치 확인',
      '트랩과 하부 배관의 이물질 제거',
      '필요 시 소변기를 분리해 배관 안쪽 요석 제거',
      '소변기 재설치 후 누수 확인',
      '물 내림 확인 및 정리',
    ],
    equipment: ['배관 내시경', '플렉스샤프트', '전동 스프링 관통기', '습식 석션기'],
    faqs: [
      COST_FAQ,
      {
        q: '요석은 왜 생기나요?',
        a: '소변 성분이 배관 안쪽에 돌처럼 굳은 것이 요석입니다. 사용량이 많은 상가·사무실 화장실에서 잘 생기며, 쌓일수록 배관이 좁아져 물 빠짐이 느려집니다.',
      },
      {
        q: '영업 중인 매장도 작업할 수 있나요?',
        a: '네. 상담 때 원하시는 시간을 알려주시면 영업에 지장이 적은 시간으로 방문 일정을 맞춰 드립니다.',
      },
    ],
    metaDescription: '소변기 막힘, 소변기 배수 불량, 요석 제거. 상가·사무실 화장실 소변기 배관을 원인부터 확인합니다.',
    keywords: ['소변기막힘', '소변기배수불량', '요석제거', '소변기뚫는곳'],
    serviceSlugs: ['drain-sink', 'toilet'],
    caseKeywords: ['소변기', '요석'],
    pricingKeywords: ['소변기'],
  },
  {
    slug: 'replacement',
    iconName: 'Wrench',
    title: '욕실·주방 교체 및 설치',
    navLabel: '교체·설치',
    headline: '변기·세면대·수전 교체와 부속품 교체',
    subServices: ['변기 교체', '세면대 교체', '수전 교체', '부속품 교체'],
    intro:
      '오래 써서 물이 새거나 흔들리는 변기·세면대·수전을 새 제품으로 교체합니다. 수리로 해결되는지 교체가 필요한지 먼저 확인하고, 부속품만 바꿔도 되는 경우에는 부속 교체로 안내해 드립니다.',
    symptoms: [
      '수전에서 물이 계속 똑똑 떨어짐',
      '변기가 흔들리거나 바닥에서 물이 스며 나옴',
      '세면대가 흔들리거나 금이 감',
      '변기 물이 계속 흐르거나 물 내림이 약함',
    ],
    causes: [
      '수전 내부 카트리지나 패킹 마모',
      '변기 고정 볼트·플랜지 노후, 실리콘 마감 손상',
      '세면대 고정 부품과 배수관 연결부 노후',
      '변기 물탱크 부속 고장',
    ],
    inspection:
      '수압과 앵글밸브 상태, 하부 배관 연결 상태, 바닥 수평을 확인합니다. 수리로 해결되는지 교체가 필요한지 확인한 뒤 비용을 안내합니다.',
    process: [
      '누수 위치와 제품·부품 상태 확인',
      '수리 또는 교체 여부와 비용 안내',
      '기존 제품 철거',
      '새 제품 설치 및 배관 연결',
      '누수·수평 확인 후 실리콘 마감, 정리',
    ],
    equipment: ['수전 전용 렌치', '앵글밸브', '배수관 부속', '수평계', '실리콘 마감 도구'],
    faqs: [
      COST_FAQ,
      {
        q: '제품을 직접 사 두었는데 설치만 가능한가요?',
        a: '네. 준비하신 제품의 종류와 현장 사진을 문자나 카카오톡으로 보내 주시면 설치 가능 여부와 비용을 안내해 드립니다.',
      },
      {
        q: '꼭 통째로 교체해야 하나요?',
        a: '부속품만 바꿔도 해결되는 경우가 있습니다. 현장에서 상태를 확인하고 수리와 교체 중 맞는 방법을 안내해 드립니다.',
      },
    ],
    metaDescription: '변기 교체, 세면대 교체, 수전 교체, 부속품 교체. 수리와 교체 중 맞는 방법을 확인하고 안내합니다.',
    keywords: ['변기교체', '세면대교체', '수전교체', '수전수리', '변기부속교체'],
    serviceSlugs: ['faucet-basin', 'toilet'],
    caseKeywords: ['교체', '설치', '수전', '세면대', '부속'],
    pricingKeywords: ['수전', '세면대', '변기교체', '변기 교체'],
    pricingExclude: ['막힘'],
  },
  {
    slug: 'high-pressure-cleaning',
    iconName: 'Gauge',
    title: '배관 고압세척',
    navLabel: '고압세척',
    headline: '수직관·횡주관, 오수관, 하수관 안쪽을 고압으로 세척합니다',
    subServices: ['수직관·횡주관 세척', '오수관 세척', '하수관 세척'],
    intro:
      '뚫어도 금방 다시 막히는 배관은 안쪽 벽면에 기름때와 슬러지가 두껍게 쌓여 있는 경우가 많습니다. 고압세척으로 배관 안쪽을 씻어 내고, 세척 전후를 내시경으로 확인합니다. 아파트·상가·식당 배관 모두 작업합니다.',
    symptoms: [
      '여러 곳에서 동시에 배수가 느림',
      '막힘을 뚫어도 얼마 지나지 않아 다시 막힘',
      '배관에서 냄새가 계속 올라옴',
      '오래된 건물 배관을 정기 관리하고 싶음',
    ],
    causes: [
      '배관 안쪽에 기름때와 슬러지가 두껍게 쌓임',
      '물때가 굳어 관이 좁아짐',
      '메인 배관까지 이물질이 축적됨',
    ],
    inspection:
      '배관 내시경으로 이물질이 쌓인 구간과 배관 상태를 확인합니다. 배관 길이와 상태에 따라 작업 범위와 비용이 달라지므로 현장에서 견적을 안내합니다.',
    process: [
      '배관 내시경으로 상태 확인',
      '작업 범위와 견적 안내',
      '고압세척기 또는 플렉스샤프트로 내부 세척',
      '세척 후 내시경으로 결과 확인',
      '작업 부위 정리 및 관리 주기 안내',
    ],
    equipment: ['고압세척기', '회전 노즐', '배관 내시경', '플렉스샤프트'],
    faqs: [
      {
        q: '견적은 어떻게 받나요?',
        a: '배관 길이와 상태에 따라 작업 범위가 달라져 현장 확인 후 견적을 안내합니다. 건물 종류와 증상을 먼저 알려주시면 상담이 빨라집니다.',
      },
      {
        q: '일반 막힘 작업과 무엇이 다른가요?',
        a: '막힘 작업은 막힌 지점을 뚫어 물길을 여는 작업이고, 고압세척은 배관 안쪽 벽면에 붙은 기름때와 슬러지를 씻어 내는 작업입니다. 반복해서 막히는 배관에 맞는 방법입니다.',
      },
      {
        q: '아파트 공용 배관이나 상가 건물도 가능한가요?',
        a: '네. 아파트 단지 오수관, 상가·식당 메인 배관 작업을 합니다. 관리사무소나 건물 관리자와 일정을 맞춰 진행합니다.',
      },
    ],
    metaDescription: '수직관·횡주관, 오수관, 하수관 고압세척. 내시경으로 배관 상태를 확인하고 세척 결과까지 보여드립니다.',
    keywords: ['배관고압세척', '하수관세척', '오수관세척', '횡주관세척', '수직관세척', '배관스케일링'],
    serviceSlugs: ['high-pressure'],
    caseKeywords: [],
    pricingKeywords: ['고압'],
  },
  {
    slug: 'leak-detection-pipe',
    iconName: 'Search',
    title: '누수탐지 및 배관 공사',
    navLabel: '누수·배관',
    headline: '누수 지점을 찾고 배관 교체·보수까지 한 번에',
    subServices: ['누수탐지', '배관 교체', '배관 보수'],
    intro:
      '아래층 천장에 물이 새거나 수도요금이 갑자기 늘었다면 배관 누수를 의심해야 합니다. 탐지 장비로 누수 지점을 찾고, 손상된 배관의 교체와 보수까지 이어서 진행합니다.',
    symptoms: [
      '아래층 천장에 물자국이 생기거나 물이 떨어짐',
      '수도 사용량이 갑자기 늘어남',
      '바닥이나 벽이 눅눅하고 곰팡이가 생김',
      '물을 쓰지 않는데도 계량기가 돌아감',
    ],
    causes: [
      '오래된 급수·온수 배관의 부식이나 파손',
      '배관 이음부 불량 또는 연결부 헐거움',
      '욕실 방수층 손상',
      '보일러 배관 누수',
    ],
    inspection:
      '배관 압력 검사와 청음식 탐지기, 열화상 카메라 등으로 누수 지점을 찾습니다. 탐지 결과와 공사 범위, 비용을 안내한 뒤 수리합니다.',
    process: [
      '누수 증상과 배관 구조 확인',
      '압력 검사로 누수 배관 계통 확인',
      '탐지 장비로 누수 지점 확인',
      '누수 부위 배관 보수 또는 교체',
      '복구 후 재검사 및 결과 안내',
    ],
    equipment: ['청음식 누수탐지기', '가스식 누수탐지기', '배관 압력 게이지', '열화상 카메라', '배관 절단기'],
    faqs: [
      {
        q: '견적은 어떻게 받나요?',
        a: '누수 위치와 배관 상태에 따라 공사 범위가 달라져 현장 확인 후 견적을 안내합니다. 탐지 결과와 공사 범위, 비용을 설명드린 뒤 작업합니다.',
      },
      {
        q: '누수인지 아닌지 어떻게 확인하나요?',
        a: '집 안의 물을 모두 잠근 상태에서 수도 계량기가 돌아가면 누수 가능성이 높습니다. 아래층 천장 물자국이나 벽·바닥의 습기도 대표적인 신호입니다.',
      },
      {
        q: '탐지만 하고 공사는 나중에 해도 되나요?',
        a: '네. 탐지 결과와 필요한 공사 범위를 안내해 드리며, 공사 여부와 일정은 상담 후 정하시면 됩니다.',
      },
    ],
    metaDescription: '누수탐지, 배관 교체, 배관 보수. 탐지 장비로 누수 지점을 찾고 공사 범위와 비용을 안내합니다.',
    keywords: ['누수탐지', '누수공사', '배관교체', '배관보수', '아랫집누수', '배관공사'],
    serviceSlugs: ['leak-detection', '배관교체-및-보수'],
    caseKeywords: [],
    pricingKeywords: ['누수', '배관'],
  },
];

export function landingPath(slug: string): string {
  return `/services/${slug}`;
}

export function findLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((p) => p.slug === slug);
}

/** 이 페이지와 연결된 관리자 서비스 항목 */
export function servicesForLanding(page: LandingPage, services: ServiceItem[]): ServiceItem[] {
  return page.serviceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is ServiceItem => Boolean(s));
}

/** 연결된 서비스의 사례 중 제목·증상에 키워드가 있는 것만 고른다. */
export function casesForLanding(page: LandingPage, services: ServiceItem[], cases: CaseStudy[]): CaseStudy[] {
  const linked = servicesForLanding(page, services);
  const seen = new Set<number>();
  const pool: CaseStudy[] = [];
  for (const service of linked) {
    for (const c of casesForService(service, cases)) {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        pool.push(c);
      }
    }
  }
  if (page.caseKeywords.length === 0) return pool;
  return pool.filter((c) => {
    const text = `${c.title} ${c.symptom}`;
    return page.caseKeywords.some((k) => text.includes(k));
  });
}

export function pricingForLanding(page: LandingPage, pricing: PricingItem[]): PricingItem[] {
  const strip = (v: string) => v.replace(/\s/g, '');
  const include = page.pricingKeywords.map(strip);
  const exclude = (page.pricingExclude ?? []).map(strip);
  return pricing.filter((item) => {
    const name = strip(item.serviceName);
    return include.some((k) => name.includes(k)) && !exclude.some((k) => name.includes(k));
  });
}
