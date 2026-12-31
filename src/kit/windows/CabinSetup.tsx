import { CabinSetup } from '../common/DriveSchool';

/** 운전석 맞추기(Cabin setup)의 windows 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CabinSetup thumb={thumb} />;
}
