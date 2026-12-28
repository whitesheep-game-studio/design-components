import { PhotoConsent } from '../common/Portrait';

/** 사진 써도 되는지(Photo consent)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PhotoConsent thumb={thumb} />;
}
