import { SupplyDelay } from '../common/Purchase';

/** 늦는 물건(Supply delay)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SupplyDelay thumb={thumb} />;
}
