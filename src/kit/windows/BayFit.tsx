import { BayFit } from '../common/GolfRange';

/** 타석 정해 주기(Bay fit)의 windows 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BayFit thumb={thumb} />;
}
