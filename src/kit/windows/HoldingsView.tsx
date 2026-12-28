import { HoldingsView } from '../common/Invest';

/** 가진 투자 보기(Holdings view)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HoldingsView thumb={thumb} />;
}
