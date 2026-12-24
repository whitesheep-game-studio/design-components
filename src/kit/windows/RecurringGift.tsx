import { RecurringGift } from '../common/Giving';

/** 달마다 하는 기부(Recurring gift)의 windows 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RecurringGift thumb={thumb} />;
}
