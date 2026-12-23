import { PurchaseOrder } from '../common/Stock';

/** WSDS 1.11.0 Purchase order 명세의 windows 예제. 동작은 common/Stock.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PurchaseOrder thumb={thumb} />;
}
