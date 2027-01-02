import { CellPick } from '../common/ScrapYard';

/** 배터리 골라내기(Cell pick)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CellPick thumb={thumb} />;
}
