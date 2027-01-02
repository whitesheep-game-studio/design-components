import { PumpWet } from '../common/FishFarm';

/** 물속 펌프(Pump wet)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PumpWet thumb={thumb} />;
}
