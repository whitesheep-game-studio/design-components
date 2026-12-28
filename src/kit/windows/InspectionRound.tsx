import { InspectionRound } from '../common/Facility';

/** 건물 돌아보기(Inspection round)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InspectionRound thumb={thumb} />;
}
