import { FloodGate } from '../common/Parking';

/** 물막이와 대피(Flood gate)의 windows 예제. 동작은 common/Parking.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FloodGate thumb={thumb} />;
}
