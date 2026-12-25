import { PurchaseRequest } from '../common/Purchase';

/** 사 달라고 하기(Purchase request)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PurchaseRequest thumb={thumb} />;
}
