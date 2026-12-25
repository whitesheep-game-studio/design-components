import { TideTable } from '../common/Weather';

/** 물때표(Tide table)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TideTable thumb={thumb} />;
}
