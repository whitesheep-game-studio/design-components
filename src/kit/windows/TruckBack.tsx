import { TruckBack } from '../common/Refuse';

/** 수거차 후진(Truck back)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TruckBack thumb={thumb} />;
}
