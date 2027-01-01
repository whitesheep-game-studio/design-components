import { NailLook } from '../common/NailShop';

/** 손톱 먼저 보기(Nail look)의 windows 예제. 동작은 common/NailShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NailLook thumb={thumb} />;
}
