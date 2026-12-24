import { PhotoShareCheck } from '../common/Photo';

/** 보내기 전에(Photo share check)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PhotoShareCheck thumb={thumb} />;
}
