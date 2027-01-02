import { SawReady } from '../common/WoodShop';

/** 테이블쏘(Saw ready)의 windows 예제. 동작은 common/WoodShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SawReady thumb={thumb} />;
}
