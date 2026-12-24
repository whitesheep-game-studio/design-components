import { PhotoSearch } from '../common/Photo';

/** 사진 찾기(Photo search)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PhotoSearch thumb={thumb} />;
}
