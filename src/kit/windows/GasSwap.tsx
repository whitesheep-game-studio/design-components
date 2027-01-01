import { GasSwap } from '../common/FoodTruck';

/** 가스통 바꾸기(Gas swap)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GasSwap thumb={thumb} />;
}
