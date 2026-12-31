import { DriveFit } from '../common/DriveSchool';

/** 타기 전에 몸 보기(Drive fit)의 windows 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DriveFit thumb={thumb} />;
}
