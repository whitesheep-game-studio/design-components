import { ArtworkZoom } from '../common/Museum';

/** 작품 크게 보기(Artwork zoom)의 windows 예제. 동작은 common/Museum.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ArtworkZoom thumb={thumb} />;
}
