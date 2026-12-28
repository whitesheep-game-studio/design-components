import { IdPhotoFit } from '../common/Portrait';

/** 증명사진 규격 맞추기(ID photo fit)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IdPhotoFit thumb={thumb} />;
}
