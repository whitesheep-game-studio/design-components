import { NetWatch } from '../common/GolfRange';

/** 그물 보기(Net watch)의 windows 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NetWatch thumb={thumb} />;
}
