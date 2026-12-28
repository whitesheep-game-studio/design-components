import { RecurringInvest } from '../common/Invest';

/** 다달이 모으기(Recurring invest)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RecurringInvest thumb={thumb} />;
}
