import { LockMeasure } from '../common/Hardware';

/** 도어록 맞는지 재기(Lock measure)의 windows 예제. 동작은 common/Hardware.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LockMeasure thumb={thumb} />;
}
