import { MapView } from '../common/Life';

/** WSDS 1.4.0 Map view 명세의 windows 예제. 동작은 common/Life.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MapView thumb={thumb} />;
}
