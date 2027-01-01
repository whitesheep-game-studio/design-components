import { TruckRound } from '../common/FoodTruck';

/** 떠나기 전 한 바퀴(Truck round)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TruckRound thumb={thumb} />;
}
