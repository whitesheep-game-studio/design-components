import type { KitGroup } from '../types';
import { Demo as ToastDemo } from './Toast';
import { Demo as BannerDemo } from './Banner';
import { Demo as ProgressDemo } from './Progress';

// WSDS 0.1.3 컴포넌트 명세와 컴포넌트 선택 가이드(design-system docs/04-patterns/component-selection.md)에 맞춘 묶음.
export default {
  platform: 'macos',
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
          value: '28',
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
      source: 'macos/Toast.tsx',
      Demo: ToastDemo,
    },
    {
      id: 'banner',
      name: '배너',
      english: 'Banner',
      description: '화면 전체에 영향을 주는 상태를 해결될 때까지 보여 준다. 콘텐츠를 밀어내며 자동으로 사라지지 않는다.',
      behavior: ['상태는 안내·성공·주의·오류 네 가지다.', '원인을 해결하는 동작 하나와 닫기를 둔다.', '닫아도 같은 원인이 다시 생기면 다시 보인다.'],
      specs: [
        {
          value: '28',
          label: '컨트롤 높이',
        },
        {
          value: '4',
          label: '왼쪽 띠',
        },
      ],
      a11y: ['오류는 role="alert", 나머지는 role="status".', '나타날 때 초점을 옮기지 않는다.', '색과 함께 아이콘·제목으로 상태를 구분한다.'],
      variants: ['안내', '성공', '주의', '오류'],
      prompt: '오프라인 상태를 배너로: 콘텐츠 상단, 아이콘+제목+설명+해결 버튼+닫기, 자동으로 사라지지 않음, role=status.',
      board: '배너',
      source: 'macos/Banner.tsx',
      Demo: BannerDemo,
    },
    {
      id: 'progress',
      name: '진행 표시기',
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
          value: '28',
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
      source: 'macos/Progress.tsx',
      Demo: ProgressDemo,
    },
  ],
} satisfies KitGroup;
