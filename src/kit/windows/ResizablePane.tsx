import { ResizablePane } from '../common/Shell';

/** 크기 조절 패널(windows). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <ResizablePane />;
}
