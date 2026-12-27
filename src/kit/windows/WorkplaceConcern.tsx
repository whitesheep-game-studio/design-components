import { WorkplaceConcern } from '../common/Staff';

/** 일터의 어려움 알리기(Workplace concern)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkplaceConcern thumb={thumb} />;
}
