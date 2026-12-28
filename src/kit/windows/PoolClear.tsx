import { PoolClear } from '../common/Pool';

/** 물에서 모두 나오게 하기(Pool clear-out)의 windows 예제. 동작은 common/Pool.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PoolClear thumb={thumb} />;
}
