import { RestaurantCard } from '../common/Food';

/** WSDS 1.12.0 Restaurant card 명세의 windows 예제. 동작은 common/Food.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RestaurantCard thumb={thumb} />;
}
