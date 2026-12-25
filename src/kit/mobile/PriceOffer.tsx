import { PriceOffer } from '../common/Resale';

/** 값 제안(Price offer)의 mobile 예제. 동작은 common/Resale.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PriceOffer thumb={thumb} />;
}
