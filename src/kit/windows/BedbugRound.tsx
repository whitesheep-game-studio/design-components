import { BedbugRound } from '../common/Gosiwon';

/** 빈대 살피기(Bed bug round)의 windows 예제. 동작은 common/Gosiwon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BedbugRound thumb={thumb} />;
}
