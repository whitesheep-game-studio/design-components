import { CakeOrder } from '../common/Bakery';

/** 케이크 맡기기(Cake order)의 windows 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CakeOrder thumb={thumb} />;
}
