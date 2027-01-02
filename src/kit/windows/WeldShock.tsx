import { WeldShock } from '../common/WeldShop';

/** 용접기 감전(Weld shock)의 windows 예제. 동작은 common/WeldShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeldShock thumb={thumb} />;
}
