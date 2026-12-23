import type { KitGroup } from '../types';
import { Demo as DetentSheetDemo } from './DetentSheet';
import { Demo as FlickCarouselDemo } from './FlickCarousel';
import { Demo as OriginMenuDemo } from './OriginMenu';
import { Demo as ShowcasePageDemo } from './ShowcasePage';

// WSDS 1.7.0 패턴(design-system docs/04-patterns/fluid-motion.md, focal-composition.md) 예제.
export default {
  platform: 'web',
  group: '유동 동작 · 초점 구성',
  order: 35,
  items: [
    {
      id: 'detent-sheet',
      name: "높이 단계 시트",
      english: "Detent sheet",
      description: "뒤 화면을 막지 않고 세 높이를 오가는 목록. 끌거나 던져서 바꾼다.",
      behavior: ["손을 1:1로 따라오고, 놓으면 관성으로 도착할 자리에서 가장 가까운 높이로 간다.", "움직이는 중에도 다시 잡아 반대로 보낼 수 있다.", "맨 위에서 더 끌면 저항한 뒤 돌아온다.", "손잡이를 누르거나 위아래 화살표로도 높이가 바뀐다."],
      specs: [{ value: "3단계", label: "낮게 · 중간 · 크게" }, { value: "10px", label: "끌기 판정" }, { value: "0.8 / 300ms", label: "던질 때 스프링" }],
      a11y: ["손잡이는 지금 높이를 이름에 담은 버튼이다.", "높이가 바뀌면 한 번 알린다.", "동작 줄이기에서는 이동 없이 바로 바뀐다."],
      prompt: "높이 단계 시트: 낮게(104px)·중간(절반)·크게 세 단계, 딤 없는 비모달. Pointer Events로 1:1 추적, 놓을 때 속도로 도착점을 예측해 단계를 고르고 스프링에 속도를 넘긴다. 움직이는 중에 다시 잡을 수 있고 끝에서는 저항. 손잡이 버튼과 화살표 키로도 같은 조작.",
      source: 'web/DetentSheet.tsx',
      Demo: DetentSheetDemo,
    },
    {
      id: 'flick-carousel',
      name: "던져 넘기기",
      english: "Flick carousel",
      description: "넘기는 세기만큼 카드가 나아가는 가로 목록.",
      behavior: ["천천히 끌면 한 장, 세게 넘기면 여러 장을 건너뛴다.", "양 끝에서는 저항하고 처음으로 돌지 않는다.", "세로로 움직이면 화면 스크롤에 맡긴다.", "「관성 예측 없이 비교」로 차이를 느껴 볼 수 있다."],
      specs: [{ value: "0.998", label: "감속률" }, { value: "0.55", label: "끝 저항" }, { value: "100ms", label: "속도 재는 구간" }],
      a11y: ["이전·다음 버튼으로 끌지 않고 넘긴다.", "지금 위치를 「2 / 8」로 알린다.", "동작 줄이기에서는 바로 바뀐다."],
      prompt: "던져 넘기는 캐러셀: 최근 100ms 움직임으로 속도를 재고, 현재 위치 + 속도/1000 × 0.998/0.002 로 도착점을 예측해 가장 가까운 카드로 스프링 이동. 양 끝은 저항. 이전·다음 버튼과 위치 표시를 함께 둔다.",
      source: 'web/FlickCarousel.tsx',
      Demo: FlickCarouselDemo,
    },
    {
      id: 'origin-menu',
      name: "누른 곳에서 열리는 메뉴",
      english: "Origin menu",
      description: "누른 버튼 모서리에서 커지고 같은 곳으로 돌아가는 메뉴와 눌림 반응.",
      behavior: ["카드는 닿는 순간 살짝 작아지고, 실행은 뗄 때 한다.", "메뉴는 누른 버튼 쪽 모서리에서 커진다.", "여는 중에 다시 누르면 그 자리에서 되돌아간다.", "삭제는 확인 창 대신 되돌리기를 준다."],
      specs: [{ value: "0.97", label: "누를 때 크기" }, { value: "1 / 350ms", label: "넘침 없는 스프링" }, { value: "48px", label: "줄 높이" }],
      a11y: ["버튼에 aria-haspopup=\"menu\"와 aria-expanded.", "위아래 화살표로 옮기고 Esc로 닫으면 버튼으로 돌아온다.", "목록 모양은 공통 드롭다운(ws-pop)을 쓴다."],
      prompt: "단어장 카드의 ⋮ 메뉴: 누른 버튼 모서리를 transform-origin으로 커지는 스프링(감쇠 1, 응답 350ms), 여는 중에 닫아도 현재 크기에서 되돌아간다. 항목은 고정·사본 만들기·삭제, 삭제 뒤에는 되돌리기.",
      source: 'web/OriginMenu.tsx',
      Demo: OriginMenuDemo,
    },
    {
      id: 'showcase-page',
      name: "앱 소개 화면",
      english: "Showcase page",
      description: "초점 하나와 여백으로 짠 소개 화면. 같은 상자를 늘어놓은 나쁜 예와 비교한다.",
      behavior: ["가장 큰 것은 첫 문장과 실제 화면 하나뿐이다.", "숫자와 기능 목록은 상자 없이 여백과 구분선으로 나눈다.", "이웃한 구역은 바탕이나 칸 나누기를 다르게 한다.", "막대는 구분선 대신 아래 가장자리만 흐려진다."],
      specs: [{ value: "1개", label: "초점" }, { value: "40/16", label: "제목과 본문" }, { value: "28−8=20", label: "겹친 모서리" }],
      a11y: ["제목 순서가 화면 순서와 같다.", "장식 그림은 보조기술에서 숨긴다.", "글자를 키워도 제목이 줄바꿈된다."],
      prompt: "앱 소개 화면: 한 줄 약속(40px)과 채운 버튼 하나 → 실제 화면 하나 크게 → 상자 없는 숫자 3개 → 바탕을 바꾼 2:3 비대칭 구역 → 구분선 목록 → 톤 버튼. 같은 크기 카드 격자는 쓰지 않는다. 색은 WSDS 테마 그대로.",
      source: 'web/ShowcasePage.tsx',
      Demo: ShowcasePageDemo,
      frame: 'browser',
      height: 640,
    },
  ],
} satisfies KitGroup;
