import { CriticalResult } from '../common/Ward';

/** 급한 검사 알리기(Critical result)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CriticalResult thumb={thumb} />;
}
