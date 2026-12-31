import { ScrubTurn } from '../common/Bathhouse';

/** 때밀이 차례(Scrub turn)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScrubTurn thumb={thumb} />;
}
