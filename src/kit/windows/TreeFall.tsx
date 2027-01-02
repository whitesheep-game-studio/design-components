import { TreeFall } from '../common/TreeCare';

/** 나무 베기(Tree fall)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TreeFall thumb={thumb} />;
}
