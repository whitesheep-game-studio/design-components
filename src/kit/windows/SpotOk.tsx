import { SpotOk } from '../common/FoodTruck';

/** 자리 허가 보기(Spot OK)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SpotOk thumb={thumb} />;
}
