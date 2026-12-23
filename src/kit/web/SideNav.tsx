import { Sidebar } from '../common/Shell';
import type { SidebarProps } from '../common/Shell';

const GROUPS: SidebarProps['groups'] = [
  {
    name: '시작하기',
    items: [
      { name: '설치', icon: 'download', body: '패키지를 더하고 테마를 불러와요.' },
      { name: '첫 화면', icon: 'home', body: '버튼 하나가 있는 화면을 만들어 봐요.' },
    ],
  },
  {
    name: '만들기',
    items: [
      { name: '버튼', icon: 'add', body: '한 묶음에 채운 버튼은 하나만 둬요.' },
      { name: '입력', icon: 'edit', body: '이름표는 늘 칸 위에 보여요.' },
    ],
  },
];

/** 사이드 내비게이션(web). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Sidebar label="문서" start="설치" groups={GROUPS} />;
}
