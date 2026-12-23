import { TransactionList } from '../common/Finance';

/** WSDS 1.10.0 Transaction list 명세의 windows 예제. 동작은 common/Finance.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TransactionList thumb={thumb} />;
}
