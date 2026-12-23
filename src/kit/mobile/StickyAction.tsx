import { StickyAction } from '../common/Shell';

/** 하단 고정 버튼(mobile). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <StickyAction />;
}
