import { GarmentClaim } from '../common/Laundry';

/** 옷이 상했을 때(Garment claim)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GarmentClaim thumb={thumb} />;
}
