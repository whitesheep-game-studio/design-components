import { TableStatus } from '../common/Store';

/** 식탁 살피기(Table status)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TableStatus thumb={thumb} />;
}
