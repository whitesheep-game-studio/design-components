import type { KitGroup } from '../types';
import { Demo as ToastDemo } from './Toast';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'web',
  group: '알림 · 진행',
  order: 10,
  items: [
    {
      id: 'toast',
      name: '토스트',
      english: 'Toast',
      description: '동작 결과를 짧게 알리고 스스로 사라진다. 사용자가 할 일이 없을 때만 쓴다.',
      behavior: [
        '글자 수에 비례해 최소 4초 보인다.',
        '포인터나 초점이 머무르면 사라지지 않는다.',
        '한 번에 하나만 보이고 새 알림이 이전 것을 바꾼다.',
        '되돌리기가 필요하면 스낵바, 계속 알려야 하면 배너를 쓴다.',
      ],
      specs: [
        {
          value: '40',
          label: '기본 높이',
        },
        {
          value: '4s+',
          label: '노출',
        },
      ],
      a11y: [
        'role="status" 영역에 넣어 초점을 옮기지 않고 읽어 준다.',
        '닫기 버튼에 접근 가능한 이름을 준다.',
        '사라진 뒤에도 같은 정보를 다른 곳에서 확인할 수 있어야 한다.',
      ],
      variants: ['성공', '안내', '오류'],
      prompt: '저장 결과를 토스트로: 하단 중앙, 4초 이상 노출, 포인터·초점이 머무르면 멈춤, role=status, 버튼 없이 한 문장.',
      board: '토스트',
      source: 'web/Toast.tsx',
      Demo: ToastDemo,
    },
  ],
} satisfies KitGroup;
