import type { KitGroup } from '../types';
import { Demo as AppBar } from './AppBar';
import { Demo as BottomTabs } from './BottomTabs';
import { Demo as FloatingButton } from './FloatingButton';
import { Demo as StickyAction } from './StickyAction';
export default {
  platform: 'mobile',
  group: '구조',
  order: 1,
  items: [
    {
      id: 'app-bar',
      name: '앱 바',
      english: 'App Bar',
      description: '상단에서 학습 화면과 도구를 전환한다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '앱 바 컴포넌트를 만들어 주세요. 상단에서 학습 화면과 도구를 전환한다.',
      source: 'mobile/AppBar.tsx',
      Demo: AppBar,
    },
    {
      id: 'bottom-tabs',
      name: '하단 탭 바',
      english: 'Bottom Tabs',
      description: '자주 쓰는 목적지를 화면 아래에 배치한다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '하단 탭 바 컴포넌트를 만들어 주세요. 자주 쓰는 목적지를 화면 아래에 배치한다.',
      source: 'mobile/BottomTabs.tsx',
      Demo: BottomTabs,
    },
    {
      id: 'floating-button',
      name: '플로팅 버튼',
      english: 'Floating Button',
      description: '단어장 위에 추가 동작을 둔다.',
      behavior: ['누를 때마다 항목을 추가한다.', '목록 아래에 버튼 자리를 확보한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '플로팅 버튼 컴포넌트를 만들어 주세요. 단어장 위에 추가 동작을 둔다.',
      source: 'mobile/FloatingButton.tsx',
      Demo: FloatingButton,
    },
    {
      id: 'sticky-action',
      name: '하단 고정 버튼',
      english: 'Sticky Action',
      description: '목록을 읽으면서 학습을 시작한다.',
      behavior: ['목록만 스크롤한다.', '시작과 종료를 전환한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '48px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '하단 고정 버튼 컴포넌트를 만들어 주세요. 목록을 읽으면서 학습을 시작한다.',
      source: 'mobile/StickyAction.tsx',
      Demo: StickyAction,
    },
  ],
} satisfies KitGroup;
