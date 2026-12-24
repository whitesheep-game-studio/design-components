import { LegalDeadline } from '../common/Legal';

/** 답할 기한(Legal deadline)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LegalDeadline thumb={thumb} />;
}
