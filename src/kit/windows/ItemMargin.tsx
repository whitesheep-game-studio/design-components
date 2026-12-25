import { ItemMargin } from '../common/Costing';

/** 물건마다 남는 돈(Item margin)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ItemMargin thumb={thumb} />;
}
