import { ClauseCheck } from '../common/Legal';

/** 빠진 조항 살피기(Clause check)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClauseCheck thumb={thumb} />;
}
