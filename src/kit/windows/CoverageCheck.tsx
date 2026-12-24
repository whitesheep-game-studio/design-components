import { CoverageCheck } from '../common/Insure';

/** 보장 확인(Coverage check)의 windows 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CoverageCheck thumb={thumb} />;
}
