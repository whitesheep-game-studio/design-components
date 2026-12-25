import { ExhibitLabel } from '../common/Museum';

/** 작품 설명(Exhibit label)의 windows 예제. 동작은 common/Museum.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ExhibitLabel thumb={thumb} />;
}
