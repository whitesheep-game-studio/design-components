import { PoolWater } from '../common/Pool';

/** 수영장 물 재기(Pool water test)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PoolWater thumb={thumb} />;
}
