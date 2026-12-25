import { WatchParty } from '../common/Tv';

/** 함께 보기(Watch party)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WatchParty thumb={thumb} />;
}
