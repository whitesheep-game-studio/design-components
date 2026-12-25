import { LandedCost } from '../common/Trade';

/** 들여온 값 셈(Landed cost)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LandedCost thumb={thumb} />;
}
