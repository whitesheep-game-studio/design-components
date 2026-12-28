import { LeakReport } from '../common/Facility';

/** 물 새는 곳 알리기(Leak report)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LeakReport thumb={thumb} />;
}
