import type { KitGroup } from '../types';
import { Demo as ContentDialogDemo } from './ContentDialog';

export default {
  platform: 'windows',
  group: '대화상자 · 알림',
  order: 3,
  items: [
    {
      id: 'content-dialog',
      name: '대화상자',
      english: 'Content Dialog',
      description: '앱 창 가운데 뜨는 모달 대화상자. 되돌릴 수 없는 일이나 꼭 답해야 하는 질문에만 쓴다.',
      behavior: [
        '버튼은 왼쪽부터 주 동작 · 두 번째 동작 · 닫기 순서로 같은 폭으로 놓인다.',
        'Enter 는 주 동작, Esc 는 닫기 동작을 실행한다.',
        '열리면 주 동작 버튼에 초점이 가고, 닫히면 부른 곳으로 돌아온다.',
        '뒤 창은 옅은 스모크로 덮여 눌리지 않는다.',
      ],
      specs: [
        { value: '448', label: '최대 폭' },
        { value: '8', label: '모서리' },
        { value: '24', label: '안쪽 여백' },
        { value: '32', label: '버튼 높이' },
      ],
      a11y: [
        'role="dialog" 와 aria-modal, 제목은 aria-labelledby, 본문은 aria-describedby 로 잇는다.',
        'Tab 초점은 대화상자 안에서만 돈다.',
        '제목은 질문으로, 버튼은 「예/아니요」 대신 동작 이름(저장 · 저장 안 함)으로 쓴다.',
      ],
      variants: ['버튼 1개', '버튼 2개', '버튼 3개', '위험 확인', '입력 포함'],
      prompt: '창을 닫을 때 저장 확인 대화상자: 제목 「변경 내용을 저장할까요?」, 버튼은 왼쪽부터 저장(주 색) · 저장 안 함 · 취소, Enter 는 저장, Esc 는 취소. 뒤는 스모크 딤.',
      board: '컨펌',
      source: 'windows/ContentDialog.tsx',
      Demo: ContentDialogDemo,
    },
  ],
} satisfies KitGroup;
