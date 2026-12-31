import { RoadAhead } from '../common/DriveSchool';

/** 앞길 미리 말하기(Road ahead)의 windows 예제. 동작은 common/DriveSchool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RoadAhead thumb={thumb} />;
}
