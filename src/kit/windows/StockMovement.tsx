import { StockMovement } from '../common/Stock';

/** WSDS 1.11.0 Stock movement 명세의 windows 예제. 동작은 common/Stock.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StockMovement thumb={thumb} />;
}
