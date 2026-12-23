import { Inspector } from '../common/Shell';

/** 검사기 패널(macos). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Inspector />;
}
