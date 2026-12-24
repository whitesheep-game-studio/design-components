import { LoanList } from '../common/Library';

/** 빌린 책(Loan list)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LoanList thumb={thumb} />;
}
