import { AttendanceClose } from '../common/Attend';

/** 한 달 근태 맞추기(Attendance close)의 windows 예제. 동작은 common/Attend.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AttendanceClose thumb={thumb} />;
}
