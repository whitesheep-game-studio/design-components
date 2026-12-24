import { GiftLedger } from '../common/Occasion';

/** 부조 장부(Gift ledger)의 windows 예제. 동작은 common/Occasion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GiftLedger thumb={thumb} />;
}
