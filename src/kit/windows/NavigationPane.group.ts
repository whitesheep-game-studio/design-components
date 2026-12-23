import type { KitGroup } from '../types';
import { Demo as NavigationPane } from './NavigationPane';
import { Demo as Tree } from './Tree';
import { Demo as ResizablePane } from './ResizablePane';
export default {
  platform: 'windows',
  group: '탐색 · 편집',
  order: 2,
  items: [
    {
      id: 'navigation-pane',
      name: '탐색 창',
      english: 'Navigation Pane',
      description: 'Windows 앱의 왼쪽 탐색 창. 접으면 아이콘만 남아 본문이 넓어진다.',
      behavior: ['맨 위 버튼으로 208px과 52px을 오간다.', '접어도 선택은 그대로다.', '위아래 화살표로 옮겨 다닌다.'],
      specs: [{ value: '208', label: '펼친 너비' }, { value: '52', label: '접은 너비' }, { value: '32', label: '줄 높이' }],
      a11y: ['nav에 이름을 주고 지금 화면에 aria-current="page".', '접으면 이름을 aria-label과 툴팁으로 준다.'],
      prompt: 'Windows 탐색 창: 홈·단어장(24)·기록·설정, 위 버튼으로 아이콘만 남게 접기.',
      source: 'windows/NavigationPane.tsx',
      Demo: NavigationPane,
    },
    {
      id: 'tree',
      name: '트리',
      english: 'Tree',
      description: '폴더 계층을 펼치고 접으며 탐색한다. 화살표는 펼침, 행은 선택.',
      behavior: ['오른쪽 키 펼침/첫 하위, 왼쪽 키 접기/부모.', '선택한 노드의 상위는 펼친 채 유지.', '선택 경로를 아래에 보인다.'],
      specs: [
        {
          value: '20',
          label: '단계 들여쓰기',
        },
        {
          value: '3+',
          label: '권장 계층',
        },
      ],
      a11y: ['role tree/treeitem, aria-level·expanded·selected.', 'Home·End, Enter로 선택.'],
      prompt: '폴더 트리: 디자인 › 앱 리뉴얼 › 설정 화면 선택, 개발·메모 폴더, 키보드 탐색.',
      board: '트리',
      source: 'windows/Tree.tsx',
      Demo: Tree,
    },
    {
      id: 'resizable-pane',
      name: '크기 조절 패널',
      english: 'Resizable Pane',
      description: '목록과 본문 사이 선을 끌어 너비를 나눈다.',
      behavior: ['20%에서 60% 사이로만 바뀐다.', '두 번 누르면 처음 너비 35%로 돌아온다.', '화살표는 5%씩, Home·End는 끝까지 옮긴다.'],
      specs: [{ value: '20~60%', label: '바꿀 수 있는 너비' }, { value: '5%', label: '화살표 한 번' }, { value: '25', label: '잡는 너비' }],
      a11y: ['role="separator"에 지금·최소·최대 값을 준다.', '선은 1px이지만 잡는 곳은 좌우로 12px씩 넓다.'],
      prompt: '왼쪽 단어장 목록과 오른쪽 본문 사이를 끌어 조절, 화살표 키 5%씩, 두 번 눌러 초기화.',
      source: 'windows/ResizablePane.tsx',
      Demo: ResizablePane,
    },
  ],
} satisfies KitGroup;
