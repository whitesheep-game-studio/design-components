import { GrabZone } from '../common/ScrapYard';

/** 집게차 둘레(Grab zone)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GrabZone thumb={thumb} />;
}
