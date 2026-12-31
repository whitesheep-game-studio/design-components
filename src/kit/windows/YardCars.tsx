import { YardCars } from '../common/DriveSchool';

/** 장내 차 보기(Yard cars)의 windows 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <YardCars thumb={thumb} />;
}
