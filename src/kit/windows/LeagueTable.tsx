import { LeagueTable } from '../common/Sport';

/** 리그 순위(League table)의 windows 예제. 동작은 common/Sport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LeagueTable thumb={thumb} />;
}
