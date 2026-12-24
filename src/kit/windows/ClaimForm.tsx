import { ClaimForm } from '../common/Insure';

/** 보험금 청구(Claim form)의 windows 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClaimForm thumb={thumb} />;
}
