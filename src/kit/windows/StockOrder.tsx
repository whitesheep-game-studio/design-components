import { StockOrder } from '../common/Invest';

/** 주식 주문하기(Stock order)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StockOrder thumb={thumb} />;
}
