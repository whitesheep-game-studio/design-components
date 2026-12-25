import { TradeDocuments } from '../common/Trade';

/** 무역 서류 맞추기(Trade documents)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TradeDocuments thumb={thumb} />;
}
