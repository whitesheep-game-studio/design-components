import { GarmentPickup } from '../common/Laundry';

/** 맡긴 옷 찾기(Garment pickup)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GarmentPickup thumb={thumb} />;
}
