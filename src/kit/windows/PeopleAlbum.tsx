import { PeopleAlbum } from '../common/Photo';

/** 사람별 앨범(People album)의 windows 예제. 동작은 common/Photo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PeopleAlbum thumb={thumb} />;
}
