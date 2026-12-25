import { TradeReview } from '../common/Resale';

/** 거래 후기(Trade review)의 windows 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TradeReview thumb={thumb} />;
}
