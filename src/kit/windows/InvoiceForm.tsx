import { InvoiceForm } from '../common/BizData';

/** WSDS 1.5.0 Invoice form 명세의 windows 예제. 동작은 common/BizData.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InvoiceForm thumb={thumb} />;
}
