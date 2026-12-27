import { MonthClose } from '../common/Costing';

/** 이번 달 마감(Month close)의 windows 예제. 동작은 common/Costing.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MonthClose thumb={thumb} />;
}
