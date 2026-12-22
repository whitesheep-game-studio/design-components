import { AttendanceReward } from '../common/Learn';

/** WSDS 1.3.0 Attendance reward 명세의 mobile 예제. 동작은 common/Learn.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AttendanceReward thumb={thumb} />;
}
