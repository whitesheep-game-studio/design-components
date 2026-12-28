import { PricePole } from '../common/Fuel';

/** 가격 표지판(Price pole)의 windows 예제. 동작은 common/Fuel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PricePole thumb={thumb} />;
}
