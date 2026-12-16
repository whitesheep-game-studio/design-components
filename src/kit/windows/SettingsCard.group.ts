import type { KitGroup } from '../types';
import { Demo as SettingsCard } from './SettingsCard';
import { Demo as StatusBar } from './StatusBar';
export default {
  platform: 'windows',
  group: '설정 · 상태',
  order: 3,
  items: [
    {
      id: 'settings-card',
      name: '설정 카드',
      english: 'Settings Card',
      description: '설명과 설정값을 나란히 둔다.',
      behavior: ['체크박스로 저장을 전환한다.', '상태에 맞게 설명을 변경한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '설정 카드 컴포넌트를 만들어 주세요. 설명과 설정값을 나란히 둔다.',
      source: 'windows/SettingsCard.tsx',
      Demo: SettingsCard,
    },
    {
      id: 'status-bar',
      name: '상태 표시줄 · 정보 막대',
      english: 'Status Bar',
      description: '편집 상태와 필요한 작업을 알린다.',
      behavior: ['수정 후 저장 안내를 표시한다.', '저장하면 안내를 지운다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '상태 표시줄 · 정보 막대 컴포넌트를 만들어 주세요. 편집 상태와 필요한 작업을 알린다.',
      source: 'windows/StatusBar.tsx',
      Demo: StatusBar,
    },
  ],
} satisfies KitGroup;
