import { AttendanceScreen } from '../common/OfficeScreens';

/** 근태 대표 화면의 windows 예제. 동작은 common/OfficeScreens.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AttendanceScreen thumb={thumb} />;
}
