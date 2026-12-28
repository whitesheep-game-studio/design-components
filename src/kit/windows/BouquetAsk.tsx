import { BouquetAsk } from '../common/Florist';

/** 꽃다발 주문 받기(Bouquet ask)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BouquetAsk thumb={thumb} />;
}
