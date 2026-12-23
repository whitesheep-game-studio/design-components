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
      description: '창 이름 옆에 자주 쓰는 도구를 아이콘으로 둔다.',
      behavior: ['지금 할 수 없는 도구는 흐리게 둔다.', '도구를 쓰면 창 이름 옆 개수가 바로 바뀐다.', '같은 일을 메뉴 막대에도 둔다.'],
      specs: [{ value: '36', label: '높이' }, { value: '28', label: '아이콘 버튼' }, { value: '20', label: '아이콘' }],
      a11y: ['role="toolbar"이고 좌우 화살표로 옮겨 다닌다.', '아이콘마다 이름과 툴팁을 준다.'],
      prompt: 'macOS 창 툴바: "기초 한자 2개" 제목, 오른쪽에 추가·고른 것 빼기, 목록이 비면 빼기는 끔.',
      source: 'macos/Toolbar.tsx',
      Demo: Toolbar,
    },
    {
      id: 'sidebar',
      name: '사이드바',
      english: 'Sidebar',
      description: 'macOS 창 왼쪽의 갈래별 목록. 개수를 오른쪽 끝에 보인다.',
      behavior: ['갈래 이름은 작고 흐리게 둔다.', '고르면 오른쪽 내용이 바로 바뀐다.', '위아래 화살표로 옮겨 다닌다.'],
      specs: [{ value: '208', label: '너비' }, { value: '28', label: '줄 높이' }],
      a11y: ['nav에 이름을 주고 지금 항목에 aria-current="page".', '개수는 "24개"로 읽힌다.'],
      prompt: 'macOS 사이드바: 보관함(모든 한자 80·즐겨찾기 12)과 내 단어장(여행 회화 24) 갈래.',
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
