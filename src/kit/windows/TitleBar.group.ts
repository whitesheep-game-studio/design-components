import type { KitGroup } from '../types';
import { Demo as TitleBar } from './TitleBar';
import { Demo as MenuBar } from './MenuBar';
import { Demo as CommandBar } from './CommandBar';
import { Demo as ContextMenu } from './ContextMenu';
export default {
  platform: 'windows',
  group: '창 · 명령',
  order: 1,
  items: [
    {
      id: 'title-bar',
      name: '제목 표시줄 · 창 컨트롤',
      english: 'Title Bar',
      description: '편집기 창 상태를 전환한다.',
      behavior: ['최소화와 최대화를 전환한다.', '닫은 예제 창을 다시 연다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '제목 표시줄 · 창 컨트롤 컴포넌트를 만들어 주세요. 편집기 창 상태를 전환한다.',
      source: 'windows/TitleBar.tsx',
      Demo: TitleBar,
      frame: 'desktop',
    },
    {
      id: 'menu-bar',
      name: '메뉴 막대',
      english: 'Menu Bar',
      description: '파일·편집·보기·윈도우·도움말 표준 순서의 메뉴 막대. 쓸 수 없는 항목은 숨기지 않고 흐리게, 보이기/숨기기 이름은 지금 상태를 따른다.',
      behavior: ['표준 메뉴 순서와 표준 단축키(Ctrl+N·Ctrl+O·Ctrl+Z·Ctrl+F).', '항목은 늘 같은 목록, 쓸 수 없으면 흐리게.', '메뉴가 열린 상태에서 좌우 화살표로 옆 메뉴, Esc로 닫기.', '모든 명령은 화면 안 버튼으로도 할 수 있게(전체 화면에서는 막대가 숨는다).'],
      specs: [{ value: '32', label: '막대 높이' }, { value: '5', label: '메뉴 수' }],
      a11y: ['role menubar/menu/menuitem, 단축키는 kbd로 함께 표시.', 'Alt·F10으로 막대 진입.'],
      prompt: 'Windows 단어장 앱 메뉴 막대: 파일·편집·보기·윈도우·도움말, 보기 메뉴에 사이드바 숨기기/보기와 탭 이동 단축키, 다시 실행·붙여넣기는 흐리게.',
      board: '메뉴 막대',
      source: 'windows/MenuBar.tsx',
      Demo: MenuBar,
    },
    {
      id: 'command-bar',
      name: '명령 모음',
      english: 'Command Bar',
      description: '자주 쓰는 도구를 먼저 보여 준다.',
      behavior: ['더보기에서 추가 명령을 연다.', '실행 뒤 메뉴를 접는다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '명령 모음 컴포넌트를 만들어 주세요. 자주 쓰는 도구를 먼저 보여 준다.',
      source: 'windows/CommandBar.tsx',
      Demo: CommandBar,
    },
    {
      id: 'context-menu',
      name: '컨텍스트 메뉴',
      english: 'Context Menu',
      description: '선택한 단어에 대한 명령을 연다.',
      behavior: ['우클릭이나 버튼으로 연다.', 'Esc로 닫는다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        'Esc로 닫고 호출한 요소로 초점을 돌린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '컨텍스트 메뉴 컴포넌트를 만들어 주세요. 선택한 단어에 대한 명령을 연다.',
      source: 'windows/ContextMenu.tsx',
      Demo: ContextMenu,
    },
  ],
} satisfies KitGroup;
