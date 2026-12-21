import type { KitGroup } from '../types';
import { Demo as FilterChipsDemo } from './FilterChips';
import { Demo as ComboboxDemo } from './Combobox';

// WSDS 0.1.4 명세(design-system docs/03-components)와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'macos',
  group: '선택 · 입력',
  order: 17,
  items: [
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
      source: 'macos/FilterChips.tsx',
      Demo: FilterChipsDemo,
    },
    {
      id: 'combo-box',
      name: '콤보 상자',
      english: 'NSComboBox',
      description: '입력하면서 많은 선택지(15개 이상)를 좁혀 하나를 고른다.',
      behavior: ['입력할 때마다 목록을 좁힌다.', '↑↓로 이동, Enter로 선택, Esc로 닫고 이전 값으로.', '맞는 항목이 없으면 안내한다.'],
      specs: [
        { value: '15+', label: '선택지' },
        { value: '240', label: '목록 최대 높이' },
      ],
      a11y: ['role combobox + listbox, aria-activedescendant.', '결과 개수를 알린다.'],
      prompt: '출발 도시 콤보 상자: 입력으로 18개 도시를 좁히고 키보드로 선택.',
      board: '콤보박스',
      source: 'macos/Combobox.tsx',
      Demo: ComboboxDemo,
    },
  ],
} satisfies KitGroup;
