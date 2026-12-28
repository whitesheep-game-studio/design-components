import { OrderBook } from '../common/Invest';

/** 호가 보기(Order book)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrderBook thumb={thumb} />;
}
