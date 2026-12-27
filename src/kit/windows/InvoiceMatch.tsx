import { InvoiceMatch } from '../common/Purchase';

/** 청구서 맞추기(Invoice match)의 windows 예제. 동작은 common/Purchase.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InvoiceMatch thumb={thumb} />;
}
