import { SearchField } from '../common/Navigation';

/** WSDS Search Field 명세의 windows 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <SearchField thumb={thumb} />;
}
