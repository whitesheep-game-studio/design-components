import { WeeklySchedule } from '../common/Life';

/** WSDS 1.4.0 Weekly schedule 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeeklySchedule thumb={thumb} />;
}
