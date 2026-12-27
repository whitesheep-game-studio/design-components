import { StockTransfer } from '../common/Storage';

/** 창고 사이 옮기기(Stock transfer)의 windows 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StockTransfer thumb={thumb} />;
}
