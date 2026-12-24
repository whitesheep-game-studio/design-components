import { PayoutBreakdown } from '../common/Insure';

/** 보험금 내역(Payout breakdown)의 windows 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PayoutBreakdown thumb={thumb} />;
}
