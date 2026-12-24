import { CoverageOverlap } from '../common/Insure';

/** 겹치는 보장(Coverage overlap)의 windows 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CoverageOverlap thumb={thumb} />;
}
