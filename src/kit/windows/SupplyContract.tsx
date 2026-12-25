import { SupplyContract } from '../common/Purchase';

/** 정한 값으로 사기(Supply contract)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SupplyContract thumb={thumb} />;
}
