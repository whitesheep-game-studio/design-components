import { LyricsView } from '../common/Music';

/** 가사 따라가기(Lyrics view)의 mobile 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LyricsView thumb={thumb} />;
}
