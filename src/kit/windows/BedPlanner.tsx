import { BedPlanner } from '../common/Farm';

/** 텃밭 자리 짜기(Bed planner)의 windows 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BedPlanner thumb={thumb} />;
}
