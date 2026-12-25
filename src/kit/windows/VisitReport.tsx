import { VisitReport } from '../common/Sales';

/** 방문 기록(Visit report)의 windows 예제. 동작은 common/Sales.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VisitReport thumb={thumb} />;
}
