import { ReorderList } from '../common/Plus';

/** WSDS 1.2.0 Reorder list 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReorderList thumb={thumb} />;
}
