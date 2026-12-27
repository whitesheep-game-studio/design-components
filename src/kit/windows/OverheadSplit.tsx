import { OverheadSplit } from '../common/Costing';

/** 함께 쓴 돈 나누기(Overhead split)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OverheadSplit thumb={thumb} />;
}
