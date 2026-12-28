import { SalesToday } from '../common/Store';

/** 오늘 판 것(Sales today)의 windows 예제. 동작은 common/Store.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SalesToday thumb={thumb} />;
}
