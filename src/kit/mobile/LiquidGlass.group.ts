import type { KitGroup } from '../types';
import { Demo as LiquidGlassDemo } from './LiquidGlass';

// Liquid Glass 스타일(선택). WSDS 0.3.0 semantic.material.* 와 docs/04-patterns/liquid-glass.md.
// 근거: Apple "Adopting Liquid Glass", HIG Materials(2025-09-09)·Color(2025-12-16). Apple 자산은 복사하지 않았다.
export default {
  platform: 'mobile',
  group: 'Liquid Glass',
  order: 17,
  items: [
    {
      id: 'liquid-glass',
      name: '리퀴드 글래스',
      english: 'Liquid Glass',
      description: '툴바·탭 막대 같은 기능 층만 뒤가 비치는 유리로 띄우고, 콘텐츠는 불투명하게 둔다. 컴포넌트가 glass 변형을 고를 때만 쓰는 선택 스타일이다.',
      behavior: [
        '유리는 기능 층(툴바, 탭 막대, 메뉴, 시트)에만. 콘텐츠 카드·목록·배경에는 쓰지 않는다.',
        '기본은 regular. clear는 사진·영상 위 컨트롤에만 쓰고, 뒤가 밝으면 35% 어두운 층을 깐다.',
        '강조색은 주 동작 하나의 배경에만(완료). 글자·아이콘은 단색으로 둔다.',
        '바 배경을 칠하지 않고, 바와 맞닿은 스크롤 가장자리만 흐리고 옅게 한다.',
        '투명도 줄이기·대비 높이기와 e-ink·고대비 테마에서는 같은 코드가 불투명 면이 된다.',
      ],
      specs: [
        { value: '0.62', label: '유리 불투명도' },
        { value: '16', label: '흐림(px)' },
        { value: '35%', label: '미디어 어둡게' },
        { value: '28', label: '가장자리(px)' },
      ],
      a11y: [
        '가장 밝은 배경과 가장 어두운 배경 위에서 모두 글자 4.5:1, 아이콘 3:1을 확인한다.',
        'prefers-reduced-transparency·prefers-contrast를 따르고, 아이콘 버튼마다 이름을 준다.',
        '유리 위에 유리를 겹치지 않는다.',
      ],
      variants: ['Regular', 'Clear', '투명도 줄이기'],
      prompt:
        'Liquid Glass 스타일: 툴바 버튼과 떠 있는 캡슐 탭 막대만 유리(surface 62% + blur 16 + saturate 1.8), 완료 버튼만 강조색 배경, 영상 위 재생 막대는 clear + 35% 어둡게, 투명도 줄이기면 불투명.',
      board: '머티리얼',
      source: 'mobile/LiquidGlass.tsx',
      Demo: LiquidGlassDemo,
    },
  ],
} satisfies KitGroup;
