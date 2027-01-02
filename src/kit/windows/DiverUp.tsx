import { DiverUp } from '../common/FishFarm';

/** 잠수하고 나온 분(Diver up)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DiverUp thumb={thumb} />;
}
