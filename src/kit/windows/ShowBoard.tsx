import { ShowBoard } from '../common/Theater';

/** 상영 현황판(Show board)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShowBoard thumb={thumb} />;
}
