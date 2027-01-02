import { ShardStuck } from '../common/GlassShop';

/** 유리가 박혔을 때(Shard stuck)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShardStuck thumb={thumb} />;
}
