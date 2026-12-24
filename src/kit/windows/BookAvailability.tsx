import { BookAvailability } from '../common/Library';

/** 도서관마다 책 찾기(Book availability)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BookAvailability thumb={thumb} />;
}
