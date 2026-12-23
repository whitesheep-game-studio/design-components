import { Sidebar } from '../common/Shell';
import type { SidebarProps } from '../common/Shell';

const GROUPS: SidebarProps['groups'] = [
  {
    items: [
      { name: '홈', icon: 'home', body: '오늘 배울 한자 10개가 기다려요.' },
      { name: '단어장', icon: 'menu_book', count: 24, body: '저장한 한자가 24개 있어요.' },
      { name: '기록', icon: 'bar_chart', body: '7일째 이어서 하고 있어요.' },
      { name: '설정', icon: 'settings', body: '알림은 저녁 8시에 와요.' },
    ],
  },
];

/** 탐색 창(windows). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Sidebar label="탐색" start="홈" mini groups={GROUPS} />;
}
