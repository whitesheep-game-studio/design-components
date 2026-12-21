import type { KitGroup } from '../types';
import { Demo as SnackbarDemo } from './Snackbar';

// WSDS 0.1.4 명세(design-system docs/03-components)와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'macos',
  group: '알림 · 진행',
  order: 16,
  items: [
    {
      id: 'snackbar',
      name: '스낵바',
      english: 'Snackbar',
      description: '동작 결과를 알리고 되돌리기 같은 동작 하나를 잠시 제공한다. 동작이 없으면 Toast, 계속 보여야 하면 Banner.',
      behavior: ['동작이 있으면 최소 10초 보인다.', '포인터·초점이 머무르면 멈춘다.', '동작은 하나(실행 취소)뿐이다.', '되돌리면 원래 자리로 복구한다.'],
      specs: [
        { value: '48', label: '최소 높이' },
        { value: '10초', label: '표시 시간' },
        { value: '1', label: '동작 수' },
      ],
      a11y: ['role status, aria-live polite.', '사라진 뒤에도 같은 기능을 다른 곳(보관함)에 둔다.'],
      prompt: '목록에서 보관하면 하단에 "‘문서명’을 보관했어요 · 실행 취소" 스낵바, 10초, 마우스 올리면 멈춤.',
      board: '스낵바',
      source: 'macos/Snackbar.tsx',
      Demo: SnackbarDemo,
    },
  ],
} satisfies KitGroup;
