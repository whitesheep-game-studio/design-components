import { LineupBoard } from '../common/Sport';

/** 선수 자리(Lineup board)의 windows 예제. 동작은 common/Sport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LineupBoard thumb={thumb} />;
}
