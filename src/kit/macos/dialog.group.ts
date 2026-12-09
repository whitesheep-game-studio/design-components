import type { KitGroup } from '../types';
import { Demo as SheetDemo } from './Sheet';

export default {
  platform: 'macos',
  group: '시트 · 알림',
  order: 3,
  items: [
    {
      id: 'sheet',
      name: '시트',
      english: 'Sheet',
      description: '창에 붙어 뜨는 모달. 그 창의 작업만 막고 다른 창은 그대로 쓸 수 있다. 저장·내보내기처럼 창 하나에 속한 일에 쓴다.',
      behavior: [
        '버튼은 오른쪽 정렬이고 주 동작이 가장 오른쪽, 취소가 그 왼쪽이다.',
        'Return 은 주 동작, Esc 와 ⌘. 은 취소를 실행한다.',
        '열리면 시트 안 첫 입력 칸에 초점이 가고, 닫히면 부른 버튼으로 돌아온다.',
        '시트 뒤 창은 옅게 어두워지고 눌리지 않는다.',
      ],
      specs: [
        { value: '420', label: '폭' },
        { value: '12', label: '모서리' },
        { value: '20', label: '안쪽 여백' },
        { value: '30', label: '버튼 높이' },
      ],
      a11y: [
        'role="dialog" 와 aria-modal, 제목을 aria-labelledby 로 잇는다.',
        'Tab 초점은 시트 안에서만 돈다.',
        '주 버튼 문구는 「확인」 대신 실제 동작(내보내기·저장)으로 쓴다.',
      ],
      variants: ['입력 포함', '확인만', '위험 동작', '진행 표시'],
      prompt: '툴바의 「내보내기…」를 누르면 창에 붙는 시트: 제목 + 한 줄 설명, 이름·형식 입력 칸(라벨 오른쪽 정렬), 버튼은 오른쪽 정렬로 취소 · 내보내기(주 색). Return 은 내보내기, Esc 는 취소.',
      board: '시트',
      source: 'macos/Sheet.tsx',
      Demo: SheetDemo,
    },
  ],
} satisfies KitGroup;
