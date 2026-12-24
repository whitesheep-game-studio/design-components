import { ReadingClub } from '../common/Library';

/** 함께 읽기(Reading club)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReadingClub thumb={thumb} />;
}
