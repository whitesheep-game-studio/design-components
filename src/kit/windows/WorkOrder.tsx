import { WorkOrder } from '../common/Outsource';

/** 작업 맡기기(Work order)의 windows 예제. 동작은 common/Outsource.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WorkOrder thumb={thumb} />;
}
