import { SkyBasket } from '../common/SignShop';

/** 바구니차(Sky basket)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SkyBasket thumb={thumb} />;
}
