import { WatchList } from '../common/Tv';

/** 볼 것 목록(Watch list)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WatchList thumb={thumb} />;
}
