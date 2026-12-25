import { WeekHours } from '../common/Attend';

/** 한 주 일한 시간(Week hours)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeekHours thumb={thumb} />;
}
