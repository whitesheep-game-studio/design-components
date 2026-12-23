import { TreeView } from '../common/Extras';

/** WSDS 0.1.9 명세의 windows 예제. 동작은 common/Extras.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <TreeView thumb={thumb} />;
}
