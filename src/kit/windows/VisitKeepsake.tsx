import { VisitKeepsake } from '../common/Museum';

/** 관람 기록(Visit keepsake)의 windows 예제. 동작은 common/Museum.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VisitKeepsake thumb={thumb} />;
}
