import { ShardSweep } from '../common/GlassShop';

/** 깨진 유리 치우기(Shard sweep)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShardSweep thumb={thumb} />;
}
