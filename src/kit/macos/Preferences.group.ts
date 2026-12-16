import type { KitGroup } from '../types';
import { Demo as Preferences } from './Preferences';
import { Demo as PopupButton } from './PopupButton';
import { Demo as SegmentedControl } from './SegmentedControl';
import { Demo as Inspector } from './Inspector';
export default {
  platform: 'macos',
  group: '설정 · 편집',
  order: 2,
  items: [
    {
      id: 'preferences',
      name: '설정 창',
      english: 'Preferences',
      description: '학습 카드의 서체를 바로 바꾼다.',
      behavior: ['슬라이더로 크기를 조정한다.', '체크하면 굵게 표시한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '설정 창 컴포넌트를 만들어 주세요. 학습 카드의 서체를 바로 바꾼다.',
      source: 'macos/Preferences.tsx',
      Demo: Preferences,
    },
    {
      id: 'popup-button',
      name: '팝업 버튼',
      english: 'Popup Button',
      description: '현재 선택한 정렬 기준을 표시한다.',
      behavior: ['목록에서 하나만 고른다.', '새 기준으로 즉시 정렬한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '팝업 버튼 컴포넌트를 만들어 주세요. 현재 선택한 정렬 기준을 표시한다.',
      source: 'macos/PopupButton.tsx',
      Demo: PopupButton,
    },
    {
      id: 'segmented-control',
      name: '세그먼트 컨트롤',
      english: 'Segmented Control',
      description: '편집기 보기 방식을 바꾼다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '세그먼트 컨트롤 컴포넌트를 만들어 주세요. 편집기 보기 방식을 바꾼다.',
      source: 'macos/SegmentedControl.tsx',
      Demo: SegmentedControl,
    },
    {
      id: 'inspector',
      name: '검사기 패널',
      english: 'Inspector',
      description: '선택한 글자의 속성을 나란히 편집한다.',
      behavior: ['패널을 접어도 값을 유지한다.', '입력 즉시 본문에 반영한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '검사기 패널 컴포넌트를 만들어 주세요. 선택한 글자의 속성을 나란히 편집한다.',
      source: 'macos/Inspector.tsx',
      Demo: Inspector,
    },
  ],
} satisfies KitGroup;
