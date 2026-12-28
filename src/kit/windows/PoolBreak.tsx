import { PoolBreak } from '../common/Pool';

/** 쉬는 때 물속 살피기(Pool break)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PoolBreak thumb={thumb} />;
}
