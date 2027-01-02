import { RedTide } from '../common/FishFarm';

/** 적조 때 할 일(Red tide)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RedTide thumb={thumb} />;
}
