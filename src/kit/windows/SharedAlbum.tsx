import { SharedAlbum } from '../common/Photo';

/** 함께 보는 앨범(Shared album)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SharedAlbum thumb={thumb} />;
}
