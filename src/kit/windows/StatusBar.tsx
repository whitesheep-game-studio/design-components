import { StatusBar } from '../common/Shell';

/** 상태 표시줄 · 정보 막대(windows). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <StatusBar />;
}
