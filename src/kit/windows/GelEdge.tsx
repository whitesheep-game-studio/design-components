import { GelEdge } from '../common/NailShop';

/** 젤이 살에 안 닿게 바르기(Gel edge)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GelEdge thumb={thumb} />;
}
