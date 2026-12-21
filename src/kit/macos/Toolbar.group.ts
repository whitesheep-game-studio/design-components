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
      description: '앱·파일·편집·보기·윈도우·도움말 표준 순서의 메뉴 막대. 쓸 수 없는 항목은 숨기지 않고 흐리게, 보이기/숨기기 이름은 지금 상태를 따른다.',
      behavior: ['표준 메뉴 순서와 표준 단축키(⌘N·⌘O·⌘Z·⌘F·⌘,).', '항목은 늘 같은 목록, 쓸 수 없으면 흐리게.', '메뉴가 열린 상태에서 좌우 화살표로 옆 메뉴, Esc로 닫기.', '모든 명령은 화면 안 버튼으로도 할 수 있게(전체 화면에서는 막대가 숨는다).'],
      specs: [{ value: '28', label: '막대 높이' }, { value: '6', label: '메뉴 수' }],
      a11y: ['role menubar/menu/menuitem, 단축키는 kbd로 함께 표시.', '전체 키보드 접근(⌃F2로 막대 진입).'],
      prompt: 'macOS 단어장 앱 메뉴 막대: 단어장·파일·편집·보기·윈도우·도움말, 보기 메뉴에 사이드바 숨기기/보기와 탭 이동 단축키, 다시 실행·붙여넣기는 흐리게.',
      board: '메뉴 막대',
      source: 'macos/MenuBar.tsx',
      Demo: MenuBar,
    },
  ],
} satisfies KitGroup;
