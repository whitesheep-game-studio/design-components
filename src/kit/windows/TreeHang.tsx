import { TreeHang } from '../common/TreeCare';

/** 나무 위에서 일하기(Tree hang)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TreeHang thumb={thumb} />;
}
