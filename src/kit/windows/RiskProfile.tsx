import { RiskProfile } from '../common/Invest';

/** 투자 성향 살피기(Risk profile)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RiskProfile thumb={thumb} />;
}
