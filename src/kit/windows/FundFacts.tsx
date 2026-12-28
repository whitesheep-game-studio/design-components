import { FundFacts } from '../common/Invest';

/** 펀드 살피기(Fund facts)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FundFacts thumb={thumb} />;
}
