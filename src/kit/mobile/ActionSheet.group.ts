import type { KitGroup } from '../types';
import { Demo as ActionSheet } from './ActionSheet';
import { Demo as Confirm } from './Confirm';
import { Demo as Toast } from './Toast';
import { Demo as Snackbar } from './Snackbar';
import { Demo as Banner } from './Banner';
export default {
  platform: 'mobile',
  group: '겹쳐 뜨는 것',
  order: 2,
  items: [
    {
      id: 'action-sheet',
      name: '액션 시트',
      english: 'Action Sheet',
      description: '고른 것 하나에 할 수 있는 일 3~6개를 아래에서 띄운다.',
      behavior: ['시트 제목에 무엇에 대한 일인지 적는다.', '지우는 일은 맨 아래에 위험 색으로 둔다.', '바깥·취소·Esc로 닫는다.'],
      specs: [{ value: '56', label: '줄 높이' }, { value: '24', label: '위 모서리' }, { value: '4', label: '할 일 수' }],
      a11y: ['role="dialog"와 aria-modal, 제목으로 이름을 준다.', '닫으면 연 버튼으로 초점이 돌아간다.'],
      prompt: '단어장 액션 시트: 이름 바꾸기·복제·보관·삭제(위험 색), 아래에 취소 버튼.',
      source: 'mobile/ActionSheet.tsx',
      Demo: ActionSheet,
    },
    {
      id: 'confirm',
      name: '컨펌',
      english: 'Confirm',
      description: '되돌릴 수 없는 일을 하기 전에 무엇이 사라지는지 알리고 한 번 더 묻는다.',
      behavior: ['설명에 사라지는 것을 적는다.', '처음 초점은 취소에 둔다.', '되돌릴 수 있는 일이면 묻지 말고 실행 취소를 준다.'],
      specs: [{ value: '48', label: '버튼 높이' }, { value: '24', label: '안쪽 여백' }, { value: '취소', label: '처음 초점' }],
      a11y: ['role="dialog"와 aria-modal, 제목과 설명을 잇는다.', 'Esc로 닫고 초점을 연 버튼으로 돌린다.'],
      prompt: '학습 기록 초기화 확인: 사라지는 것 설명, 취소(처음 초점)와 초기화(위험 색).',
      source: 'mobile/Confirm.tsx',
      Demo: Confirm,
    },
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
          value: '48',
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
      source: 'mobile/Toast.tsx',
      Demo: Toast,
    },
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
      source: 'mobile/Snackbar.tsx',
      Demo: Snackbar,
    },
    {
      id: 'banner',
      name: '배너',
      english: 'Banner',
      description: '화면 전체에 영향을 주는 상태를 해결될 때까지 보여 준다. 콘텐츠를 밀어내며 자동으로 사라지지 않는다.',
      behavior: ['상태는 안내·성공·주의·오류 네 가지다.', '원인을 해결하는 동작 하나와 닫기를 둔다.', '닫아도 같은 원인이 다시 생기면 다시 보인다.'],
      specs: [
        {
          value: '48',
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
      source: 'mobile/Banner.tsx',
      Demo: Banner,
    },
  ],
} satisfies KitGroup;
