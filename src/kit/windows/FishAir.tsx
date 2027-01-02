import { FishAir } from '../common/FishFarm';

/** 물속 산소(Fish air)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FishAir thumb={thumb} />;
}
