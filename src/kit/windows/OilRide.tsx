import { OilRide } from '../common/FoodTruck';

/** 튀김 기름 식히고 가기(Oil ride)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OilRide thumb={thumb} />;
}
