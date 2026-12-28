import { StockGap } from '../common/Fuel';

/** 재고 차이(Stock gap)의 windows 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StockGap thumb={thumb} />;
}
