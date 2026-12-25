import { DealRoom } from '../common/Sales';

/** 거래 한눈에(Deal overview)의 windows 예제. 동작은 common/Sales.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DealRoom thumb={thumb} />;
}
