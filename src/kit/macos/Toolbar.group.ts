import type { KitGroup } from '../types';
import { Demo as Toolbar } from './Toolbar';
import { Demo as Sidebar } from './Sidebar';
import { Demo as MenuBar } from './MenuBar';
export default {
  platform: 'macos',
  group: '창 · 탐색',
  order: 1,
  items: [
    {
      id: 'toolbar',
      name: '창 툴바',
      english: 'Toolbar',
      description: '문서 제목 옆에 편집 도구를 모은다.',
      behavior: ['새 단어를 추가한다.', '최근 항목부터 삭제한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '창 툴바 컴포넌트를 만들어 주세요. 문서 제목 옆에 편집 도구를 모은다.',
      source: 'macos/Toolbar.tsx',
      Demo: Toolbar,
    },
    {
      id: 'sidebar',
      name: '사이드바',
      english: 'Sidebar',
      description: '컬렉션별 항목을 탐색한다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '사이드바 컴포넌트를 만들어 주세요. 컬렉션별 항목을 탐색한다.',
      source: 'macos/Sidebar.tsx',
      Demo: Sidebar,
    },
    {
      id: 'menu-bar',
      name: '메뉴 막대',
      english: 'Menu Bar',
      description: '명령과 단축키를 함께 표시한다.',
      behavior: ['파일 메뉴에서 저장한다.', '메뉴 영역에 초점이 있을 때 단축키로 저장한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '28px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '메뉴 막대 컴포넌트를 만들어 주세요. 명령과 단축키를 함께 표시한다.',
      source: 'macos/MenuBar.tsx',
      Demo: MenuBar,
    },
  ],
} satisfies KitGroup;
