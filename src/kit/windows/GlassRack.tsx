import { GlassRack } from '../common/GlassShop';

/** 유리 세워 두기(Glass rack)의 windows 예제. 동작은 common/GlassShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GlassRack thumb={thumb} />;
}
