import { StockHold } from '../common/Storage';

/** 재고 잡아 두기(Stock hold)의 windows 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StockHold thumb={thumb} />;
}
