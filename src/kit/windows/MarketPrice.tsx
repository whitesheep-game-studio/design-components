import { MarketPrice } from '../common/Farm';

/** 도매시장 값(Market price)의 windows 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MarketPrice thumb={thumb} />;
}
