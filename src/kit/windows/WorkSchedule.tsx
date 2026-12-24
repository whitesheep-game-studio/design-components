import { WorkSchedule } from '../common/Moving';

/** 공사 차례(Work schedule)의 windows 예제. 동작은 common/Moving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkSchedule thumb={thumb} />;
}
