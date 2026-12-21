import type { KitGroup } from '../types';
import { Demo as BadgeIconsDemo } from './BadgeIcons';
import { Demo as SkeletonDemo } from './Skeleton';
import { Demo as CarouselDemo } from './Carousel';

// WSDS 0.1.7 명세(입력·탐색·표시)와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'web',
  group: '입력 · 탐색 · 표시',
  order: 19,
  items: [
    {
      id: 'badge-icons',
      name: '아이콘 버튼 · 배지',
      english: 'Icon button / Badge',
      description: '좁은 툴바의 아이콘 버튼과 새 소식 개수 배지. 즐겨찾기는 켬·끔 아이콘 버튼.',
      behavior: [
        '배지는 0이면 숨기고 99를 넘으면 99+.',
        '해당 화면을 열면(누르면) 배지가 사라진다.',
        '토글 아이콘은 채움과 색 두 가지로 상태를 보인다.',
        '데스크톱은 툴팁으로 이름을 보인다.',
      ],
      specs: [
        {
          value: '99+',
          label: '최대 표시',
        },
        {
          value: '44~48',
          label: '누를 영역',
        },
      ],
      a11y: ['아이콘 버튼마다 aria-label, 토글은 aria-pressed.', '배지 개수는 버튼 이름에 합쳐 읽힌다.'],
      prompt: '받은 편지함 툴바: 메일(5)·알림(99+)·업데이트 점 배지, 즐겨찾기 토글, 새 메일 쓰기 강조 아이콘 버튼.',
      board: '배지',
      source: 'web/BadgeIcons.tsx',
      Demo: BadgeIconsDemo,
    },
    {
      id: 'skeleton',
      name: '스켈레톤 로딩',
      english: 'Skeleton',
      description: '불러오는 동안 최종 목록과 같은 크기의 회색 자리를 먼저 보이고, 실패하면 다시 시도로 바꾼다.',
      behavior: ['최종 내용과 같은 크기로 그려 교체 때 흔들리지 않는다.', '오래 걸리면 오류와 다시 시도로 바꾼다.', '움직임 줄이기 설정에서 흐름 효과를 끈다.'],
      specs: [
        {
          value: '300ms',
          label: '이하면 생략',
        },
        {
          value: '10초',
          label: '오류 전환',
        },
      ],
      a11y: ['영역에 aria-busy, "불러오는 중"을 한 번 알림.', '회색 모양은 읽히지 않게 숨김.'],
      prompt: '팀원 목록 3줄 스켈레톤(아바타 원+두 줄 막대) → 이름·팀 표시, 느린 응답이면 다시 시도.',
      board: '스켈레톤',
      source: 'web/Skeleton.tsx',
      Demo: SkeletonDemo,
    },
    {
      id: 'carousel',
      name: '가로 넘김 목록',
      english: 'Carousel',
      description: '같은 종류 카드를 옆으로 넘겨 본다. 다음 카드 일부가 보여 넘길 수 있음을 알린다.',
      behavior: ['자동 넘김 없음.', '이전·다음 버튼과 스와이프, 스크롤 스냅.', '처음·끝에서는 해당 버튼을 끈다.'],
      specs: [
        {
          value: '1.2~3',
          label: '한 화면 카드 수',
        },
        {
          value: '없음',
          label: '자동 넘김',
        },
      ],
      a11y: ['region aria-roledescription="carousel", 각 카드 "2 / 5".', '움직임 줄이기 시 즉시 이동.'],
      prompt: '추천 학습 가로 카드 5개: 아이콘·제목·설명, 오른쪽 위 이전·다음 버튼.',
      board: '캐러셀',
      source: 'web/Carousel.tsx',
      Demo: CarouselDemo,
    },
  ],
} satisfies KitGroup;
