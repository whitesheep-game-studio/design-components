import { ContinueWatching } from '../common/Tv';

/** 이어 보기(Continue watching)의 windows 예제. 동작은 common/Tv.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ContinueWatching thumb={thumb} />;
}
