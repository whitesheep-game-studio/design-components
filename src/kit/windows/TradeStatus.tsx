import { TradeStatus } from '../common/Resale';

/** 거래 진행(Trade status)의 windows 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TradeStatus thumb={thumb} />;
}
