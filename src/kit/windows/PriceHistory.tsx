import { PriceHistory } from '../common/Purchase';

/** 산 값 흐름(Price history)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PriceHistory thumb={thumb} />;
}
