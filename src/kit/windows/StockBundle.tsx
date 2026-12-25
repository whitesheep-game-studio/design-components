import { StockBundle } from '../common/Storage';

/** 묶음 만들고 풀기(Stock bundle)의 windows 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StockBundle thumb={thumb} />;
}
