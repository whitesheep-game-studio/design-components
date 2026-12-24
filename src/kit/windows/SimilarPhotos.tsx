import { SimilarPhotos } from '../common/Photo';

/** 비슷한 사진 정리(Similar photos)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SimilarPhotos thumb={thumb} />;
}
