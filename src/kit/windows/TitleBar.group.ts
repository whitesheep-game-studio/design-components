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
      frame: 'desktop',
      name: '제목 표시줄 · 창 컨트롤',
      english: 'Title Bar',
      description: 'Windows 창 맨 위. 앱 이름과 최소화·최대화·닫기 버튼을 둔다.',
      behavior: ['창 버튼은 오른쪽 끝에 붙는다.', '제목 줄을 두 번 누르면 최대화와 원래 크기를 오간다.', '닫기 버튼만 올렸을 때 붉어진다.'],
      specs: [{ value: '32', label: '높이' }, { value: '46×32', label: '창 버튼' }, { value: '3', label: '버튼 수' }],
      a11y: ['버튼 이름은 최소화·최대화·이전 크기로·닫기.', '최대화하면 버튼 이름과 아이콘이 함께 바뀐다.'],
      prompt: 'Windows 제목 표시줄: 아이콘+앱 이름, 46×32 창 버튼 세 개, 닫기는 붉은 배경.',
      source: 'windows/TitleBar.tsx',
      Demo: TitleBar,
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
      description: '이 화면에서 자주 하는 일을 한 줄에 놓고 덜 쓰는 일은 더 보기에 넣는다.',
      behavior: ['가장 중요한 일 하나만 채운 버튼으로 둔다.', '지금 할 수 없는 일은 숨기지 않고 흐리게 둔다.', '더 보기는 고르거나 Esc를 누르면 닫힌다.'],
      specs: [{ value: '32', label: '버튼 높이' }, { value: '4', label: '버튼 간격' }],
      a11y: ['role="toolbar"이고 좌우 화살표로 옮겨 다닌다.', '더 보기는 aria-haspopup="menu"와 aria-expanded.'],
      prompt: '명령 모음: 새 항목(채움)·저장·되돌리기(끔), 오른쪽 더 보기에 복제·내보내기.',
      source: 'windows/CommandBar.tsx',
      Demo: CommandBar,
    },
    {
      id: 'context-menu',
      name: '컨텍스트 메뉴',
      english: 'Context Menu',
      description: '항목에서 오른쪽 클릭·Shift+F10·길게 누르기로 동작을 띄운다. 같은 동작은 행의 ⋯ 버튼에도 있다.',
      behavior: ['포인터 위치에 열고 넘치면 안쪽으로.', '화살표 이동, Esc로 닫고 초점 복귀.', '위험 동작은 구분선 아래 맨 끝.'],
      specs: [
        {
          value: '1단계',
          label: '하위 메뉴',
        },
        {
          value: '500ms',
          label: '길게 누르기',
        },
      ],
      a11y: ['role menu/menuitem, aria-keyshortcuts.', 'Shift+F10·메뉴 키로 열기.'],
      prompt: '파일 목록 오른쪽 클릭 메뉴: 열기·이름 바꾸기·복사 / 삭제(빨강), 단축키 표시, 행 ⋯ 버튼에도 같은 동작.',
      board: '컨텍스트 메뉴',
      source: 'windows/ContextMenu.tsx',
      Demo: ContextMenu,
    },
  ],
} satisfies KitGroup;
