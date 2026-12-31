import { TableClock } from '../common/Bowling';

/** 당구대 시간(Table clock)의 windows 예제. 동작은 common/Bowling.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TableClock thumb={thumb} />;
}
