import { FuelBack } from '../common/FishingBoat';

/** 돌아갈 기름 남기기(Fuel back)의 windows 예제. 동작은 common/FishingBoat.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FuelBack thumb={thumb} />;
}
