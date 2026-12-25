import { WorkContract } from '../common/Staff';

/** 근로계약 맺기(Work contract)의 windows 예제. 동작은 common/Staff.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkContract thumb={thumb} />;
}
