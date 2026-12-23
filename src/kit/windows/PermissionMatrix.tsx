import { PermissionMatrix } from '../common/Biz';

/** WSDS 1.5.0 Permission matrix 명세의 windows 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PermissionMatrix thumb={thumb} />;
}
