import { BracketView } from '../common/Sport';

/** 대진표(Tournament bracket)의 windows 예제. 동작은 common/Sport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BracketView thumb={thumb} />;
}
