import { StockRecall } from '../common/Storage';

/** 판 물건 되찾기(Stock recall)의 windows 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StockRecall thumb={thumb} />;
}
