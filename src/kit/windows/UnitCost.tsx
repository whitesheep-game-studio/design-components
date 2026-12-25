import { UnitCost } from '../common/Costing';

/** 하나 만드는 값(Unit cost)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <UnitCost thumb={thumb} />;
}
