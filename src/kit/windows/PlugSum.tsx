import { PlugSum } from '../common/FoodTruck';

/** 전기 나눠 쓰기(Plug sum)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlugSum thumb={thumb} />;
}
