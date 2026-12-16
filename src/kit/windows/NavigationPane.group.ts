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
      description: '왼쪽 목록에서 작업 영역을 선택한다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '탐색 창 컴포넌트를 만들어 주세요. 왼쪽 목록에서 작업 영역을 선택한다.',
      source: 'windows/NavigationPane.tsx',
      Demo: NavigationPane,
    },
    {
      id: 'tree',
      name: '트리',
      english: 'Tree',
      description: '폴더 안의 단어장을 찾아본다.',
      behavior: ['폴더별로 펼침 상태를 유지한다.', '선택한 파일명을 표시한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '트리 컴포넌트를 만들어 주세요. 폴더 안의 단어장을 찾아본다.',
      source: 'windows/Tree.tsx',
      Demo: Tree,
    },
    {
      id: 'resizable-pane',
      name: '크기 조절 패널',
      english: 'Resizable Pane',
      description: '두 패널 사이의 비율을 조절한다.',
      behavior: ['슬라이더나 화살표 키로 조절한다.', '20%에서 75% 사이를 유지한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '32px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '크기 조절 패널 컴포넌트를 만들어 주세요. 두 패널 사이의 비율을 조절한다.',
      source: 'windows/ResizablePane.tsx',
      Demo: ResizablePane,
    },
  ],
} satisfies KitGroup;
