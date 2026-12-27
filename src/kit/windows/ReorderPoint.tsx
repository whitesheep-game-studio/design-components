import { ReorderPoint } from '../common/Purchase';

/** 다시 살 때(Reorder point)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReorderPoint thumb={thumb} />;
}
