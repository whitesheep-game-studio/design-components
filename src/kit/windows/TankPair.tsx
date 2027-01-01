import { TankPair } from '../common/FoodTruck';

/** 물통 둘 보기(Tank pair)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TankPair thumb={thumb} />;
}
