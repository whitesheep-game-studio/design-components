import { PhotoPrint } from '../common/Photo';

/** 사진 뽑기(Photo print order)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PhotoPrint thumb={thumb} />;
}
