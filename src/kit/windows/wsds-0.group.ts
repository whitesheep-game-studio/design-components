import type { KitGroup } from '../types';
import { Demo as ToastDemo } from './Toast';
import { Demo as ProgressDemo } from './Progress';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'windows',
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
          value: '32',
          label: '컨트롤 높이',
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
      source: 'windows/Toast.tsx',
      Demo: ToastDemo,
    },
    {
      id: 'progress',
      name: '진행률 · 진행 링',
      english: 'Progress · Skeleton',
      description: '작업 진행과 남은 양을 알린다. 첫 화면 로딩은 콘텐츠 모양의 자리 표시를 쓴다.',
      behavior: [
        '1초 안에 끝나면 표시하지 않는다.',
        '양을 알면 퍼센트 막대, 모르면 반복 막대를 쓴다.',
        '오래 걸리는 작업은 취소 버튼을 함께 둔다.',
        '움직임 줄이기 설정에서는 반복 애니메이션을 멈춘다.',
      ],
      specs: [
        {
          value: '32',
          label: '컨트롤 높이',
        },
        {
          value: '4',
          label: '막대 두께',
        },
      ],
      a11y: ['role="progressbar"와 aria-valuenow/min/max.', '자리 표시 영역은 aria-busy, 모양 블록은 보조기술에서 숨긴다.'],
      variants: ['퍼센트 막대', '반복 막대', '자리 표시'],
      prompt: '업로드 진행을 막대로: 레이블+퍼센트, 취소 버튼, role=progressbar, 첫 로딩은 아바타+두 줄 Skeleton.',
      board: '진행 표시',
      source: 'windows/Progress.tsx',
      Demo: ProgressDemo,
    },
  ],
} satisfies KitGroup;
