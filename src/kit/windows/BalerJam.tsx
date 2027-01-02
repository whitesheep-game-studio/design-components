import { BalerJam } from '../common/ScrapYard';

/** 압축기 걸림(Baler jam)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BalerJam thumb={thumb} />;
}
