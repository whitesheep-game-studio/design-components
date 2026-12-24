import { PolicyRenewal } from '../common/Insure';

/** 보험 갱신(Policy renewal)의 windows 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PolicyRenewal thumb={thumb} />;
}
