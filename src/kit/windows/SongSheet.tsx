import { SongSheet } from '../common/Music';

/** 노래 코드 악보(Song sheet)의 windows 예제. 동작은 common/Music.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SongSheet thumb={thumb} />;
}
