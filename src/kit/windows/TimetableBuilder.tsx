import { TimetableBuilder } from '../common/Campus';

/** 시간표 짜기(Timetable builder)의 windows 예제. 동작은 common/Campus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TimetableBuilder thumb={thumb} />;
}
