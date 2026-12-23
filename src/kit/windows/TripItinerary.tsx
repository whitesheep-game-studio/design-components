import { TripItinerary } from '../common/Travel';

/** WSDS 1.12.0 Trip itinerary 명세의 windows 예제. 동작은 common/Travel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TripItinerary thumb={thumb} />;
}
