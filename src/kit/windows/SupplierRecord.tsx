import { SupplierRecord } from '../common/Purchase';

/** 거래처 살피기(Supplier record)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SupplierRecord thumb={thumb} />;
}
