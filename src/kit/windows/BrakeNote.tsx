import { BrakeNote } from '../common/DriveSchool';

/** 강사가 밟은 때 적기(Brake note)의 windows 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BrakeNote thumb={thumb} />;
}
