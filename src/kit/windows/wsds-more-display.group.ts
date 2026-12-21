import type { KitGroup } from '../types';
import { Demo as DataTableDemo } from './DataTable';

// WSDS 0.1.4 명세(design-system docs/03-components)와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'windows',
  group: '목록 · 표시',
  order: 18,
  items: [
    {
      id: 'data-grid',
      name: '데이터 그리드',
      english: 'Data table',
      description: '여러 항목을 같은 열로 비교하고 정렬·선택한다. 숫자 열은 오른쪽 정렬.',
      behavior: [
        '머리글을 누르면 정렬, 다시 누르면 방향 전환.',
        '행 체크박스로 여러 행 선택, 머리글 체크는 모두 선택.',
        '선택 개수와 일괄 동작을 표 위에 둔다.',
      ],
      specs: [
        { value: '44', label: '행 높이' },
        { value: '오른쪽', label: '숫자 정렬' },
      ],
      a11y: ['th scope와 aria-sort.', '체크박스마다 행 이름이 담긴 라벨.'],
      prompt: '12월 작업 시간 표: 이름·팀·시간·상태 열, 시간 내림차순, 행 체크 선택과 선택 해제.',
      board: '데이터 표',
      source: 'windows/DataTable.tsx',
      Demo: DataTableDemo,
    },
  ],
} satisfies KitGroup;
