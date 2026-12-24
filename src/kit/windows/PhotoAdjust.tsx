import { PhotoAdjust } from '../common/Photo';

/** 사진 다듬기(Photo adjust)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PhotoAdjust thumb={thumb} />;
}
