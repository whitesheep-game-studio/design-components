import { DataTable } from '../common/More';

/** WSDS Data table 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <DataTable thumb={thumb} />;
}
