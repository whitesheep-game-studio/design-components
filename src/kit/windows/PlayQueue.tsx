import { PlayQueue } from '../common/Music';

/** 다음에 들을 노래(Play queue)의 windows 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlayQueue thumb={thumb} />;
}
