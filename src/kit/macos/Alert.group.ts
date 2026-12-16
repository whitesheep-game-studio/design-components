import type { KitGroup } from '../types';
import { Demo as Alert } from './Alert';
import { Demo as Popover } from './Popover';
export default {
  platform: 'macos',
  group: '시트 · 알림',
  order: 3,
  items: [
    {
      id: 'alert',
      name: '알림 대화상자',
      english: 'Alert',
      description: '변경 사항을 저장할까요?',
      behavior: [
        '단어장 닫기 버튼으로 선택지를 연다.',
        '취소하면 이전 상태를 유지하고 선택하면 결과를 표시한다.',
      ],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        'Esc로 닫고 호출한 요소로 초점을 돌린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '알림 대화상자 컴포넌트를 만들어 주세요. 변경 사항을 저장할까요?',
      source: 'macos/Alert.tsx',
      Demo: Alert,
    },
    {
      id: 'popover',
      name: '팝오버',
      english: 'Popover',
      description: '버튼 근처에 관련 옵션을 연다.',
      behavior: ['선택 후 팝오버를 닫는다.', 'Esc로 취소한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        'Esc로 닫고 호출한 요소로 초점을 돌린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '팝오버 컴포넌트를 만들어 주세요. 버튼 근처에 관련 옵션을 연다.',
      source: 'macos/Popover.tsx',
      Demo: Popover,
    },
  ],
} satisfies KitGroup;
