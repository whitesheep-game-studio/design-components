import type { KitGroup } from '../types';
import { Demo as SegmentedDemo } from './Segmented';
import { Demo as FilterChipsDemo } from './FilterChips';

// WSDS 0.1.4 명세(design-system docs/03-components)와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'web',
  group: '선택 · 입력',
  order: 17,
  items: [
    {
      id: 'segmented-control',
      name: '세그먼트 컨트롤',
      english: 'Segmented control',
      description: '2~5개 보기나 기간 중 하나를 즉시 전환한다. 제출 폼은 Radio, 큰 내용 전환은 Tabs.',
      behavior: ['항상 하나가 선택된다.', '누르면 바로 바뀌고 제출 버튼이 없다.', '화살표로 이동하며 선택한다.'],
      specs: [
        { value: '2~5', label: '선택지' },
        { value: '같은 폭', label: '세그먼트' },
      ],
      a11y: ['radiogroup/radio, 선택만 Tab 순서에.', '아이콘만 쓰면 이름을 준다.'],
      prompt: '공부 시간 요약: 일/주/월 세그먼트, 선택에 따라 합계 카드가 바로 바뀜.',
      board: '세그먼트 컨트롤',
      source: 'web/Segmented.tsx',
      Demo: SegmentedDemo,
    },
    {
      id: 'filter-chips',
      name: '필터 칩',
      english: 'Filter chips',
      description: '결과 목록을 여러 조건으로 좁힌다. 누르면 바로 반영되고 선택한 조건은 체크와 배경으로 보인다.',
      behavior: [
        '여러 개를 동시에 켤 수 있다.',
        '결과 개수 변화를 알린다.',
        '하나라도 켜져 있으면 모두 지우기를 보인다.',
        '결과가 없으면 조건을 줄이라고 안내한다.',
      ],
      specs: [
        { value: '32~40', label: '칩 높이' },
        { value: '2~7', label: '칩 수' },
      ],
      a11y: ['각 칩은 aria-pressed 토글 버튼.', '색만으로 선택을 구분하지 않는다(체크 표시).'],
      prompt: '상품 목록 위 필터 칩: 무료 배송·오늘 도착·할인 중, 다중 선택, 결과 개수와 모두 지우기.',
      board: '필터 칩',
      source: 'web/FilterChips.tsx',
      Demo: FilterChipsDemo,
    },
  ],
} satisfies KitGroup;
