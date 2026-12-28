import { DividendCalendar } from '../common/Invest';

/** 배당 받는 날(Dividend calendar)의 windows 예제. 동작은 common/Invest.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DividendCalendar thumb={thumb} />;
}
