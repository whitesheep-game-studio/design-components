import { TreeTable } from '../common/Sift';

/** 펼치는 표(Tree table)의 windows 예제. 동작은 common/Sift.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TreeTable thumb={thumb} />;
}
