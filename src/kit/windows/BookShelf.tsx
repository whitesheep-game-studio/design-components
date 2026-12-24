import { BookShelf } from '../common/Library';

/** 내 책장(Book shelf)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BookShelf thumb={thumb} />;
}
