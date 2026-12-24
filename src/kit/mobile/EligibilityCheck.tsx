import { EligibilityCheck } from '../common/Civic';

/** 받을 수 있는지 보기(Eligibility check)의 mobile 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EligibilityCheck thumb={thumb} />;
}
