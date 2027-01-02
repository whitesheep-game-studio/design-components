import { PileSmoke } from '../common/ScrapYard';

/** 더미에서 연기(Pile smoke)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PileSmoke thumb={thumb} />;
}
