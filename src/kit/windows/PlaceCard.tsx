import { PlaceCard } from '../common/Place';

/** WSDS 1.9.0 Place card 명세의 windows 예제. 동작은 common/Place.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlaceCard thumb={thumb} />;
}
