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
      description: '단어장 작업을 선택하세요.',
      behavior: [
        '단어장 관리 버튼으로 선택지를 연다.',
        '취소하면 이전 상태를 유지하고 선택하면 결과를 표시한다.',
      ],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        'Esc로 닫고 호출한 요소로 초점을 돌린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '액션 시트 컴포넌트를 만들어 주세요. 단어장 작업을 선택하세요.',
      source: 'mobile/ActionSheet.tsx',
      Demo: ActionSheet,
    },
    {
      id: 'confirm',
      name: '컨펌',
      english: 'Confirm',
      description: '학습 기록을 초기화할까요?',
      behavior: [
        '기록 초기화 버튼으로 선택지를 연다.',
        '취소하면 이전 상태를 유지하고 선택하면 결과를 표시한다.',
      ],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        'Esc로 닫고 호출한 요소로 초점을 돌린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '컨펌 컴포넌트를 만들어 주세요. 학습 기록을 초기화할까요?',
      source: 'mobile/Confirm.tsx',
      Demo: Confirm,
    },
    {
      id: 'toast',
      name: '토스트',
      english: 'Toast',
      description: '저장 결과를 잠시 알린다.',
      behavior: ['저장할 때마다 표시 시간을 갱신한다.', '2초 뒤 자동으로 숨긴다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '토스트 컴포넌트를 만들어 주세요. 저장 결과를 잠시 알린다.',
      source: 'mobile/Toast.tsx',
      Demo: Toast,
    },
    {
      id: 'snackbar',
      name: '스낵바',
      english: 'Snackbar',
      description: '삭제 직후 복구 동작을 제공한다.',
      behavior: ['삭제하면 항목을 숨긴다.', '실행 취소로 복원한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '스낵바 컴포넌트를 만들어 주세요. 삭제 직후 복구 동작을 제공한다.',
      source: 'mobile/Snackbar.tsx',
      Demo: Snackbar,
    },
    {
      id: 'banner',
      name: '배너',
      english: 'Banner',
      description: '오프라인 학습을 사용할 수 있어요.',
      behavior: ['닫으면 알림을 접는다.', '다시 보기로 내용을 복구한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '배너 컴포넌트를 만들어 주세요. 오프라인 학습을 사용할 수 있어요.',
      source: 'mobile/Banner.tsx',
      Demo: Banner,
    },
  ],
} satisfies KitGroup;
