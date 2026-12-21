import type { KitGroup } from '../types';
import { Demo as SwitchDemo } from './Switch';
import { Demo as SliderDemo } from './Slider';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'web',
  group: '선택 · 입력',
  order: 11,
  items: [
    {
      id: 'switch',
      name: '스위치',
      english: 'Switch',
      description: '설정 하나를 저장 버튼 없이 즉시 켜고 끈다.',
      behavior: ['누르면 바로 적용된다.', '적용에 시간이 걸리면 썸이 깜빡이고 입력을 잠근다.', '관리자가 고정한 설정은 비활성과 이유를 함께 보인다.'],
      specs: [
        {
          value: '40',
          label: '기본 높이',
        },
        {
          value: '52×32',
          label: '트랙',
        },
      ],
      a11y: ['role="switch"와 aria-checked.', '레이블은 상태가 아닌 설정 이름이다.', 'Space로 전환한다.'],
      variants: ['기본', '설명 포함', '비활성'],
      prompt: '알림 설정을 스위치로: 설정 이름+설명 왼쪽, 스위치 오른쪽, 즉시 적용, role=switch.',
      board: '스위치',
      source: 'web/Switch.tsx',
      Demo: SwitchDemo,
    },
    {
      id: 'slider',
      name: '슬라이더',
      english: 'Slider',
      description: '범위 안의 값을 끌어서 대략적으로 고른다. 정확한 값은 옆 숫자 입력으로 맞춘다.',
      behavior: ['끄는 동안 현재 값을 바로 보인다.', '범위 슬라이더는 최솟값이 최댓값을 넘지 않는다.', '숫자 입력과 값을 서로 맞춘다.'],
      specs: [
        {
          value: '40',
          label: '기본 높이',
        },
        {
          value: '120',
          label: '최소 폭',
        },
      ],
      a11y: ['네이티브 range 입력과 aria-valuetext(단위 포함).', '화살표·PageUp/Down·Home/End로 조정한다.'],
      variants: ['연속', '범위'],
      prompt: '음량 슬라이더(0~100, 현재 값 표시)와 가격 범위 슬라이더(두 썸+숫자 입력 2개).',
      board: '슬라이더',
      source: 'web/Slider.tsx',
      Demo: SliderDemo,
    },
  ],
} satisfies KitGroup;
