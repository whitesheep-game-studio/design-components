import { GalleryMap } from '../common/Museum';

/** 전시실 지도(Gallery map)의 windows 예제. 동작은 common/Museum.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GalleryMap thumb={thumb} />;
}
