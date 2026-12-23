import { Sidebar } from '../common/Shell';
import type { SidebarProps } from '../common/Shell';

const GROUPS: SidebarProps['groups'] = [
  {
    name: '보관함',
    items: [
      { name: '모든 한자', icon: 'menu_book', count: 80, body: '8급부터 6급까지 모았어요.' },
      { name: '즐겨찾기', icon: 'star', count: 12, body: '별표한 한자만 보여요.' },
    ],
  },
  {
    name: '내 단어장',
    items: [
      { name: '여행 회화', icon: 'folder', count: 24, body: '공항과 식당에서 쓰는 말이에요.' },
      { name: '시험 앞 복습', icon: 'folder', count: 9, body: '틀린 한자를 모았어요.' },
    ],
  },
];

/** 사이드바(macos). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Sidebar label="보관함" start="모든 한자" groups={GROUPS} />;
}
