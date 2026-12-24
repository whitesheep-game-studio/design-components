import { LegalHelp } from '../common/Legal';

/** 물어볼 곳 찾기(Legal help finder)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LegalHelp thumb={thumb} />;
}
