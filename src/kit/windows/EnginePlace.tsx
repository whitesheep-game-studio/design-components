import { EnginePlace } from '../common/FoodTruck';

/** 발전기 자리(Engine place)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EnginePlace thumb={thumb} />;
}
