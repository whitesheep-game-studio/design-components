import { TransitArrivals } from '../common/Place';

/** WSDS 1.9.0 Transit arrivals 명세의 windows 예제. 동작은 common/Place.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TransitArrivals thumb={thumb} />;
}
