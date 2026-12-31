import { DriveHours } from '../common/DriveSchool';

/** 교육 시간 채우기(Drive hours)의 windows 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DriveHours thumb={thumb} />;
}
