import { BulkDrop } from '../common/Post';

/** 여러 개 한꺼번에 맡기기(Bulk drop)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BulkDrop thumb={thumb} />;
}
