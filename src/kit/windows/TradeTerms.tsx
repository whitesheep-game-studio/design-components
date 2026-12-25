import { TradeTerms } from '../common/Trade';

/** 거래 조건 고르기(Trade terms)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TradeTerms thumb={thumb} />;
}
