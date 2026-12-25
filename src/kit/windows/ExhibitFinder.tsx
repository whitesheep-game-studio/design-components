import { ExhibitFinder } from '../common/Museum';

/** 전시 찾기(Exhibit finder)의 windows 예제. 동작은 common/Museum.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ExhibitFinder thumb={thumb} />;
}
