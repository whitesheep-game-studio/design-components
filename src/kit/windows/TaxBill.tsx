import { TaxBill } from '../common/Civic';

/** 고지서(Tax bill)의 windows 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TaxBill thumb={thumb} />;
}
