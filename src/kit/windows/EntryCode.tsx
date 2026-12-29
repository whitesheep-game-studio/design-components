import { EntryCode } from '../common/Cleaning';

/** 현관 번호 받기(Entry code)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EntryCode thumb={thumb} />;
}
