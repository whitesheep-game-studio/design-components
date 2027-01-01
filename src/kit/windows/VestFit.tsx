import { VestFit } from '../common/FishingBoat';

/** 구명조끼 입혀 드리기(Vest fit)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VestFit thumb={thumb} />;
}
